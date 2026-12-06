# Changed — Bundle Modifications Report (Part 141 / 231)

- **Updated at**: `2026-12-07T06:03 JST`
- **Part**: `141 / 231` (**433** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 140](part-140.md) · [Part 142 →](part-142.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/651.js` (03psyh.04fd175c → g2svyd.62c6887b · continued)

- **File**: `bundles/bloxd.io/chunks/js/651.js` (11042 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada)

#### 8549. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104499` → after: `L104499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104499) · [Before (L104499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104499)

```diff
-             return Xds(ss.typeName, Ms, qs);
+             return qDs(ss.typeName, Cs, ts);
```

#### 8550. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104501-L104503` → after: `L104501-L104503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104501-L104503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104501-L104503) · [Before (L104501-L104503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104501-L104503)

```diff
-             const Ps = zds(ss.objectType, Ms, qs),
-               as = zds(ss.indexType, Ms, qs);
-             return Ps && as && Sp.createElementAccessExpression(Ps, as);
+             const ks = DDs(ss.objectType, Cs, ts),
+               os = DDs(ss.indexType, Cs, ts);
+             return ks && os && ba.createElementAccessExpression(ks, os);
```

#### 8551. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104514-L104515` → after: `L104514-L104515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104514-L104515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104514-L104515) · [Before (L104514-L104515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104514-L104515)

```diff
-             const bs = zds(ss.type, Ms, qs);
-             return bs && (QK(bs) ? bs : Sp.createParenthesizedExpression(bs));
+             const Ps = DDs(ss.type, Cs, ts);
+             return Ps && (VB(Ps) ? Ps : ba.createParenthesizedExpression(Ps));
```

#### 8552. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104517` → after: `L104517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104517) · [Before (L104517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104517)

```diff
-             return Xds(ss.exprName, Ms, qs);
+             return qDs(ss.exprName, Cs, ts);
```

#### 8553. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104523` → after: `L104523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104523) · [Before (L104523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104523)

```diff
-       function Xds(ss, Ms, qs) {
+       function qDs(ss, Cs, ts) {
```

#### 8554. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104526` → after: `L104526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104526) · [Before (L104526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104526)

```diff
-         return PS(Ps, Ms) ? Sp.createPropertyAccessExpression(Xds(ss.left, Ms, qs), Ps) : Sp.createElementAccessExpression(Xds(ss.left, Ms, qs), Sp.createStringLiteral(Ps, 0 === qs))
+         return OG(ks, Cs) ? ba.createPropertyAccessExpression(qDs(ss.left, Cs, ts), ks) : ba.createElementAccessExpression(qDs(ss.left, Cs, ts), ba.createStringLiteral(ks, 0 === ts))
```

#### 8555. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104529` → after: `L104529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104529) · [Before (L104529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104529)

```diff
-       function dds(ss) {
+       function fDs(ss) {
```

#### 8556. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104540` → after: `L104540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104540) · [Before (L104540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104540)

```diff
-       function ods(ss, Ms, qs) {
+       function HDs(ss, Cs, ts) {
```

#### 8557. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104544` → after: `L104544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104544) · [Before (L104544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104544)

```diff
-       function Bds(ss, Ms, qs) {
+       function TDs(ss, Cs, ts) {
```

#### 8558. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104546` → after: `L104546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104546) · [Before (L104546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104546)

```diff
-           name: ods(ss, Ms, qs),
+           name: HDs(ss, Cs, ts),
```

#### 8559. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104549` → after: `L104549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104549) · [Before (L104549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104549)

```diff
-           sortText: AXs.LocationPriority,
+           sortText: ixs.LocationPriority,
```

#### 8560. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104554` → after: `L104554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104554) · [Before (L104554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104554)

```diff
-       function Ods(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs, Xs, ds, os, Bs, Os, is, Ds, ts, Us, Qs, Ws, Es, cs) {
+       function MDs(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs, ps, xs, Ds, qs, fs, Hs, Ts, Ms, ws, Ss, us, ns, vs, ls) {
```

#### 8561. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104556-L104557` → after: `L104556-L104557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104556-L104557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104556-L104557) · [Before (L104556-L104557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104556-L104557)

```diff
-         let Hs, Ks, ns, Is, ks, xs, Ls, Ts = Y4(qs, Ys),
-           ls = Wds(Xs);
+         let as, Fs, Bs, bs, cs, Ks, Rs, Ls = E5(ts, Es),
+           gs = lDs(xs);
```

#### 8562. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104567` → after: `L104567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104567) · [Before (L104567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104567)

```diff
-           }(Xs)) Hs = zs ? `this${fs?"?.":""}[${Uds(bs,ts,Fs)}]` : `this${fs?"?.":"."}${Fs}`;
+           }(xs)) as = ps ? `this${ys?"?.":""}[${nDs(Ps,ws,hs)}]` : `this${ys?"?.":"."}${hs}`;
```

#### 8563. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104569` → after: `L104569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104569) · [Before (L104569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104569)

```diff
-           Hs = Rs ? zs ? `[${Uds(bs,ts,Fs)}]` : `[${Fs}]` : Fs, (fs || os.questionDotToken) && (Hs = `?.${Hs}`);
+           as = Ws ? ps ? `[${nDs(Ps,ws,hs)}]` : `[${hs}]` : hs, (ys || qs.questionDotToken) && (as = `?.${as}`);
```

#### 8564. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104575` → after: `L104575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104575) · [Before (L104575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104575)

```diff
-         if (Bs && (void 0 === Hs && (Hs = Fs), Hs = `{${Hs}}`, "boolean" !== typeof Bs && (Ts = b4(Bs, bs))), Xs && function(ss) {
+         if (fs && (void 0 === as && (as = hs), as = `{${as}}`, "boolean" !== typeof fs && (Ls = P5(fs, Ps))), xs && function(ss) {
```

#### 8565. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104578` → after: `L104578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104578) · [Before (L104578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104578)

```diff
-           void 0 === Hs && (Hs = Fs);
+           void 0 === as && (as = hs);
```

#### 8566. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104581` → after: `L104581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104581) · [Before (L104581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104581)

```diff
-           ss && M_(ss.end, ss.parent, bs) && (Ms = ";"), Ms += `(await ${os.expression.getText()})`, Hs = zs ? `${Ms}${Hs}` : `${Ms}${fs?"?.":"."}${Hs}`;
+           ss && t9(ss.end, ss.parent, Ps) && (Cs = ";"), Cs += `(await ${qs.expression.getText()})`, as = ps ? `${Cs}${as}` : `${Cs}${ys?"?.":"."}${as}`;
```

#### 8567. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104584-L104585` → after: `L104584-L104585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104584-L104585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104584-L104585) · [Before (L104584-L104585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104584-L104585)

```diff
-         if (hXs(Xs) && (ks = [X9(Xs.moduleSpecifier)], Os && (({
-             insertText: Hs,
+         if (Yxs(xs) && (cs = [x2(xs.moduleSpecifier)], Hs && (({
+             insertText: as,
```

#### 8568. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104587` → after: `L104587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104587) · [Before (L104587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104587)

```diff
-           } = function(ss, Ms, qs, Ps, as, Ys, bs) {
+           } = function(ss, Cs, ts, ks, os, Es, Ps) {
```

#### 8569. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104589` → after: `L104589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104589) · [Before (L104589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104589)

```diff
-               vs = Vc(y9(as, bs, qs.moduleSpecifier)),
+               zs = jV(Z2(os, Ps, ts.moduleSpecifier)),
```

#### 8570. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104592` → after: `L104592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104592) · [Before (L104592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104592)

```diff
-               Xs = Wqs.getImportKind(as, Fs, Ys, !0),
+               xs = vts.getImportKind(os, hs, Es, !0),
```

#### 8571. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104594-L104595` → after: `L104594-L104595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104594-L104595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104594-L104595) · [Before (L104594-L104595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104594-L104595)

```diff
-               os = Ms.isTopLevelTypeOnly ? ` ${ug(156)} ` : " ",
-               Bs = ds ? `${ug(156)} ` : "",
+               qs = Cs.isTopLevelTypeOnly ? ` ${mO(156)} ` : " ",
+               fs = Ds ? `${mO(156)} ` : "",
```

#### 8572. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104600` → after: `L104600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104600) · [Before (L104600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104600)

```diff
-                   replacementSpan: gs, insertText: `import${os}${Vc(ss)}${zs} = require(${vs})${Os}`
+                   replacementSpan: Os, insertText: `import${qs}${jV(ss)}${ps} = require(${zs})${Hs}`
```

#### 8573. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104604` → after: `L104604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104604) · [Before (L104604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104604)

```diff
-                   replacementSpan: gs, insertText: `import${os}${Vc(ss)}${zs} from ${vs}${Os}`
+                   replacementSpan: Os, insertText: `import${qs}${jV(ss)}${ps} from ${zs}${Hs}`
```

#### 8574. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104608` → after: `L104608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104608) · [Before (L104608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104608)

```diff
-                   replacementSpan: gs, insertText: `import${os}* as ${Vc(ss)} from ${vs}${Os}`
+                   replacementSpan: Os, insertText: `import${qs}* as ${jV(ss)} from ${zs}${Hs}`
```

#### 8575. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104612` → after: `L104612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104612) · [Before (L104612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104612)

```diff
-                   replacementSpan: gs, insertText: `import${os}{ ${Bs}${Vc(ss)}${zs} } from ${vs}${Os}`
+                   replacementSpan: Os, insertText: `import${qs}{ ${fs}${jV(ss)}${ps} } from ${zs}${Hs}`
```

#### 8576. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104619` → after: `L104619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104619) · [Before (L104619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104619)

```diff
-           }(ss, as, bs)) {
+           }(ss, os, Ps)) {
```

#### 8577. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104621` → after: `L104621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104621) · [Before (L104621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104621)

```diff
-           const qs = Jds(gs, vs, Ds, ts, Fs, ss, as, Ys, Ps, Qs);
+           const ts = wDs(Os, zs, Ms, ws, hs, ss, os, Es, ks, us);
```

#### 8578. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104624` → after: `L104624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104624) · [Before (L104624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104624)

```diff
-             insertText: Hs,
+             insertText: as,
```

#### 8579. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104630-L104631` → after: `L104630-L104631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104630-L104631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104630-L104631) · [Before (L104630-L104631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104630-L104631)

```diff
-         if (Xs && VXs(Xs) && (({
-             insertText: Hs,
+         if (xs && Nxs(xs) && (({
+             insertText: as,
```

#### 8580. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104634` → after: `L104634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104634) · [Before (L104634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104634)

```diff
-           } = Xs), ts.useLabelDetailsInCompletionEntries || (Fs += Ls.detail, Ls = void 0), ls = "ObjectLiteralMethodSnippet/", Ms = AXs.SortBelow(Ms)), Ws && !Es && ts.includeCompletionsWithSnippetText && ts.jsxAttributeCompletionStyle && "none" !== ts.jsxAttributeCompletionStyl … [truncated]
+           } = xs), ws.useLabelDetailsInCompletionEntries || (hs += Rs.detail, Rs = void 0), gs = "ObjectLiteralMethodSnippet/", Cs = ixs.SortBelow(Cs)), ns && !vs && ws.includeCompletionsWithSnippetText && ws.jsxAttributeCompletionStyle && "none" !== ws.jsxAttributeCompletionStyl … [truncated]
```

#### 8581. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104636-L104637` → after: `L104636-L104637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104636-L104637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104636-L104637) · [Before (L104636-L104637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104636-L104637)

```diff
-           const qs = As.getTypeOfSymbolAtLocation(ss, as);
-           "auto" !== ts.jsxAttributeCompletionStyle || 528 & qs.flags || 1048576 & qs.flags && Zs(qs.types, (ss => !!(528 & ss.flags))) || (402653316 & qs.flags || 1048576 & qs.flags && Gs(qs.types, (ss => !!(402686084 & ss.flags || r7(ss)))) ? (Hs = `${Vc(Fs)}=${y9(bs,ts,"$1")}` … [truncated]
+           const ts = Us.getTypeOfSymbolAtLocation(ss, os);
+           "auto" !== ws.jsxAttributeCompletionStyle || 528 & ts.flags || 1048576 & ts.flags && As(ts.types, (ss => !!(528 & ss.flags))) || (402653316 & ts.flags || 1048576 & ts.flags && Xs(ts.types, (ss => !!(402686084 & ss.flags || N8(ss)))) ? (as = `${jV(hs)}=${Z2(Ps,ws,"$1")}` … [truncated]
```

#### 8582. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104639-L104641` → after: `L104639-L104641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104639-L104641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104639-L104641) · [Before (L104639-L104641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104639-L104641)

```diff
-         if (void 0 !== Hs && !ts.includeCompletionsWithInsertText) return;
-         (eXs(Xs) || hXs(Xs)) && (ns = Gds(Xs), xs = !Os);
-         const ys = IF(as, SQ);
+         if (void 0 !== as && !ws.includeCompletionsWithInsertText) return;
+         (Ixs(xs) || Yxs(xs)) && (Bs = SDs(xs), Ks = !Hs);
+         const is = gh(os, Bn);
```

#### 8583. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104647` → after: `L104647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104647) · [Before (L104647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104647)

```diff
-               ss && (135 === ss || Ut(ss)) && (Hs = `${Fs} as ${Fs}_`)
+               ss && (135 === ss || nX(ss)) && (as = `${hs} as ${hs}_`)
```

#### 8584. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104649` → after: `L104649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104649) · [Before (L104649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104649)

```diff
-           } else Hs = Uds(bs, ts, Fs), 276 === ys.kind && (o8.setText(bs.text), o8.resetTokenState(Ys), 130 === o8.scan() && 80 === o8.scan() || (Hs += " as " + function(ss, Ms) {
+           } else as = nDs(Ps, ws, hs), 276 === is.kind && (q_.setText(Ps.text), q_.resetTokenState(Es), 130 === q_.scan() && 80 === q_.scan() || (as += " as " + function(ss, Cs) {
```

#### 8585. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104651-L104654` → after: `L104651-L104654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104651-L104654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104651-L104654) · [Before (L104651-L104654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104651-L104654)

```diff
-               as = "";
-             for (let Ys = 0; Ys < ss.length; Ys += void 0 !== qs && qs >= 65536 ? 2 : 1) qs = ss.codePointAt(Ys), void 0 !== qs && (0 === Ys ? Iv(qs, Ms) : kv(qs, Ms)) ? (Ps && (as += "_"), as += String.fromCodePoint(qs), Ps = !1) : Ps = !0;
-             Ps && (as += "_");
-             return as || "_"
+               os = "";
+             for (let Es = 0; Es < ss.length; Es += void 0 !== ts && ts >= 65536 ? 2 : 1) ts = ss.codePointAt(Es), void 0 !== ts && (0 === Es ? gz(ts, Cs) : Uz(ts, Cs)) ? (ks && (os += "_"), os += String.fromCodePoint(ts), ks = !1) : ks = !0;
+             ks && (os += "_");
+             return os || "_"
```

#### 8586. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104657` → after: `L104657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104657) · [Before (L104657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104657)

```diff
-         const Cs = dis.getSymbolKind(As, ss, as),
+         const rs = pMs.getSymbolKind(Us, ss, os),
```

#### 8587. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104662` → after: `L104662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104662) · [Before (L104662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104662)

```diff
-           kindModifiers: dis.getSymbolModifiers(As, ss),
+           kindModifiers: pMs.getSymbolModifiers(Us, ss),
```

#### 8588. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104666-L104667` → after: `L104666-L104667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104666-L104667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104666-L104667) · [Before (L104666-L104667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104666-L104667)

```diff
-           isRecommended: Qds(ss, ds, As) || void 0,
-           insertText: Hs,
+           isRecommended: vDs(ss, Ds, Us) || void 0,
+           insertText: as,
```

#### 8589. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104673` → after: `L104673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104673) · [Before (L104673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104673)

```diff
-           isPackageJsonImport: NXs(Xs) || void 0,
+           isPackageJsonImport: dxs(xs) || void 0,
```

#### 8590. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104683` → after: `L104683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104683) · [Before (L104683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104683)

```diff
-       function Jds(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs) {
+       function wDs(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs) {
```

#### 8591. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104686-L104687` → after: `L104686-L104687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104686-L104687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104686-L104687) · [Before (L104686-L104687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104686-L104687)

```diff
-         let Xs, ds = as;
-         const os = as,
+         let xs, Ds = os;
+         const qs = os,
```

#### 8592. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104690` → after: `L104690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104690) · [Before (L104690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104690)

```diff
-           is = tds({
+           Ts = ADs({
```

#### 8593. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104698` → after: `L104698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104698) · [Before (L104698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104698)

```diff
-           Ds = Wqs.createImportAdder(Os, Ms, Ps, ss);
+           Ms = vts.createImportAdder(Hs, Cs, ks, ss);
```

#### 8594. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104717` → after: `L104717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104717) · [Before (L104717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104717)

```diff
-           let Ps, as, Ys = 0;
+           let ks, os, Es = 0;
```

#### 8595. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104722` → after: `L104722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104722) · [Before (L104722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104722)

```diff
-           if (hK(ss.parent) && (as = function(ss) {
+           if (dB(ss.parent) && (os = function(ss) {
```

#### 8596. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104731` → after: `L104731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104731) · [Before (L104731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104731)

```diff
-             const qs = NZ(as);
+             const ts = YS(os);
```

#### 8597. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104737` → after: `L104737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104737) · [Before (L104737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104737)

```diff
-             range: bs.pos < bs.end ? bs : void 0
+             range: Ps.pos < Ps.end ? Ps : void 0
```

#### 8598. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104741` → after: `L104741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104741) · [Before (L104741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104741)

```diff
-         if (Wqs.addNewNodeForMemberSymbol(Ys, zs, Os, {
+         if (vts.addNewNodeForMemberSymbol(Es, ps, Hs, {
```

#### 8599. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104747` → after: `L104747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104747) · [Before (L104747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104747)

```diff
-           }), ts, Wqs.PreserveOptionalFlags.Property, !!Ws), Es.length) {
+           }), ws, vts.PreserveOptionalFlags.Property, !!ns), vs.length) {
```

#### 8600. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104769` → after: `L104769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104769) · [Before (L104769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104769)

```diff
-       function Dds(ss, Ms, qs, Ps, as, Ys, bs, gs) {
+       function XDs(ss, Cs, ts, ks, os, Es, Ps, Os) {
```

#### 8601. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104773` → after: `L104773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104773) · [Before (L104773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104773)

```diff
-           Xs = function(ss, Ms, qs, Ps, as, Ys) {
+           xs = function(ss, Cs, ts, ks, os, Es) {
```

#### 8602. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104794` → after: `L104794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104794) · [Before (L104794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104794)

```diff
-                 const qs = gs.typeToTypeNode(ss, Ms, ds, void 0, Wqs.getNoopSymbolTrackerWithResolver({
+                 const ts = Os.typeToTypeNode(ss, Cs, Ds, void 0, vts.getNoopSymbolTrackerWithResolver({
```

#### 8603. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104796` → after: `L104796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104796) · [Before (L104796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104796)

```diff
-                   host: as
+                   host: os
```

#### 8604. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104813` → after: `L104813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104813) · [Before (L104813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104813)

```diff
-           }(ss, qs, zs, Ps, as, bs);
+           }(ss, ts, ps, ks, os, Ps);
```

#### 8605. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104815` → after: `L104815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104815) · [Before (L104815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104815)

```diff
-         const ds = tds({
+         const Ds = ADs({
```

#### 8606. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104821` → after: `L104821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104821) · [Before (L104821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104821)

```diff
-           newLine: K_(D9(as, null == gs ? void 0 : gs.options))
+           newLine: b9(w2(os, null == Os ? void 0 : Os.options))
```

#### 8607. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104841` → after: `L104841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104841) · [Before (L104841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104841)

```diff
-       function tds(ss) {
+       function ADs(ss) {
```

#### 8608. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104843` → after: `L104843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104843) · [Before (L104843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104843)

```diff
-         const qs = Zis.createWriter(nU(ss)),
+         const ts = XMs.createWriter(cu(ss)),
```

#### 8609. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104845` → after: `L104845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104845) · [Before (L104845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104845)

```diff
-           as = {
+           os = {
```

#### 8610. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104858-L104859` → after: `L104858-L104859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104858-L104859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104858-L104859) · [Before (L104858-L104859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104858-L104859)

```diff
-             const as = bs(ss, qs, Ps);
-             return Ms ? Zis.applyChanges(as, Ms) : as
+             const os = Ps(ss, ts, ks);
+             return Cs ? XMs.applyChanges(os, Cs) : os
```

#### 8611. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104861` → after: `L104861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104861) · [Before (L104861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104861)

```diff
-           printAndFormatSnippetList: function(ss, qs, Ps, as) {
+           printAndFormatSnippetList: function(ss, ts, ks, os) {
```

#### 8612. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104868` → after: `L104868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104868) · [Before (L104868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104868)

```diff
-               gs = I_(as, Ps),
+               Os = K9(os, ks),
```

#### 8613. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104870-L104872` → after: `L104870-L104872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104870-L104872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104870-L104872) · [Before (L104870-L104872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104870-L104872)

```diff
-                 const Ms = Zis.assignPositionsToNode(ss);
-                 return jis.formatNodeGivenIndentation(Ms, Ys, Ps.languageVariant, 0, 0, {
-                   ...as,
+                 const Cs = XMs.assignPositionsToNode(ss);
+                 return eMs.formatNodeGivenIndentation(Cs, Es, ks.languageVariant, 0, 0, {
+                   ...os,
```

#### 8614. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104877` → after: `L104877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104877) · [Before (L104877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104877)

```diff
-             return Zis.applyChanges(Ys.text, Fs)
+             return XMs.applyChanges(Es.text, hs)
```

#### 8615. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104880-L104881` → after: `L104880-L104881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104880-L104881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104880-L104881) · [Before (L104880-L104881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104880-L104881)

```diff
-             const as = gs(ss, qs, Ps);
-             return Ms ? Zis.applyChanges(as, Ms) : as
+             const os = Os(ss, ts, ks);
+             return Cs ? XMs.applyChanges(os, Cs) : os
```

#### 8616. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104883` → after: `L104883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104883) · [Before (L104883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104883)

```diff
-           printAndFormatNode: function(ss, qs, Ps, as) {
+           printAndFormatNode: function(ss, ts, ks, os) {
```

#### 8617. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104890-L104893` → after: `L104890-L104893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104890-L104893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104890-L104893) · [Before (L104890-L104893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104890-L104893)

```diff
-               bs = I_(as, Ps),
-               vs = Zis.assignPositionsToNode(qs),
-               Fs = jis.formatNodeGivenIndentation(vs, Ys, Ps.languageVariant, 0, 0, {
-                 ...as,
+               Ps = K9(os, ks),
+               zs = XMs.assignPositionsToNode(ts),
+               hs = eMs.formatNodeGivenIndentation(zs, Es, ks.languageVariant, 0, 0, {
+                 ...os,
```

#### 8618. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104897` → after: `L104897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104897) · [Before (L104897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104897)

```diff
-             return Zis.applyChanges(Ys.text, zs)
+             return XMs.applyChanges(Es.text, ps)
```

#### 8619. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104902-L104903` → after: `L104902-L104903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104902-L104903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104902-L104903) · [Before (L104902-L104903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104902-L104903)

```diff
-           const as = Vc(ss);
-           if (as !== ss) {
+           const os = jV(ss);
+           if (os !== ss) {
```

#### 8620. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104908` → after: `L104908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104908) · [Before (L104908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104908)

```diff
-               lg: as,
+               hz: os,
```

#### 8621. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104918` → after: `L104918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104918) · [Before (L104918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104918)

```diff
-           return Ms = void 0, as.clear(), Ps.writeList(ss, qs, Ys, as), as.getText()
+           return Cs = void 0, os.clear(), ks.writeList(ss, ts, Es, os), os.getText()
```

#### 8622. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104922` → after: `L104922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104922) · [Before (L104922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104922)

```diff
-           return Ms = void 0, as.clear(), Ps.writeNode(ss, qs, Ys, as), as.getText()
+           return Cs = void 0, os.clear(), ks.writeNode(ss, ts, Es, os), os.getText()
```

#### 8623. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104926` → after: `L104926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104926) · [Before (L104926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104926)

```diff
-       function Gds(ss) {
+       function SDs(ss) {
```

#### 8624. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104929` → after: `L104929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104929) · [Before (L104929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104929)

```diff
-         if (hXs(ss)) {
+         if (Yxs(ss)) {
```

#### 8625. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104948` → after: `L104948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104948) · [Before (L104948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104948)

```diff
-       function Zds(ss, Ms, qs) {
+       function uDs(ss, Cs, ts) {
```

#### 8626. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104950-L104951` → after: `L104950-L104951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104950-L104951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104950-L104951) · [Before (L104950-L104951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104950-L104951)

```diff
-           as = !!ss.isPackageJsonImport;
-         if (Mds(ss)) {
+           os = !!ss.isPackageJsonImport;
+         if (kDs(ss)) {
```

#### 8627. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104961` → after: `L104961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104961) · [Before (L104961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104961)

```diff
-             isFromPackageJson: as
+             isFromPackageJson: os
```

#### 8628. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104972` → after: `L104972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104972) · [Before (L104972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104972)

```diff
-           isFromPackageJson: as
+           isFromPackageJson: os
```

#### 8629. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104976-L104977` → after: `L104976-L104977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104976-L104977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104976-L104977) · [Before (L104976-L104977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104976-L104977)

```diff
-       function Uds(ss, Ms, qs) {
-         return /^\d+$/.test(qs) ? qs : y9(ss, Ms, qs)
+       function nDs(ss, Cs, ts) {
+         return /^\d+$/.test(ts) ? ts : Z2(ss, Cs, ts)
```

#### 8630. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104980` → after: `L104980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104980) · [Before (L104980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104980)

```diff
-       function Qds(ss, Ms, qs) {
+       function vDs(ss, Cs, ts) {
```

#### 8631. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104984-L104985` → after: `L104984-L104985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104984-L104985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104984-L104985) · [Before (L104984-L104985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104984-L104985)

```diff
-       function Wds(ss) {
-         return eXs(ss) ? WG(ss.moduleSymbol.name) : hXs(ss) ? ss.moduleSpecifier : 1 === (null == ss ? void 0 : ss.kind) ? "ThisProperty/" : 64 === (null == ss ? void 0 : ss.kind) ? "TypeOnlyAlias/" : void 0
+       function lDs(ss) {
+         return Ixs(ss) ? lA(ss.moduleSymbol.name) : Yxs(ss) ? ss.moduleSpecifier : 1 === (null == ss ? void 0 : ss.kind) ? "ThisProperty/" : 64 === (null == ss ? void 0 : ss.kind) ? "TypeOnlyAlias/" : void 0
```

#### 8632. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104988` → after: `L104988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104988) · [Before (L104988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104988)

```diff
-       function Eds(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs, Xs, ds, os, Bs, Os, is, Ds, ts, Gs, Zs, Us, Qs, Ws, Es) {
+       function VDs(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs, ps, xs, Ds, qs, fs, Hs, Ts, Ms, ws, Xs, As, Ss, us, ns, vs) {
```

#### 8633. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104993-L104994` → after: `L104993-L104994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104993-L104994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104993-L104994) · [Before (L104993-L104994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104993-L104994)

```diff
-             let qs = IF(ss, (ss => QJ(ss) || bos(ss) || VX(ss) ? "quit" : (yK(ss) || RK(ss)) && !Mn(ss.parent)));
-             qs || (qs = IF(Ms, (ss => QJ(ss) || bos(ss) || VX(ss) ? "quit" : kI(ss))));
+             let ts = gh(ss, (ss => VT(ss) || Oqs(ss) || sD(ss) ? "quit" : (JB(ss) || QB(ss)) && !ob(ss.parent)));
+             ts || (ts = gh(Cs, (ss => VT(ss) || Oqs(ss) || sD(ss) ? "quit" : Kc(ss))));
```

#### 8634. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L104996-L104997` → after: `L104996-L104997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR104996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L104996-L104997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L104996-L104997) · [Before (L104996-L104997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L104996-L104997)

```diff
-           }(Ps, as),
-           Hs = q_(bs),
+           }(ks, os),
+           as = k9(Ps),
```

#### 8635. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105003-L105004` → after: `L105003-L105004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105003-L105004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105003-L105004) · [Before (L105003-L105004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105003-L105004)

```diff
-             ps = lds(zs, Fs, Ss, Xs, !!Ds);
-           if (!ps || ns.get(ps.name) && (!Ss || !VXs(Ss)) || 1 === Xs && Qs && !Is(zs, Qs)) continue;
+             Gs = yDs(ps, hs, Vs, xs, !!Ms);
+           if (!Gs || Bs.get(Gs.name) && (!Vs || !Nxs(Vs)) || 1 === xs && us && !bs(ps, us)) continue;
```

#### 8636. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105009` → after: `L105009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105009) · [Before (L105009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105009)

```diff
-           } = ps, ls = (null == Qs ? void 0 : Qs[Me(zs)]) ?? AXs.LocationPriority, As = Ods(zs, vos(zs, Ks) ? AXs.Deprecated(ls) : ls, qs, Ps, as, Ys, bs, gs, vs, Ls, Ts, Ss, Zs, is, ts, Gs, Hs, os, ds, Xs, Bs, Ws, Es, cs);
+           } = Gs, gs = (null == us ? void 0 : us[sQ(ps)]) ?? ixs.LocationPriority, Us = MDs(ps, hqs(ps, Fs) ? ixs.Deprecated(gs) : gs, ts, ks, os, Es, Ps, Os, zs, Rs, Ls, Vs, As, Ts, ws, Xs, as, qs, Ds, xs, fs, ns, vs, ls);
```

#### 8637. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105011-L105012` → after: `L105011-L105012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105011-L105012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105011-L105012) · [Before (L105011-L105012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105011-L105012)

```diff
-           const fs = (!Ss || uXs(Ss)) && !(void 0 === zs.parent && !Vs(zs.declarations, (ss => ss.getSourceFile() === as.getSourceFile())));
-           ns.set(Ls, fs), aM(Ms, As, sds, void 0, !0)
+           const ys = (!Vs || exs(Vs)) && !(void 0 === ps.parent && !ds(ps.declarations, (ss => ss.getSourceFile() === os.getSourceFile())));
+           Bs.set(Rs, ys), oC(Cs, Us, tDs, void 0, !0)
```

#### 8638. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105022` → after: `L105022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105022) · [Before (L105022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105022)

```diff
-           if (as.parent && ak(as.parent)) return !0;
+           if (os.parent && oK(os.parent)) return !0;
```

#### 8639. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105049` → after: `L105049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105049) · [Before (L105049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105049)

```diff
-           return !(bs.externalModuleIndicator && !os.allowUmdGlobalAccess && Ms[Me(ss)] === AXs.GlobalsOrKeywords && (Ms[Me(vs)] === AXs.AutoImportSuggestions || Ms[Me(vs)] === AXs.LocationPriority)) && (Ys |= vQ(vs), i8(as) ? !!(1920 & Ys) : Os ? gos(ss, Ks) : !!(111551 & Ys))
+           return !(Ps.externalModuleIndicator && !qs.allowUmdGlobalAccess && Cs[sQ(ss)] === ixs.GlobalsOrKeywords && (Cs[sQ(zs)] === ixs.AutoImportSuggestions || Cs[sQ(zs)] === ixs.LocationPriority)) && (Es |= pn(zs), M_(os) ? !!(1920 & Es) : Hs ? zqs(ss, Fs) : !!(111551 & Es))
```

#### 8640. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105059-L105060` → after: `L105059-L105060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105059-L105060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105059-L105060) · [Before (L105059-L105060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105059-L105060)

```diff
-       function cds(ss, Ms, qs, Ps, as, Ys, bs) {
-         if ("SwitchCases/" === as.source) return {
+       function GDs(ss, Cs, ts, ks, os, Es, Ps) {
+         if ("SwitchCases/" === os.source) return {
```

#### 8641. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105063-L105064` → after: `L105063-L105064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105063-L105064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105063-L105064) · [Before (L105063-L105064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105063-L105064)

```diff
-         if (as.data) {
-           const Ms = Tds(as.name, as.data, ss, Ys);
+         if (os.data) {
+           const Cs = UDs(os.name, os.data, ss, Es);
```

#### 8642. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105068-L105069` → after: `L105068-L105069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105068-L105069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105068-L105069) · [Before (L105068-L105069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105068-L105069)

```diff
-               previousToken: as
-             } = Lds(Ps, qs);
+               previousToken: os
+             } = gDs(ks, ts);
```

#### 8643. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105074` → after: `L105074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105074) · [Before (L105074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105074)

```diff
-               previousToken: as,
+               previousToken: os,
```

#### 8644. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105083` → after: `L105083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105083) · [Before (L105083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105083)

```diff
-           vs = xds(ss, Ms, qs, gs, Ps, {
+           zs = LDs(ss, Cs, ts, Os, ks, {
```

#### 8645. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105086` → after: `L105086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105086) · [Before (L105086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105086)

```diff
-           }, as, Ys, void 0);
+           }, os, Es, void 0);
```

#### 8646. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105104` → after: `L105104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105104) · [Before (L105104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105104)

```diff
-         } = vs, Gs = Zs(zs, (ss => ods(qs, bs, ss) === as.name));
+         } = zs, Xs = As(ps, (ss => HDs(ts, Ps, ss) === os.name));
```

#### 8647. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105110-L105111` → after: `L105110-L105111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105110-L105111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105110-L105111) · [Before (L105110-L105111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105110-L105111)

```diff
-             Ps = lds(ss, UW(gs), qs, ds, vs.isJsxIdentifierExpected);
-           return Ps && Ps.name === as.name && ("ClassMemberSnippet/" === as.source && 106500 & ss.flags || "ObjectLiteralMethodSnippet/" === as.source && 8196 & ss.flags || Wds(qs) === as.source || "ObjectLiteralMemberWithComma/" === as.source) ? {
+             ks = yDs(ss, Vv(Os), ts, Ds, zs.isJsxIdentifierExpected);
+           return ks && ks.name === os.name && ("ClassMemberSnippet/" === os.source && 106500 & ss.flags || "ObjectLiteralMethodSnippet/" === os.source && 8196 & ss.flags || lDs(ts) === os.source || "ObjectLiteralMemberWithComma/" === os.source) ? {
```

#### 8648. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105126` → after: `L105126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105126) · [Before (L105126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105126)

```diff
-       function Sds(ss, Ms, qs, Ps, as, Ys, bs, gs, vs) {
+       function aDs(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
```

#### 8649. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105133` → after: `L105133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105133) · [Before (L105133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105133)

```diff
-           } = as,
+           } = os,
```

#### 8650. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105137-L105139` → after: `L105137-L105139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105137-L105139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105137-L105139) · [Before (L105137-L105139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105137-L105139)

```diff
-           } = Lds(Ps, qs);
-         if (n7(qs, Ps, Bs)) return dos.getStringLiteralCompletionDetails(Xs, qs, Ps, Bs, ss, Ys, vs, gs);
-         const is = cds(ss, Ms, qs, Ps, as, Ys, gs);
+           } = gDs(ks, ts);
+         if (B8(ts, ks, fs)) return qqs.getStringLiteralCompletionDetails(xs, ts, ks, fs, ss, Es, zs, Os);
+         const Ts = GDs(ss, Cs, ts, ks, os, Es, Os);
```

#### 8651. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105147` → after: `L105147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105147) · [Before (L105147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105147)

```diff
-                 return YOs.getJSDocTagNameCompletionDetails(Xs);
+                 return kHs.getJSDocTagNameCompletionDetails(xs);
```

#### 8652. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105149` → after: `L105149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105149) · [Before (L105149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105149)

```diff
-                 return YOs.getJSDocTagCompletionDetails(Xs);
+                 return kHs.getJSDocTagCompletionDetails(xs);
```

#### 8653. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105151` → after: `L105151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105151) · [Before (L105151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105151)

```diff
-                 return YOs.getJSDocParameterNameCompletionDetails(Xs);
+                 return kHs.getJSDocParameterNameCompletionDetails(xs);
```

#### 8654. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105153` → after: `L105153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105153) · [Before (L105153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105153)

```diff
-                 return Vs(ss.keywordCompletions, (ss => ss.name === Xs)) ? pds(Xs, "keyword", 5) : void 0;
+                 return ds(ss.keywordCompletions, (ss => ss.name === xs)) ? FDs(xs, "keyword", 5) : void 0;
```

#### 8655. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105161` → after: `L105161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105161) · [Before (L105161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105161)

```diff
-               location: as,
+               location: os,
```

#### 8656. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105168-L105169` → after: `L105168-L105169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105168-L105169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105168-L105169) · [Before (L105168-L105169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105168-L105169)

```diff
-             } = function(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs, Xs, ds, os, Bs, Os) {
-               if ((null == os ? void 0 : os.moduleSpecifier) && zs && sos(qs || zs, vs).replacementSpan) return {
+             } = function(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs, ps, xs, Ds, qs, fs, Hs) {
+               if ((null == qs ? void 0 : qs.moduleSpecifier) && ps && Cqs(ts || ps, zs).replacementSpan) return {
```

#### 8657. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105177` → after: `L105177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105177) · [Before (L105177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105177)

```diff
-                 } = Jds(bs, Ys, gs, ds, ss, as, Ms, Fs, qs, Xs);
+                 } = wDs(Ps, Es, Os, Ds, ss, os, Cs, hs, ts, xs);
```

#### 8658. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105182` → after: `L105182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105182) · [Before (L105182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105182)

```diff
-                       changes: Zis.ChangeTracker.with({
+                       changes: XMs.ChangeTracker.with({
```

#### 8659. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105194-L105195` → after: `L105194-L105195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105194-L105195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105194-L105195) · [Before (L105194-L105195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105194-L105195)

```diff
-               if (uXs(Ps)) {
-                 const ss = Wqs.getPromoteTypeOnlyCompletionAction(vs, Ps.declaration.name, Ys, bs, Xs, ds);
+               if (exs(ks)) {
+                 const ss = vts.getPromoteTypeOnlyCompletionAction(zs, ks.declaration.name, Es, Ps, xs, Ds);
```

#### 8660. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105202` → after: `L105202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105202) · [Before (L105202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105202)

```diff
-                 const Ms = Zis.ChangeTracker.with({
+                 const Cs = XMs.ChangeTracker.with({
```

#### 8661. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105215` → after: `L105215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105215) · [Before (L105215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105215)

```diff
-               if (!Ps || !eXs(Ps) && !hXs(Ps)) return {
+               if (!ks || !Ixs(ks) && !Yxs(ks)) return {
```

#### 8662. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105223` → after: `L105223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105223) · [Before (L105223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105223)

```diff
-                 ts = is.getMergedSymbol(gQ(as.exportSymbol || as, is)),
+                 ws = Ts.getMergedSymbol(hn(os.exportSymbol || os, Ts)),
```

#### 8663. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105228` → after: `L105228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105228) · [Before (L105228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105228)

```diff
-                 } = Wqs.getImportCompletionAction(ts, Ds, null == os ? void 0 : os.exportMapKey, vs, ss, Gs, bs, Ys, Xs, zs && QK(zs) ? zs.getStart(vs) : Fs, ds, Os);
+                 } = vts.getImportCompletionAction(ws, Ms, null == qs ? void 0 : qs.exportMapKey, zs, ss, Xs, Ps, Es, xs, ps && VB(ps) ? ps.getStart(zs) : hs, Ds, Hs);
```

#### 8664. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105233-L105234` → after: `L105233-L105234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105233-L105234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105233-L105234) · [Before (L105233-L105234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105233-L105234)

```diff
-             }(Xs, as, Bs, Os, Ms, ss, Ys, zs, qs, Ps, Ds, bs, gs, os, ds, vs);
-             return Hds(Ms, wXs(Os) ? Os.symbolName : Ms.name, Fs, qs, as, vs, ts, Gs)
+             }(xs, os, fs, Hs, Cs, ss, Es, ps, ts, ks, Ms, Ps, Os, qs, Ds, zs);
+             return BDs(Cs, mxs(Hs) ? Hs.symbolName : Cs.name, hs, ts, os, zs, ws, Xs)
```

#### 8665. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105240` → after: `L105240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105240) · [Before (L105240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105240)

```diff
-             return pds(ods(qs, gs, ss), "string", "string" === typeof ss ? 8 : 7)
+             return FDs(HDs(ts, Os, ss), "string", "string" === typeof ss ? 8 : 7)
```

#### 8666. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105243` → after: `L105243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105243) · [Before (L105243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105243)

```diff
-             const Ms = Fds(Os.parent, qs, gs, ss.getCompilerOptions(), Ys, ss, void 0);
+             const Cs = xDs(Hs.parent, ts, Os, ss.getCompilerOptions(), Es, ss, void 0);
```

#### 8667. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105248` → after: `L105248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105248) · [Before (L105248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105248)

```diff
-               } = Ms, Ps = Zis.ChangeTracker.with({
+               } = Cs, ks = XMs.ChangeTracker.with({
```

#### 8668. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105274` → after: `L105274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105274) · [Before (L105274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105274)

```diff
-             return fds().some((ss => ss.name === Xs)) ? pds(Xs, "keyword", 5) : void 0;
+             return iDs().some((ss => ss.name === xs)) ? FDs(xs, "keyword", 5) : void 0;
```

#### 8669. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105280-L105281` → after: `L105280-L105281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105280-L105281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105280-L105281) · [Before (L105280-L105281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105280-L105281)

```diff
-       function pds(ss, Ms, qs) {
-         return Kds(ss, "", Ms, [P9(ss, qs)])
+       function FDs(ss, Cs, ts) {
+         return bDs(ss, "", Cs, [k2(ss, ts)])
```

#### 8670. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105284` → after: `L105284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105284) · [Before (L105284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105284)

```diff
-       function Hds(ss, Ms, qs, Ps, as, Ys, bs, gs) {
+       function BDs(ss, Cs, ts, ks, os, Es, Ps, Os) {
```

#### 8671. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105290-L105291` → after: `L105290-L105291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105290-L105291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105290-L105291) · [Before (L105290-L105291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105290-L105291)

```diff
-         } = qs.runWithCancellationToken(Ys, (Ms => dis.getSymbolDisplayPartsDocumentationAndSymbolKind(Ms, ss, Ps, as, as, 7)));
-         return Kds(Ms, dis.getSymbolModifiers(qs, ss), zs, vs, Fs, Xs, bs, gs)
+         } = ts.runWithCancellationToken(Es, (Cs => pMs.getSymbolDisplayPartsDocumentationAndSymbolKind(Cs, ss, ks, os, os, 7)));
+         return bDs(Cs, pMs.getSymbolModifiers(ts, ss), ps, zs, hs, xs, Ps, Os)
```

#### 8672. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105294` → after: `L105294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105294) · [Before (L105294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105294)

```diff
-       function Kds(ss, Ms, qs, Ps, as, Ys, bs, gs) {
+       function bDs(ss, Cs, ts, ks, os, Es, Ps, Os) {
```

#### 8673. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105300` → after: `L105300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105300) · [Before (L105300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105300)

```diff
-           documentation: as,
+           documentation: os,
```

#### 8674. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105308-L105309` → after: `L105308-L105309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105308-L105309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105308-L105309) · [Before (L105308-L105309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105308-L105309)

```diff
-       function nds(ss, Ms, qs, Ps, as, Ys, bs) {
-         const gs = cds(ss, Ms, qs, Ps, as, Ys, bs);
+       function cDs(ss, Cs, ts, ks, os, Es, Ps) {
+         const Os = GDs(ss, Cs, ts, ks, os, Es, Ps);
```

#### 8675. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105312` → after: `L105312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105312) · [Before (L105312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105312)

```diff
-       var Ids = (ss => (ss[ss.ObjectPropertyDeclaration = 0] = "ObjectPropertyDeclaration", ss[ss.Global = 1] = "Global", ss[ss.PropertyAccess = 2] = "PropertyAccess", ss[ss.MemberLike = 3] = "MemberLike", ss[ss.String = 4] = "String", ss[ss.None = 5] = "None", ss))(Ids || {});
+       var KDs = (ss => (ss[ss.ObjectPropertyDeclaration = 0] = "ObjectPropertyDeclaration", ss[ss.Global = 1] = "Global", ss[ss.PropertyAccess = 2] = "PropertyAccess", ss[ss.MemberLike = 3] = "MemberLike", ss[ss.String = 4] = "String", ss[ss.None = 5] = "None", ss))(KDs || {});
```

#### 8676. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105314` → after: `L105314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105314) · [Before (L105314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105314)

```diff
-       function kds(ss, Ms, qs) {
+       function RDs(ss, Cs, ts) {
```

#### 8677. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105319` → after: `L105319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105319) · [Before (L105319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105319)

```diff
-         }(ss.parent) ? ss : kds(ss.parent, Ms, qs))
+         }(ss.parent) ? ss : RDs(ss.parent, Cs, ts))
```

#### 8678. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105322` → after: `L105322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105322) · [Before (L105322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105322)

```diff
-       function xds(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs) {
+       function LDs(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs) {
```

#### 8679. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105324` → after: `L105324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105324) · [Before (L105324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105324)

```diff
-           Xs = vds(qs, Ps);
+           xs = pDs(ts, ks);
```

#### 8680. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105326` → after: `L105326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105326) · [Before (L105326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105326)

```diff
-           Os = U7(qs, as);
+           Hs = S8(ts, os);
```

#### 8681. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105328` → after: `L105328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105328) · [Before (L105328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105328)

```diff
-         const is = y7(qs, as, Os);
+         const Ts = r8(ts, os, Hs);
```

#### 8682. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105334-L105335` → after: `L105334-L105335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105334-L105335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105334-L105335) · [Before (L105334-L105335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105334-L105335)

```diff
-           if (C7(qs, as)) {
-             if (64 === qs.text.charCodeAt(as - 1)) return {
+           if (Z8(ts, os)) {
+             if (64 === ts.text.charCodeAt(os - 1)) return {
```

#### 8683. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105339-L105340` → after: `L105339-L105340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105339-L105340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105339-L105340) · [Before (L105339-L105340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105339-L105340)

```diff
-               const ss = V8(as, qs);
-               if (!/[^*|\s(/)]/.test(qs.text.substring(ss, as))) return {
+               const ss = Y_(os, ts);
+               if (!/[^*|\s(/)]/.test(ts.text.substring(ss, os))) return {
```

#### 8684. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105347` → after: `L105347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105347) · [Before (L105347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105347)

```diff
-           }(Os, as);
+           }(Hs, os);
```

#### 8685. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105349` → after: `L105349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105349) · [Before (L105349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105349)

```diff
-             if (ss.tagName.pos <= as && as <= ss.tagName.end) return {
+             if (ss.tagName.pos <= os && os <= ss.tagName.end) return {
```

#### 8686. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105372` → after: `L105372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105372) · [Before (L105372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105372)

```diff
-                   return Ms && 310 === Ms.kind ? Ms : void 0
+                   return Cs && 310 === Cs.kind ? Cs : void 0
```

#### 8687. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105377` → after: `L105377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105377) · [Before (L105377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105377)

```diff
-               if (Ms && (Os = U7(qs, as), Os && (Mt(Os) || 349 === Os.parent.kind && Os.parent.name === Os) || (Ds = GM(Ms))), !Ds && Bx(ss) && (vB(ss.name) || ss.name.pos <= as && as <= ss.name.end)) return {
+               if (Cs && (Hs = S8(ts, os), Hs && (kX(Hs) || 349 === Hs.parent.kind && Hs.parent.name === Hs) || (Ms = AC(Cs))), !Ms && qR(ss) && (hf(ss.name) || ss.name.pos <= os && os <= ss.name.end)) return {
```

#### 8688. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105387` → after: `L105387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105387) · [Before (L105387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105387)

```diff
-           Qs = Lds(as, qs),
+           us = gDs(os, ts),
```

#### 8689. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105391` → after: `L105391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105391) · [Before (L105391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105391)

```diff
-         let cs, Ss, Hs, Ks = Os,
+         let ls, Vs, as, Fs = Hs,
```

#### 8690. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105398` → after: `L105398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105398) · [Before (L105398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105398)

```diff
-           As = G7(qs, as),
+           Us = X8(ts, os),
```

#### 8691. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105403` → after: `L105403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105403) · [Before (L105403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105403)

```diff
-           const ss = sos(Es, qs);
+           const ss = Cqs(vs, ts);
```

#### 8692. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105411` → after: `L105411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105411) · [Before (L105411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105411)

```diff
-                 sortText: AXs.GlobalsOrKeywords
+                 sortText: ixs.GlobalsOrKeywords
```

#### 8693. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105423` → after: `L105423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105423) · [Before (L105423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105423)

```diff
-                   return (vK(ss) || BX(ss)) && (j8(ss, as) || as === ss.end && (!!ss.isUnterminated || vK(ss)))
+                   return (xB(ss) || Xx(ss)) && (N_(ss, os) || os === ss.end && (!!ss.isUnterminated || xB(ss)))
```

#### 8694. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105453` → after: `L105453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105453) · [Before (L105453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105453)

```diff
-                       return !jds(ss);
+                       return !jDs(ss);
```

#### 8695. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105458` → after: `L105458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105458) · [Before (L105458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105458)

```diff
-                         }(ss, as)) return !1;
+                         }(ss, os)) return !1;
```

#### 8696. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105476-L105478` → after: `L105476-L105478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105476-L105478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105476-L105478) · [Before (L105476-L105478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105476-L105478)

```diff
-                   if (eds(Nds(ss)) && jds(ss)) return !1;
-                   if (BM(ss) && (!QK(ss) || UX(Nds(ss)) || GM(ss))) return !1;
-                   switch (Nds(ss)) {
+                   if (JDs(YDs(ss)) && jDs(ss)) return !1;
+                   if (fC(ss) && (!VB(ss) || Gx(YDs(ss)) || AC(ss))) return !1;
+                   switch (YDs(ss)) {
```

#### 8697. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105497` → after: `L105497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105497) · [Before (L105497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105497)

```diff
-                   if (bs && ss === Ws && OM(ss, as)) return !1;
+                   if (Ps && ss === ns && HC(ss, os)) return !1;
```

#### 8698. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105499` → after: `L105499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105499) · [Before (L105499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105499)

```diff
-                   if (gs && ss !== Ws && TX(Ws.parent.parent) && as <= Ws.end) {
+                   if (Os && ss !== ns && rx(ns.parent.parent) && os <= ns.end) {
```

#### 8699. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105503` → after: `L105503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105503) · [Before (L105503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105503)

```diff
-                   return Mt(ss) && !nk(ss.parent) && !Zk(ss.parent) && !((TX(ss.parent) || lI(ss.parent) || RK(ss.parent)) && (ss !== Ws || as > Ws.end))
+                   return kX(ss) && !BK(ss.parent) && !AK(ss.parent) && !((rx(ss.parent) || Uc(ss.parent) || QB(ss.parent)) && (ss !== ns || os > ns.end))
```

#### 8700. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105520` → after: `L105520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105520) · [Before (L105520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105520)

```diff
-             }(Es)) return Ms("Returning an empty list because completion was requested in an invalid position."), fs ? bds(fs, Us, oM().isNewIdentifierLocation) : void 0;
+             }(vs)) return Cs("Returning an empty list because completion was requested in an invalid position."), ys ? zDs(ys, Ss, qC().isNewIdentifierLocation) : void 0;
```

#### 8701. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105554` → after: `L105554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105554) · [Before (L105554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105554)

```diff
-                 if (!mds(Ps)) break;
+                 if (!sqs(ks)) break;
```

#### 8702. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105565` → after: `L105565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105565) · [Before (L105565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105565)

```diff
-                 if (Ps.initializer === Ws && Ws.end < as) {
+                 if (ks.initializer === ns && ns.end < os) {
```

#### 8703. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105618-L105621` → after: `L105618-L105621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105618-L105621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105618-L105621) · [Before (L105618-L105621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105618-L105621)

```diff
-             qs && (ys = !0, Hs = []);
-             let as = zs.getSymbolAtLocation(Ks);
-             if (as && (as = gQ(as, zs), 1920 & as.flags)) {
-               const bs = zs.getExportsOfModule(as);
+             ts && (is = !0, as = []);
+             let os = ps.getSymbolAtLocation(Fs);
+             if (os && (os = hn(os, ps), 1920 & os.flags)) {
+               const Ps = ps.getExportsOfModule(os);
```

#### 8704. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105623-L105624` → after: `L105623-L105624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105623-L105624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105623-L105624) · [Before (L105623-L105624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105623-L105624)

```diff
-               const gs = Ms => zs.isValidPropertyAccess(ss ? Ks : Ks.parent, Ms.name),
-                 vs = ss => gos(ss, zs),
+               const Os = Cs => ps.isValidPropertyAccess(ss ? Fs : Fs.parent, Cs.name),
+                 zs = ss => zqs(ss, ps),
```

#### 8705. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105628` → after: `L105628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105628) · [Before (L105628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105628)

```diff
-                 } : Ps ? ss => vs(ss) || gs(ss) : Ms || Ds ? vs : gs;
+                 } : ks ? ss => zs(ss) || Os(ss) : Cs || Ms ? zs : Os;
```

#### 8706. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105630-L105631` → after: `L105630-L105631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105630-L105631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105630-L105631) · [Before (L105630-L105631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105630-L105631)

```diff
-               if (!Ms && !Ds && as.declarations && as.declarations.some((ss => 308 !== ss.kind && 268 !== ss.kind && 267 !== ss.kind))) {
-                 let ss = zs.getTypeOfSymbolAtLocation(as, Ks).getNonOptionalType(),
+               if (!Cs && !Ms && os.declarations && os.declarations.some((ss => 308 !== ss.kind && 268 !== ss.kind && 267 !== ss.kind))) {
+                 let ss = ps.getTypeOfSymbolAtLocation(os, Fs).getNonOptionalType(),
```

#### 8707. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105661` → after: `L105661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105661) · [Before (L105661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105661)

```diff
-         } else if (!XM()) return fs ? bds(fs, Us, ys) : void 0;
+         } else if (!xC()) return ys ? zDs(ys, Ss, is) : void 0;
```

#### 8708. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105665` → after: `L105665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105665) · [Before (L105665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105665)

```diff
-               parent: as
+               parent: os
```

#### 8709. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105671` → after: `L105671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105671) · [Before (L105671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105671)

```diff
-                 switch (as.kind) {
+                 switch (os.kind) {
```

#### 8710. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105673` → after: `L105673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105673) · [Before (L105673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105673)

```diff
-                     return Ps.getContextualType(as.initializer);
+                     return ks.getContextualType(os.initializer);
```

#### 8711. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105675` → after: `L105675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105675) · [Before (L105675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105675)

```diff
-                     return Ps.getTypeAtLocation(as.left);
+                     return ks.getTypeAtLocation(os.left);
```

#### 8712. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105677` → after: `L105677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105677) · [Before (L105677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105677)

```diff
-                     return Ps.getContextualTypeForJsxAttribute(as);
+                     return ks.getContextualTypeForJsxAttribute(os);
```

#### 8713. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105682` → after: `L105682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105682) · [Before (L105682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105682)

```diff
-                 return Ps.getContextualType(as);
+                 return ks.getContextualType(os);
```

#### 8714. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105684` → after: `L105684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105684) · [Before (L105684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105684)

```diff
-                 const Ys = vq(as, ck);
+                 const Es = zt(os, lK);
```

#### 8715. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105687` → after: `L105687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105687) · [Before (L105687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105687)

```diff
-                 return !Wk(as) || Bk(as.parent) || Dk(as.parent) ? void 0 : Ps.getContextualTypeForJsxAttribute(as.parent);
+                 return !nK(os) || qK(os.parent) || MK(os.parent) ? void 0 : ks.getContextualTypeForJsxAttribute(os.parent);
```

#### 8716. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105689-L105690` → after: `L105689-L105690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105689-L105690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105689-L105690) · [Before (L105689-L105690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105689-L105690)

```diff
-                 const bs = SJs.getArgumentInfoForCompletions(ss, Ms, qs, Ps);
-                 return bs ? Ps.getContextualTypeForArgumentAtIndex(bs.invocation, bs.argumentIndex) : C9(ss.kind) && rn(as) && C9(as.operatorToken.kind) ? Ps.getTypeAtLocation(as.left) : Ps.getContextualType(ss, 4) || Ps.getContextualType(ss)
+                 const Ps = lTs.getArgumentInfoForCompletions(ss, Cs, ts, ks);
+                 return Ps ? ks.getContextualTypeForArgumentAtIndex(Ps.invocation, Ps.argumentIndex) : Q2(ss.kind) && Nb(os) && Q2(os.operatorToken.kind) ? ks.getTypeAtLocation(os.left) : ks.getContextualType(ss, 4) || ks.getContextualType(ss)
```

#### 8717. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105692` → after: `L105692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105692) · [Before (L105692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105692)

```diff
-           }(Ws, as, qs, zs),
+           }(ns, os, ts, ps),
```

#### 8718. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105697` → after: `L105697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105697) · [Before (L105697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105697)

```diff
-               return Ps && 424 & Ps.flags && !JQ(Ps) ? kds(Ps, ss, qs) : void 0
+               return ks && 424 & ks.flags && !wn(ks) ? RDs(ks, ss, ts) : void 0
```

#### 8719. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105724` → after: `L105724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105724) · [Before (L105724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105724)

```diff
-           defaultCommitCharacters: Hs
+           defaultCommitCharacters: as
```

#### 8720. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105728-L105729` → after: `L105728-L105729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105728-L105729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105728-L105729) · [Before (L105728-L105729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105728-L105729)

```diff
-           ss.getStringIndexType() && (ys = !0, Hs = []), Is && Vs(ss.getCallSignatures()) && (ys = !0, Hs ?? (Hs = fXs));
-           const Ps = 206 === Ks.kind ? Ks : Ks.parent;
+           ss.getStringIndexType() && (is = !0, as = []), bs && ds(ss.getCallSignatures()) && (is = !0, as ?? (as = rxs));
+           const ks = 206 === Fs.kind ? Fs : Fs.parent;
```

#### 8721. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105731-L105732` → after: `L105731-L105732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105731-L105732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105731-L105732) · [Before (L105731-L105732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105731-L105732)

```diff
-             for (const as of ss.getApparentProperties()) zs.isValidPropertyAccessForCompletions(Ps, ss, as) && FM(as, !1, qs);
-           else ms.push(...ps(wds(ss, zs), (Ms => zs.isValidPropertyAccessForCompletions(Ps, ss, Ms))));
+             for (const os of ss.getApparentProperties()) ps.isValidPropertyAccessForCompletions(ks, ss, os) && hC(os, !1, ts);
+           else ms.push(...Gs(NDs(ss, ps), (Cs => ps.isValidPropertyAccessForCompletions(ks, ss, Cs))));
```

#### 8722. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105746` → after: `L105746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105746) · [Before (L105746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105746)

```diff
-               Bs = bs && kds(bs, Es, zs),
+               fs = Ps && RDs(Ps, vs, ps),
```

#### 8723. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105750` → after: `L105750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105750) · [Before (L105750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105750)

```diff
-               ms.push(Bs), MM[Me(Bs)] = AXs.GlobalsOrKeywords;
+               ms.push(fs), CC[sQ(fs)] = ixs.GlobalsOrKeywords;
```

#### 8724. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105756` → after: `L105756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105756) · [Before (L105756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105756)

```diff
-                   } = (Ns || (Ns = Wqs.createImportSpecifierResolver(qs, ss, gs, Ys))).getModuleSpecifierForBestExportInfo([{
+                   } = (Is || (Is = vts.createImportSpecifierResolver(ts, ss, Os, Es))).getModuleSpecifierForBestExportInfo([{
```

#### 8725. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105763` → after: `L105763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105763) · [Before (L105763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105763)

```diff
-                   }], as, pc(As)) || {};
+                   }], os, cV(Us)) || {};
```

#### 8726. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105788` → after: `L105788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105788) · [Before (L105788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105788)

```diff
-             })(ss) && (MM[Me(ss)] = AXs.LocalDeclarationPriority)
+             })(ss) && (CC[sQ(ss)] = ixs.LocalDeclarationPriority)
```

#### 8727. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105826` → after: `L105826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105826) · [Before (L105826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105826)

```diff
-               qs = rds(Ms, zs);
+               ts = mDs(Cs, ps);
```

#### 8728. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105829-L105830` → after: `L105829-L105830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105829-L105830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105829-L105830) · [Before (L105829-L105830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105829-L105830)

```diff
-               as = wds(qs, zs),
-               Ys = wds(Ps, zs),
+               os = NDs(ts, ps),
+               Es = NDs(ks, ps),
```

#### 8729. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105832` → after: `L105832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105832) · [Before (L105832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105832)

```diff
-             return Ys.forEach((ss => bs.add(ss.escapedName))), ms = rs(ms, ps(as, (ss => !bs.has(ss.escapedName)))), us = 0, ys = !0, 1
+             return Es.forEach((ss => Ps.add(ss.escapedName))), ms = Ns(ms, Gs(os, (ss => !Ps.has(ss.escapedName)))), Ys = 0, is = !0, 1
```

#### 8730. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105840` → after: `L105840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105840) · [Before (L105840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105840)

```diff
-                     parent: as
+                     parent: os
```

#### 8731. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105845` → after: `L105845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105845) · [Before (L105845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105845)

```diff
-                       if (In(as) || pn(as)) return as;
+                       if (Kb(os) || Fb(os)) return os;
```

#### 8732. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105848` → after: `L105848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105848) · [Before (L105848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105848)

```diff
-                       return uK(as) ? vq(as.parent, In) : void 0;
+                       return NB(os) ? zt(os.parent, Kb) : void 0;
```

#### 8733. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105850` → after: `L105850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105850) · [Before (L105850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105850)

```diff
-                       return vq(as.parent, In);
+                       return zt(os.parent, Kb);
```

#### 8734. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105855` → after: `L105855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105855) · [Before (L105855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105855)

```diff
-                         const Ps = IF(as, Kk);
+                         const ks = gh(os, FK);
```

#### 8735. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105860-L105862` → after: `L105860-L105862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105860-L105862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105860-L105862) · [Before (L105860-L105862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105860-L105862)

```diff
-                       if ((null == (Ps = as.parent) ? void 0 : Ps.parent) && (uK(as.parent) || rK(as.parent) || jK(as.parent)) && In(as.parent.parent)) return as.parent.parent;
-                       if (Ik(as) && In(as.parent)) return as.parent;
-                       const Ys = IF(as, Kk);
+                       if ((null == (ks = os.parent) ? void 0 : ks.parent) && (NB(os.parent) || sb(os.parent) || Cb(os.parent)) && Kb(os.parent.parent)) return os.parent.parent;
+                       if (bK(os) && Kb(os.parent)) return os.parent;
+                       const Es = gh(os, FK);
```

#### 8736. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105867` → after: `L105867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105867) · [Before (L105867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105867)

```diff
-               }(Es, as, qs);
+               }(vs, os, ts);
```

#### 8737. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105883` → after: `L105883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105883) · [Before (L105883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105883)

```diff
-               if (ys = !!qs || !!Ps, Fs = uds(ss, Ms, bs, zs), Xs = bs.properties, 0 === Fs.length && !Ps) return 0
+               if (is = !!ts || !!ks, hs = dDs(ss, Cs, Ps, ps), xs = Ps.properties, 0 === hs.length && !ks) return 0
```

#### 8738. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105912-L105913` → after: `L105912-L105913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105912-L105913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105912-L105913) · [Before (L105912-L105913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105912-L105913)

```diff
-                 const as = ss.filter((ss => !Ps.has(ss.escapedName)));
-                 return tM(qs, as), as
+                 const os = ss.filter((ss => !ks.has(ss.escapedName)));
+                 return XC(ts, os), os
```

#### 8739. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105919-L105920` → after: `L105919-L105920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105919-L105920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105919-L105920) · [Before (L105919-L105920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105919-L105920)

```diff
-                     as = null == sM ? void 0 : sM[Ms],
-                     Ys = lds(ss, UW(Ps), as, 0, !1);
+                     os = null == sC ? void 0 : sC[Cs],
+                     Es = yDs(ss, Vv(ks), os, 0, !1);
```

#### 8740. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105922` → after: `L105922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105922) · [Before (L105922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105922)

```diff
-                     const ss = MM[qs] ?? AXs.LocationPriority,
+                     const ss = CC[ts] ?? ixs.LocationPriority,
```

#### 8741. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105926` → after: `L105926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105926) · [Before (L105926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105926)

```diff
-                     MM[qs] = AXs.ObjectLiteralProperty(ss, Ms)
+                     CC[ts] = ixs.ObjectLiteralProperty(ss, Cs)
```

#### 8742. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105936-L105937` → after: `L105936-L105937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105936-L105937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105936-L105937) · [Before (L105936-L105937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105936-L105937)

```diff
-                   const as = lds(Ms, UW(Ps), void 0, 0, !1);
-                   if (!as) return;
+                   const os = yDs(Cs, Vv(ks), void 0, 0, !1);
+                   if (!os) return;
```

#### 8743. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105940` → after: `L105940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105940) · [Before (L105940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105940)

```diff
-                   } = as, Fs = Dds(Ms, bs, qs, ss, gs, Ps, Ys, vs);
+                   } = os, hs = XDs(Cs, Ps, ts, ss, Os, ks, Es, zs);
```

#### 8744. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105964-L105965` → after: `L105964-L105965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105964-L105965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105964-L105965) · [Before (L105964-L105965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105964-L105965)

```diff
-               as = new Set(ss.elements.filter((ss => !GM(ss))).map((ss => pB(ss.propertyName || ss.name)))),
-               Ys = Ps.filter((ss => "default" !== ss.escapedName && !as.has(ss.escapedName)));
+               os = new Set(ss.elements.filter((ss => !AC(ss))).map((ss => Ff(ss.propertyName || ss.name)))),
+               Es = ks.filter((ss => "default" !== ss.escapedName && !os.has(ss.escapedName)));
```

#### 8745. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L105980-L105981` → after: `L105980-L105981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR105980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L105980-L105981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L105980-L105981) · [Before (L105980-L105981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L105980-L105981)

```diff
-               var Ps, as;
-               ms.push(ss), (null == (as = null == (Ps = qs.symbol) ? void 0 : Ps.exports) ? void 0 : as.has(Ms)) && (MM[Me(ss)] = AXs.OptionalMember)
+               var ks, os;
+               ms.push(ss), (null == (os = null == (ks = ts.symbol) ? void 0 : ks.exports) ? void 0 : os.has(Cs)) && (CC[sQ(ss)] = ixs.OptionalMember)
```

#### 8746. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106009` → after: `L106009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106009) · [Before (L106009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106009)

```diff
-                   if (jds(qs)) return IF(qs, QQ)
+                   if (jDs(ts)) return gh(ts, Vn)
```

#### 8747. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106018` → after: `L106018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106018) · [Before (L106018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106018)

```diff
-                   return jds(qs) && qs.parent.name === qs ? qs.parent.parent : vq(qs, QQ);
+                   return jDs(ts) && ts.parent.name === ts ? ts.parent.parent : zt(ts, Vn);
```

#### 8748. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106025-L106026` → after: `L106025-L106026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106025-L106026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106025-L106026) · [Before (L106025-L106026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106025-L106026)

```diff
-                     const as = TX(Ms.parent.parent) ? eds : Cds;
-                     return as(Ms.kind) || 42 === Ms.kind || QK(Ms) && as(AF(Ms) ?? 0) ? Ms.parent.parent : void 0
+                     const os = rx(Cs.parent.parent) ? JDs : QDs;
+                     return os(Cs.kind) || 42 === Cs.kind || VB(Cs) && os(Zh(Cs) ?? 0) ? Cs.parent.parent : void 0
```

#### 8749. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106030` → after: `L106030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106030) · [Before (L106030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106030)

```diff
-             }(qs, Es, As, as);
+             }(ts, vs, Us, os);
```

#### 8750. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106053-L106058` → after: `L106053-L106058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106053-L106058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106053-L106058) · [Before (L106053-L106058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106053-L106058)

```diff
-                 for (const as of Ms) {
-                   if (173 !== as.kind && 175 !== as.kind && 178 !== as.kind && 179 !== as.kind) continue;
-                   if (GM(as)) continue;
-                   if (WZ(as, 2)) continue;
-                   if (cZ(as) !== !!(256 & qs)) continue;
-                   const ss = kt(as.name);
+                 for (const os of Cs) {
+                   if (173 !== os.kind && 175 !== os.kind && 178 !== os.kind && 179 !== os.kind) continue;
+                   if (AC(os)) continue;
+                   if (lS(os, 2)) continue;
+                   if (GS(os) !== !!(256 & ts)) continue;
+                   const ss = RX(os.name);
```

#### 8751. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106113-L106115` → after: `L106113-L106115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106113-L106115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106113-L106115) · [Before (L106113-L106115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106113-L106115)

```diff
-               const as = ss.filter((ss => !qs.has(ss.escapedName)));
-               return tM(Ps, as), as
-             }(uds(Ms, Ps, ss.attributes, zs), ss.attributes.properties)), DM(), us = 3, ys = !1, 1
+               const os = ss.filter((ss => !ts.has(ss.escapedName)));
+               return XC(ks, os), os
+             }(dDs(Cs, ks, ss.attributes, ps), ss.attributes.properties)), wC(), Ys = 3, is = !1, 1
```

#### 8752. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106125` → after: `L106125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106125) · [Before (L106125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106125)

```diff
-               defaultCommitCharacters: Hs
+               defaultCommitCharacters: as
```

#### 8753. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106127` → after: `L106127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106127) · [Before (L106127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106127)

```diff
-             const ss = Ws !== Es ? Ws.getStart() : as,
+             const ss = ns !== vs ? ns.getStart() : os,
```

#### 8754. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106147-L106149` → after: `L106147-L106149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106147-L106149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106147-L106149) · [Before (L106147-L106149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106147-L106149)

```diff
-             for (let as = 0; as < ms.length; as++) {
-               const ss = ms[as];
-               if (zs.isArgumentsSymbol(ss) || Vs(ss.declarations, (ss => ss.getSourceFile() === qs)) || (MM[Me(ss)] = AXs.GlobalsOrKeywords), bs && !(111551 & ss.flags)) {
+             for (let os = 0; os < ms.length; os++) {
+               const ss = ms[os];
+               if (ps.isArgumentsSymbol(ss) || ds(ss.declarations, (ss => ss.getSourceFile() === ts)) || (CC[sQ(ss)] = ixs.GlobalsOrKeywords), Ps && !(111551 & ss.flags)) {
```

#### 8755. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106156` → after: `L106156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106156) · [Before (L106156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106156)

```diff
-                   sM[as] = ss
+                   sC[os] = ss
```

#### 8756. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106161` → after: `L106161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106161) · [Before (L106161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106161)

```diff
-               const ss = zs.tryGetThisTypeAt(Ms, !1, TX(Ms.parent) ? Ms : void 0);
+               const ss = ps.tryGetThisTypeAt(Cs, !1, rx(Cs.parent) ? Cs : void 0);
```

#### 8757. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106165-L106166` → after: `L106165-L106166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106165-L106166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106165-L106166) · [Before (L106165-L106166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106165-L106166)

```diff
-                   const as = qs.resolveName("global", void 0, 111551, !1);
-                   if (as && qs.getTypeOfSymbolAtLocation(as, Ms) === ss) return !0;
+                   const os = ts.resolveName("global", void 0, 111551, !1);
+                   if (os && ts.getTypeOfSymbolAtLocation(os, Cs) === ss) return !0;
```

#### 8758. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106171` → after: `L106171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106171) · [Before (L106171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106171)

```diff
-                 for (const Ms of wds(ss, zs)) sM[ms.length] = {
+                 for (const Cs of NDs(ss, ps)) sC[ms.length] = {
```

#### 8759. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106173` → after: `L106173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106173) · [Before (L106173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106173)

```diff
-                 }, ms.push(Ms), MM[Me(Ms)] = AXs.SuggestedClassMembers
+                 }, ms.push(Cs), CC[sQ(Cs)] = ixs.SuggestedClassMembers
```

#### 8760. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106195` → after: `L106195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106195) · [Before (L106195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106195)

```diff
-             return C_(Ms.isFromPackageJson ? ds : ss, qs, vq(Ms.moduleSymbol.valueDeclaration, xk), Ms.moduleSymbol, Ys, os, aM(Ms.isFromPackageJson), zs)
+             return Q9(Cs.isFromPackageJson ? Ds : ss, ts, zt(Cs.moduleSymbol.valueDeclaration, KK), Cs.moduleSymbol, Es, qs, oC(Cs.isFromPackageJson), ps)
```

#### 8761. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106197` → after: `L106197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106197) · [Before (L106197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106197)

```diff
-           rXs("collectAutoImports", gs, Ns || (Ns = Wqs.createImportSpecifierResolver(qs, ss, gs, Ys)), ss, as, Ys, !!Ss, pc(As), (ss => {
+           jxs("collectAutoImports", Os, Is || (Is = vts.createImportSpecifierResolver(ts, ss, Os, Es)), ss, os, Es, !!Vs, cV(Us), (ss => {
```

#### 8762. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106204-L106205` → after: `L106204-L106205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106204-L106205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106204-L106205) · [Before (L106204-L106205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106204-L106205)

```diff
-               return (!ks || !(qs < 65 || qs > 90)) && (!!bs || Fos(ss, vs))
-             }), ((Ms, qs, Ps, as) => {
+               return (!cs || !(ts < 65 || ts > 90)) && (!!Ps || pqs(ss, zs))
+             }), ((Cs, ts, ks, os) => {
```

#### 8763. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106218-L106219` → after: `L106218-L106219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106218-L106219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106218-L106219) · [Before (L106218-L106219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106218-L106219)

```diff
-                 if (MM[qs] === AXs.GlobalsOrKeywords) return;
-                 sM[ms.length] = Ms, MM[qs] = Ss ? AXs.LocationPriority : AXs.AutoImportSuggestions, ms.push(ss)
+                 if (CC[ts] === ixs.GlobalsOrKeywords) return;
+                 sC[ms.length] = Cs, CC[ts] = Vs ? ixs.LocationPriority : ixs.AutoImportSuggestions, ms.push(ss)
```

#### 8764. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106224` → after: `L106224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106224) · [Before (L106224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106224)

```diff
-                 exportMapKey: as,
+                 exportMapKey: os,
```

#### 8765. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106238` → after: `L106238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106238) · [Before (L106238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106238)

```diff
-               Ms = Nds(Es);
+               Cs = YDs(vs);
```

#### 8766. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106245-L106246` → after: `L106245-L106246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106245-L106246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106245-L106246) · [Before (L106245-L106246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106245-L106246)

```diff
-                     return bv(qs, ss.end).line !== bv(qs, as).line ? {
-                       defaultCommitCharacters: RXs,
+                     return pz(ts, ss.end).line !== pz(ts, os).line ? {
+                       defaultCommitCharacters: Zxs,
```

#### 8767. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106249` → after: `L106249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106249) · [Before (L106249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106249)

```diff
-                       defaultCommitCharacters: fXs,
+                       defaultCommitCharacters: rxs,
```

#### 8768. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106255` → after: `L106255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106255) · [Before (L106255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106255)

```diff
-                       defaultCommitCharacters: RXs, isNewIdentifierLocation: !0
+                       defaultCommitCharacters: Zxs, isNewIdentifierLocation: !0
```

#### 8769. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106265` → after: `L106265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106265) · [Before (L106265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106265)

```diff
-                       defaultCommitCharacters: fXs, isNewIdentifierLocation: !0
+                       defaultCommitCharacters: rxs, isNewIdentifierLocation: !0
```

#### 8770. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106269` → after: `L106269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106269) · [Before (L106269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106269)

```diff
-                       defaultCommitCharacters: fXs, isNewIdentifierLocation: !1
+                       defaultCommitCharacters: rxs, isNewIdentifierLocation: !1
```

#### 8771. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106277-L106278` → after: `L106277-L106278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106277-L106278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106277-L106278) · [Before (L106277-L106278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106277-L106278)

```diff
-                     return bv(qs, ss.end).line !== bv(qs, as).line ? {
-                       defaultCommitCharacters: RXs,
+                     return pz(ts, ss.end).line !== pz(ts, os).line ? {
+                       defaultCommitCharacters: Zxs,
```

#### 8772. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106281` → after: `L106281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106281) · [Before (L106281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106281)

```diff
-                       defaultCommitCharacters: fXs,
+                       defaultCommitCharacters: rxs,
```

#### 8773. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106287` → after: `L106287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106287) · [Before (L106287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106287)

```diff
-                       defaultCommitCharacters: RXs, isNewIdentifierLocation: !0
+                       defaultCommitCharacters: Zxs, isNewIdentifierLocation: !0
```

#### 8774. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106296` → after: `L106296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106296) · [Before (L106296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106296)

```diff
-                       defaultCommitCharacters: fXs, isNewIdentifierLocation: !1
+                       defaultCommitCharacters: rxs, isNewIdentifierLocation: !1
```

#### 8775. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106306` → after: `L106306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106306) · [Before (L106306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106306)

```diff
-                       defaultCommitCharacters: fXs, isNewIdentifierLocation: !0
+                       defaultCommitCharacters: rxs, isNewIdentifierLocation: !0
```

#### 8776. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106310` → after: `L106310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106310) · [Before (L106310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106310)

```diff
-                       defaultCommitCharacters: fXs, isNewIdentifierLocation: !1
+                       defaultCommitCharacters: rxs, isNewIdentifierLocation: !1
```

#### 8777. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106324` → after: `L106324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106324) · [Before (L106324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106324)

```diff
-                   defaultCommitCharacters: fXs,
+                   defaultCommitCharacters: rxs,
```

#### 8778. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106336` → after: `L106336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106336) · [Before (L106336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106336)

```diff
-                       defaultCommitCharacters: fXs, isNewIdentifierLocation: !1
+                       defaultCommitCharacters: rxs, isNewIdentifierLocation: !1
```

#### 8779. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106344` → after: `L106344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106344) · [Before (L106344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106344)

```diff
-                       defaultCommitCharacters: fXs, isNewIdentifierLocation: !0
+                       defaultCommitCharacters: rxs, isNewIdentifierLocation: !0
```

#### 8780. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106348` → after: `L106348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106348) · [Before (L106348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106348)

```diff
-                       defaultCommitCharacters: fXs, isNewIdentifierLocation: !1
+                       defaultCommitCharacters: rxs, isNewIdentifierLocation: !1
```

#### 8781. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106353` → after: `L106353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106353) · [Before (L106353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106353)

```diff
-                   defaultCommitCharacters: fXs, isNewIdentifierLocation: 229 === ss
+                   defaultCommitCharacters: rxs, isNewIdentifierLocation: 229 === ss
```

#### 8782. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106357` → after: `L106357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106357) · [Before (L106357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106357)

```diff
-                   defaultCommitCharacters: fXs, isNewIdentifierLocation: 240 === ss
+                   defaultCommitCharacters: rxs, isNewIdentifierLocation: 240 === ss
```

#### 8783. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106364` → after: `L106364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106364) · [Before (L106364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106364)

```diff
-                   defaultCommitCharacters: fXs,
+                   defaultCommitCharacters: rxs,
```

#### 8784. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106372` → after: `L106372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106372) · [Before (L106372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106372)

```diff
-                   defaultCommitCharacters: fXs,
+                   defaultCommitCharacters: rxs,
```

#### 8785. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106376` → after: `L106376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106376) · [Before (L106376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106376)

```diff
-             if (eds(Ms)) return {
+             if (JDs(Cs)) return {
```

#### 8786. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106382` → after: `L106382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106382) · [Before (L106382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106382)

```diff
-             defaultCommitCharacters: fXs,
+             defaultCommitCharacters: rxs,
```

#### 8787. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106402-L106403` → after: `L106402-L106403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106402-L106403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106402-L106403) · [Before (L106402-L106403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106402-L106403)

```diff
-             as = Ps && zs.getTypeOfSymbolAtLocation(Ps, qs),
-             Ys = as && as.properties;
+             os = ks && ps.getTypeOfSymbolAtLocation(ks, ts),
+             Es = os && os.properties;
```

#### 8788. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106413` → after: `L106413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106413) · [Before (L106413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106413)

```diff
-               MM[Ms] = MM[Ms] ?? AXs.OptionalMember
+               CC[Cs] = CC[Cs] ?? ixs.OptionalMember
```

#### 8789. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106420` → after: `L106420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106420) · [Before (L106420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106420)

```diff
-             for (const qs of Ms) ss.has(qs.name) && (MM[Me(qs)] = AXs.MemberDeclaredBySpreadAssignment)
+             for (const ts of Cs) ss.has(ts.name) && (CC[sQ(ts)] = ixs.MemberDeclaredBySpreadAssignment)
```

#### 8790. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106424` → after: `L106424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106424) · [Before (L106424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106424)

```diff
-           return ss.getStart(qs) <= as && as <= ss.getEnd()
+           return ss.getStart(ts) <= os && os <= ss.getEnd()
```

#### 8791. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106428` → after: `L106428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106428) · [Before (L106428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106428)

```diff
-       function Lds(ss, Ms) {
+       function gDs(ss, Cs) {
```

#### 8792. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106442-L106445` → after: `L106442-L106445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106442-L106445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106442-L106445) · [Before (L106442-L106445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106442-L106445)

```diff
-       function Tds(ss, Ms, qs, Ps) {
-         const as = Ms.isPackageJsonImport ? Ps.getPackageJsonAutoImportProvider() : qs,
-           Ys = as.getTypeChecker(),
-           bs = Ms.ambientModuleName ? Ys.tryFindAmbientModule(Ms.ambientModuleName) : Ms.fileName ? Ys.getMergedSymbol(tP.checkDefined(as.getSourceFile(Ms.fileName)).symbol) : void 0;
+       function UDs(ss, Cs, ts, ks) {
+         const os = Cs.isPackageJsonImport ? ks.getPackageJsonAutoImportProvider() : ts,
+           Es = os.getTypeChecker(),
+           Ps = Cs.ambientModuleName ? Es.tryFindAmbientModule(Cs.ambientModuleName) : Cs.fileName ? Es.getMergedSymbol(Sk.checkDefined(os.getSourceFile(Cs.fileName)).symbol) : void 0;
```

#### 8793. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106451` → after: `L106451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106451) · [Before (L106451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106451)

```diff
-           origin: Zds(Ms, ss, bs)
+           origin: uDs(Cs, ss, Ps)
```

#### 8794. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106455` → after: `L106455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106455) · [Before (L106455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106455)

```diff
-       function lds(ss, Ms, qs, Ps, as) {
+       function yDs(ss, Cs, ts, ks, os) {
```

#### 8795. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106460` → after: `L106460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106460) · [Before (L106460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106460)

```diff
-           return eXs(ss) || hXs(ss) || wXs(ss)
+           return Ixs(ss) || Yxs(ss) || mxs(ss)
```

#### 8796. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106467` → after: `L106467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106467) · [Before (L106467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106467)

```diff
-         if (xv(Ys, Ms, as ? 1 : 0) || ss.valueDeclaration && tX(ss.valueDeclaration)) return bs;
+         if (yz(Es, Cs, os ? 1 : 0) || ss.valueDeclaration && vx(ss.valueDeclaration)) return Ps;
```

#### 8797. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106474` → after: `L106474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106474) · [Before (L106474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106474)

```diff
-             return wXs(qs) ? {
+             return mxs(ts) ? {
```

#### 8798. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106495-L106496` → after: `L106495-L106496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106495-L106496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106495-L106496) · [Before (L106495-L106496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106495-L106496)

```diff
-       var Ads = [],
-         fds = tq((() => {
+       var WDs = [],
+         iDs = Xt((() => {
```

#### 8799. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106502` → after: `L106502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106502) · [Before (L106502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106502)

```diff
-             sortText: AXs.GlobalsOrKeywords
+             sortText: ixs.GlobalsOrKeywords
```

#### 8800. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106507-L106508` → after: `L106507-L106508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106507-L106508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106507-L106508) · [Before (L106507-L106508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106507-L106508)

```diff
-       function Rds(ss, Ms) {
-         if (!Ms) return yds(ss);
+       function rDs(ss, Cs) {
+         if (!Cs) return ZDs(ss);
```

#### 8801. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106510` → after: `L106510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106510) · [Before (L106510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106510)

```diff
-         return Ads[qs] || (Ads[qs] = yds(ss).filter((ss => ! function(ss) {
+         return WDs[ts] || (WDs[ts] = ZDs(ss).filter((ss => ! function(ss) {
```

#### 8802. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106546-L106547` → after: `L106546-L106547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106546-L106547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106546-L106547) · [Before (L106546-L106547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106546-L106547)

```diff
-       function yds(ss) {
-         return Ads[ss] || (Ads[ss] = fds().filter((Ms => {
+       function ZDs(ss) {
+         return WDs[ss] || (WDs[ss] = iDs().filter((Cs => {
```

#### 8803. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106553` → after: `L106553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106553) · [Before (L106553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106553)

```diff
-               return hds(qs) || 138 === qs || 144 === qs || 156 === qs || 145 === qs || 128 === qs || B4(qs) && 157 !== qs;
+               return IDs(ts) || 138 === ts || 144 === ts || 156 === ts || 145 === ts || 128 === ts || f5(ts) && 157 !== ts;
```

#### 8804. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106555` → after: `L106555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106555) · [Before (L106555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106555)

```diff
-               return hds(qs);
+               return IDs(ts);
```

#### 8805. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106557` → after: `L106557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106557) · [Before (L106557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106557)

```diff
-               return eds(qs);
+               return JDs(ts);
```

#### 8806. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106559` → after: `L106559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106559) · [Before (L106559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106559)

```diff
-               return Cds(qs);
+               return QDs(ts);
```

#### 8807. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106574` → after: `L106574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106574) · [Before (L106574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106574)

```diff
-       function Cds(ss) {
+       function QDs(ss) {
```

#### 8808. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106578` → after: `L106578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106578) · [Before (L106578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106578)

```diff
-       function eds(ss) {
+       function JDs(ss) {
```

#### 8809. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106594-L106595` → after: `L106594-L106595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106594-L106595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106594-L106595) · [Before (L106594-L106595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106594-L106595)

```diff
-       function hds(ss) {
-         return 134 === ss || 135 === ss || 160 === ss || 130 === ss || 152 === ss || 156 === ss || !Zt(ss) && !eds(ss)
+       function IDs(ss) {
+         return 134 === ss || 135 === ss || 160 === ss || 130 === ss || 152 === ss || 156 === ss || !uX(ss) && !JDs(ss)
```

#### 8810. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106598` → after: `L106598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106598) · [Before (L106598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106598)

```diff
-       function Nds(ss) {
+       function YDs(ss) {
```

#### 8811. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106602-L106603` → after: `L106602-L106603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106602-L106603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106602-L106603) · [Before (L106602-L106603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106602-L106603)

```diff
-       function uds(ss, Ms, qs, Ps) {
-         const as = Ms && Ms !== ss,
+       function dDs(ss, Cs, ts, ks) {
+         const os = Cs && Cs !== ss,
```

#### 8812. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106605` → after: `L106605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106605) · [Before (L106605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106605)

```diff
-           bs = !as || 3 & Ms.flags ? Ys : Ps.getUnionType([Ys, Ms]),
+           Ps = !os || 3 & Cs.flags ? Es : ks.getUnionType([Es, Cs]),
```

#### 8813. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106607` → after: `L106607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106607) · [Before (L106607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106607)

```diff
-             return ss.isUnion() ? qs.getAllPossiblePropertiesOfTypes(ps(ss.types, (ss => !(402784252 & ss.flags || qs.isArrayLikeType(ss) || qs.isTypeInvalidDueToUnionDiscriminant(ss, Ms) || qs.typeHasCallOrConstructSignatures(ss) || ss.isClass() && Vds(ss.getApparentProperties() … [truncated]
+             return ss.isUnion() ? ts.getAllPossiblePropertiesOfTypes(Gs(ss.types, (ss => !(402784252 & ss.flags || ts.isArrayLikeType(ss) || ts.isTypeInvalidDueToUnionDiscriminant(ss, Cs) || ts.typeHasCallOrConstructSignatures(ss) || ss.isClass() && eDs(ss.getApparentProperties() … [truncated]
```

#### 8814. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106609` → after: `L106609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106609) · [Before (L106609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106609)

```diff
-         return bs.isClass() && Vds(gs) ? [] : as ? ps(gs, (function(ss) {
+         return Ps.isClass() && eDs(Os) ? [] : os ? Gs(Os, (function(ss) {
```

#### 8815. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106614` → after: `L106614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106614) · [Before (L106614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106614)

```diff
-       function Vds(ss) {
+       function eDs(ss) {
```

#### 8816. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106618` → after: `L106618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106618) · [Before (L106618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106618)

```diff
-       function wds(ss, Ms) {
+       function NDs(ss, Cs) {
```

#### 8817. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106622` → after: `L106622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106622) · [Before (L106622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106622)

```diff
-       function rds(ss, Ms) {
+       function mDs(ss, Cs) {
```

#### 8818. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106625` → after: `L106625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106625) · [Before (L106625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106625)

```diff
-         const qs = rds(ss.parent, Ms);
+         const ts = mDs(ss.parent, Cs);
```

#### 8819. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106636` → after: `L106636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106636) · [Before (L106636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106636)

```diff
-       function jds(ss) {
+       function jDs(ss) {
```

#### 8820. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106640` → after: `L106640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106640) · [Before (L106640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106640)

```diff
-       function mds(ss) {
+       function sqs(ss) {
```

#### 8821. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106647-L106648` → after: `L106647-L106648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106647-L106648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106647-L106648) · [Before (L106647-L106648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106647-L106648)

```diff
-       function sos(ss, Ms) {
-         var qs, Ps, as;
+       function Cqs(ss, Cs) {
+         var ts, ks, os;
```

#### 8822. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106654` → after: `L106654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106654) · [Before (L106654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106654)

```diff
-             return QK(ss) && Ps !== ss ? (Ys = 161, void(bs = !0)) : (Ys = 156 === ss.kind ? void 0 : 156, Yos(qs.moduleReference) ? qs : void 0)
+             return VB(ss) && ks !== ss ? (Es = 161, void(Ps = !0)) : (Es = 156 === ss.kind ? void 0 : 156, Pqs(ts.moduleReference) ? ts : void 0)
```

#### 8823. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106656` → after: `L106656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106656) · [Before (L106656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106656)

```diff
-           if (Pos(qs, ss) && aos(qs.parent)) return qs;
+           if (oqs(ts, ss) && Eqs(ts.parent)) return ts;
```

#### 8824. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106658` → after: `L106658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106658) · [Before (L106658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106658)

```diff
-             if (qs.parent.isTypeOnly || 19 !== ss.kind && 102 !== ss.kind && 28 !== ss.kind || (Ys = 156), aos(qs)) {
+             if (ts.parent.isTypeOnly || 19 !== ss.kind && 102 !== ss.kind && 28 !== ss.kind || (Es = 156), Eqs(ts)) {
```

#### 8825. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106666` → after: `L106666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106666) · [Before (L106666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106666)

```diff
-           if (TK(ss) && NI(qs)) return Ys = 156, Yos(qs.moduleSpecifier) ? qs : void 0;
+           if (WB(ss) && Ic(ts)) return Es = 156, Pqs(ts.moduleSpecifier) ? ts : void 0;
```

#### 8826. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106673-L106675` → after: `L106673-L106675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106673-L106675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106673-L106675) · [Before (L106673-L106675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106673-L106675)

```diff
-           isTopLevelTypeOnly: !!(null == (Ps = null == (qs = vq(gs, NI)) ? void 0 : qs.importClause) ? void 0 : Ps.isTypeOnly) || !!(null == (as = vq(gs, hI)) ? void 0 : as.isTypeOnly),
-           couldBeTypeOnlyImportSpecifier: !!gs && Pos(gs, ss),
-           replacementSpan: Mos(gs)
+           isTopLevelTypeOnly: !!(null == (ks = null == (ts = zt(Os, Ic)) ? void 0 : ts.importClause) ? void 0 : ks.isTypeOnly) || !!(null == (os = zt(Os, Jc)) ? void 0 : os.isTypeOnly),
+           couldBeTypeOnlyImportSpecifier: !!Os && oqs(Os, ss),
+           replacementSpan: tqs(Os)
```

#### 8827. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106679` → after: `L106679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106679) · [Before (L106679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106679)

```diff
-       function Mos(ss) {
+       function tqs(ss) {
```

#### 8828. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106686` → after: `L106686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106686) · [Before (L106686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106686)

```diff
-         const as = 273 === qs.kind || 352 === qs.kind ? qos(null == (Ms = qs.importClause) ? void 0 : Ms.namedBindings) ?? qs.moduleSpecifier : qs.moduleReference,
+         const os = 273 === ts.kind || 352 === ts.kind ? kqs(null == (Cs = ts.importClause) ? void 0 : Cs.namedBindings) ?? ts.moduleSpecifier : ts.moduleReference,
```

#### 8829. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106689` → after: `L106689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106689) · [Before (L106689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106689)

```diff
-             end: as.pos
+             end: os.pos
```

#### 8830. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106694` → after: `L106694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106694) · [Before (L106694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106694)

```diff
-       function qos(ss) {
+       function kqs(ss) {
```

#### 8831. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106702` → after: `L106702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106702) · [Before (L106702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106702)

```diff
-       function Pos(ss, Ms) {
+       function oqs(ss, Cs) {
```

#### 8832. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106706-L106707` → after: `L106706-L106707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106706-L106707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106706-L106707) · [Before (L106706-L106707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106706-L106707)

```diff
-       function aos(ss) {
-         if (!Yos(ss.parent.parent.moduleSpecifier) || ss.parent.name) return !1;
+       function Eqs(ss) {
+         if (!Pqs(ss.parent.parent.moduleSpecifier) || ss.parent.name) return !1;
```

#### 8833. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106709` → after: `L106709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106709) · [Before (L106709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106709)

```diff
-           const Ms = qos(ss);
+           const Cs = kqs(ss);
```

#### 8834. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106715` → after: `L106715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106715) · [Before (L106715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106715)

```diff
-       function Yos(ss) {
+       function Pqs(ss) {
```

#### 8835. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106720` → after: `L106720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106720) · [Before (L106720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106720)

```diff
-       function bos(ss) {
+       function Oqs(ss) {
```

#### 8836. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106724` → after: `L106724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106724) · [Before (L106724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106724)

```diff
-       function gos(ss, Ms) {
+       function zqs(ss, Cs) {
```

#### 8837. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106729` → after: `L106729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106729) · [Before (L106729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106729)

```diff
-           return !!(788968 & ss.flags) || Ms.isUnknownSymbol(ss) || !!(1536 & ss.flags) && UQ(qs, ss) && Ms.getExportsOfModule(ss).some((ss => gos(ss, Ms, qs)))
+           return !!(788968 & ss.flags) || Cs.isUnknownSymbol(ss) || !!(1536 & ss.flags) && vn(ts, ss) && Cs.getExportsOfModule(ss).some((ss => zqs(ss, Cs, ts)))
```

#### 8838. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106733` → after: `L106733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106733) · [Before (L106733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106733)

```diff
-       function vos(ss, Ms) {
+       function hqs(ss, Cs) {
```

#### 8839. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106738` → after: `L106738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106738) · [Before (L106738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106738)

```diff
-       function Fos(ss, Ms) {
+       function pqs(ss, Cs) {
```

#### 8840. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106741` → after: `L106741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106741) · [Before (L106741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106741)

```diff
-           as = 0;
+           os = 0;
```

#### 8841. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106745-L106746` → after: `L106745-L106746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106745-L106746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106745-L106746) · [Before (L106745-L106746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106745-L106746)

```diff
-             gs = Ms.charCodeAt(as);
-           if ((Ys === gs || Ys === zos(gs)) && (Ps || (Ps = void 0 === qs || 97 <= qs && qs <= 122 && 65 <= Ys && Ys <= 90 || 95 === qs && 95 !== Ys), Ps && as++, as === Ms.length)) return !0;
+             Os = Cs.charCodeAt(os);
+           if ((Es === Os || Es === xqs(Os)) && (ks || (ks = void 0 === ts || 97 <= ts && ts <= 122 && 65 <= Es && Es <= 90 || 95 === ts && 95 !== Es), ks && os++, os === Cs.length)) return !0;
```

#### 8842. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106752` → after: `L106752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106752) · [Before (L106752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106752)

```diff
-       function zos(ss) {
+       function xqs(ss) {
```

#### 8843. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106756` → after: `L106756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106756) · [Before (L106756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106756)

```diff
-       function Xos(ss) {
+       function Dqs(ss) {
```

#### 8844. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106759-L106762` → after: `L106759-L106762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106759-L106762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106759-L106762) · [Before (L106759-L106762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106759-L106762)

```diff
-       var dos = {};
-       as(dos, {
-         getStringLiteralCompletionDetails: () => Jos,
-         getStringLiteralCompletions: () => Oos
+       var qqs = {};
+       os(qqs, {
+         getStringLiteralCompletionDetails: () => Mqs,
+         getStringLiteralCompletions: () => Tqs
```

#### 8845. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106764` → after: `L106764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106764) · [Before (L106764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106764)

```diff
-       var oos = {
+       var fqs = {
```

#### 8846. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106770` → after: `L106770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106770) · [Before (L106770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106770)

```diff
-       function Bos() {
+       function Hqs() {
```

#### 8847. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106775` → after: `L106775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106775) · [Before (L106775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106775)

```diff
-             (!qs || oos[qs.kind] < oos[Ms.kind]) && ss.set(Ms.name, Ms)
+             (!ts || fqs[ts.kind] < fqs[Cs.kind]) && ss.set(Cs.name, Cs)
```

#### 8848. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106782` → after: `L106782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106782) · [Before (L106782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106782)

```diff
-       function Oos(ss, Ms, qs, Ps, as, Ys, bs, gs, vs) {
+       function Tqs(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
```

#### 8849. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106784` → after: `L106784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106784) · [Before (L106784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106784)

```diff
-           const qs = function(ss, Ms, qs, Ps, as) {
+           const ts = function(ss, Cs, ts, ks, os) {
```

#### 8850. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106791` → after: `L106791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106791) · [Before (L106791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106791)

```diff
-               zs = Cos.exec(Fs);
+               ps = iqs.exec(hs);
```

#### 8851. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106793-L106796` → after: `L106793-L106796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106793-L106796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106793-L106796) · [Before (L106793-L106796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106793-L106796)

```diff
-             const [, Xs, ds, os] = zs, Bs = eb(ss.path), Os = "path" === ds ? Ios(os, Bs, Kos(Ys, 0, ss), qs, Ps, as, !0, ss.path) : "types" === ds ? yos(qs, Ps, as, Bs, los(os), Kos(Ys, 1, ss)) : tP.fail();
-             return Sos(os, vs.pos + Xs.length, fM(Os.values()))
-           }(ss, Ms, Ys, as, E4(Ys, as));
-           return qs && Dos(qs)
+             const [, xs, Ds, qs] = ps, fs = dP(ss.path), Hs = "path" === Ds ? Bqs(qs, fs, aqs(Es, 0, ss), ts, ks, os, !0, ss.path) : "types" === Ds ? Wqs(ts, ks, os, fs, Lqs(qs), aqs(Es, 1, ss)) : Sk.fail();
+             return Vqs(qs, zs.pos + xs.length, WC(Hs.values()))
+           }(ss, Cs, Es, os, l5(Es, os));
+           return ts && wqs(ts)
```

#### 8852. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106800` → after: `L106800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106800) · [Before (L106800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106800)

```diff
-           return function(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs) {
+           return function(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs) {
```

#### 8853. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106805` → after: `L106805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106805) · [Before (L106805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106805)

```diff
-                 return Dos(ss.paths);
+                 return wqs(ss.paths);
```

#### 8854. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106808` → after: `L106808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106808) · [Before (L106808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106808)

```diff
-                 return Eds(ss.symbols, Xs, Ms, Ms, qs, vs, qs, Ps, as, 99, Ys, 4, gs, bs, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, Fs), {
+                 return VDs(ss.symbols, xs, Cs, Cs, ts, zs, ts, ks, os, 99, Es, 4, Os, Ps, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, hs), {
```

#### 8855. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106814` → after: `L106814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106814) · [Before (L106814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106814)

```diff
-                   defaultCommitCharacters: jXs(ss.hasIndexSignature)
+                   defaultCommitCharacters: sDs(ss.hasIndexSignature)
```

#### 8856. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106823` → after: `L106823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106823) · [Before (L106823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106823)

```diff
-                     sortText: AXs.LocationPriority,
+                     sortText: ixs.LocationPriority,
```

#### 8857. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106833` → after: `L106833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106833) · [Before (L106833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106833)

```diff
-                   defaultCommitCharacters: jXs(ss.isNewIdentifier)
+                   defaultCommitCharacters: sDs(ss.isNewIdentifier)
```

#### 8858. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106839` → after: `L106839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106839) · [Before (L106839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106839)

```diff
-           }(Gos(ss, qs, Ms, Ys, as, gs), qs, ss, as, Ys, bs, Ps, gs, Ms, vs)
+           }(Aqs(ss, ts, Cs, Es, os, Os), ts, ss, os, Es, Ps, ks, Os, Cs, zs)
```

#### 8859. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106843` → after: `L106843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106843) · [Before (L106843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106843)

```diff
-       function Jos(ss, Ms, qs, Ps, as, Ys, bs, gs) {
+       function Mqs(ss, Cs, ts, ks, os, Es, Ps, Os) {
```

#### 8860. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106845-L106846` → after: `L106845-L106846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106845-L106846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106845-L106846) · [Before (L106845-L106846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106845-L106846)

```diff
-         const vs = Gos(Ms, Ps, qs, as, Ys, gs);
-         return vs && function(ss, Ms, qs, Ps, as, Ys) {
+         const zs = Aqs(Cs, ks, ts, os, Es, Os);
+         return zs && function(ss, Cs, ts, ks, os, Es) {
```

#### 8861. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106850` → after: `L106850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106850) · [Before (L106850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106850)

```diff
-               return Ms && Kds(ss, tos(Ms.extension), Ms.kind, [X9(ss)])
+               return Cs && bDs(ss, Xqs(Cs.extension), Cs.kind, [x2(ss)])
```

#### 8862. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106854` → after: `L106854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106854) · [Before (L106854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106854)

```diff
-               return bs && Hds(bs, bs.name, as, Ps, Ms, Ys)
+               return Ps && BDs(Ps, Ps.name, os, ks, Cs, Es)
```

#### 8863. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106857` → after: `L106857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106857) · [Before (L106857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106857)

```diff
-               return Zs(qs.types, (Ms => Ms.value === ss)) ? Kds(ss, "", "string", [X9(ss)]) : void 0;
+               return As(ts.types, (Cs => Cs.value === ss)) ? bDs(ss, "", "string", [x2(ss)]) : void 0;
```

#### 8864. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106861` → after: `L106861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106861) · [Before (L106861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106861)

```diff
-         }(ss, Ps, vs, Ms, as.getTypeChecker(), bs)
+         }(ss, ks, zs, Cs, os.getTypeChecker(), Ps)
```

#### 8865. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106864` → after: `L106864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106864) · [Before (L106864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106864)

```diff
-       function Dos(ss) {
+       function wqs(ss) {
```

#### 8866. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106875` → after: `L106875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106875) · [Before (L106875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106875)

```diff
-               extension: as
+               extension: os
```

#### 8867. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106880-L106881` → after: `L106880-L106881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106880-L106881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106880-L106881) · [Before (L106880-L106881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106880-L106881)

```diff
-               kindModifiers: tos(as),
-               sortText: AXs.LocationPriority,
+               kindModifiers: Xqs(os),
+               sortText: ixs.LocationPriority,
```

#### 8868. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106885` → after: `L106885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106885) · [Before (L106885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106885)

```diff
-           defaultCommitCharacters: jXs(Ms)
+           defaultCommitCharacters: sDs(Cs)
```

#### 8869. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106889` → after: `L106889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106889) · [Before (L106889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106889)

```diff
-       function tos(ss) {
+       function Xqs(ss) {
```

#### 8870. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106924` → after: `L106924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106924) · [Before (L106924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106924)

```diff
-       function Gos(ss, Ms, qs, Ps, as, Ys) {
+       function Aqs(ss, Cs, ts, ks, os, Es) {
```

#### 8871. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106926` → after: `L106926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106926) · [Before (L106926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106926)

```diff
-           gs = Zos(Ms.parent);
+           Os = Sqs(Cs.parent);
```

#### 8872. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106929` → after: `L106929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106929) · [Before (L106929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106929)

```diff
-             const vs = Zos(gs.parent);
+             const zs = Sqs(Os.parent);
```

#### 8873. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106932` → after: `L106932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106932) · [Before (L106932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106932)

```diff
-               paths: Hos(ss, Ms, Ps, as, Ys)
+               paths: Gqs(ss, Cs, ks, os, Es)
```

#### 8874. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106940` → after: `L106940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106940) · [Before (L106940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106940)

```diff
-                     types: Qos(bs.getTypeArgumentConstraint(ss)),
+                     types: nqs(Ps.getTypeArgumentConstraint(ss)),
```

#### 8875. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106946` → after: `L106946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106946) · [Before (L106946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106946)

```diff
-                     indexType: as, objectType: Ys
+                     indexType: os, objectType: Es
```

#### 8876. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106948-L106949` → after: `L106948-L106949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106948-L106949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106948-L106949) · [Before (L106948-L106949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106948-L106949)

```diff
-                   if (!r8(as, qs)) return;
-                   return Uos(bs.getTypeFromTypeNode(Ys));
+                   if (!e_(os, ts)) return;
+                   return uqs(Ps.getTypeFromTypeNode(Es));
```

#### 8877. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106951` → after: `L106951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106951) · [Before (L106951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106951)

```diff
-                   const qs = ss(Zos(Ms.parent));
+                   const ts = ss(Sqs(Cs.parent));
```

#### 8878. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106953` → after: `L106953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106953) · [Before (L106953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106953)

```diff
-                   const as = (Ps = gs, Rs(Ms.types, (ss => ss !== Ps && Wn(ss) && bK(ss.literal) ? ss.literal.text : void 0)));
+                   const os = (ks = Os, Ws(Cs.types, (ss => ss !== ks && lb(ss) && hB(ss.literal) ? ss.literal.text : void 0)));
```

#### 8879. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106956` → after: `L106956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106956) · [Before (L106956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106956)

```diff
-                     symbols: qs.symbols.filter((ss => !Es(as, ss.name))),
+                     symbols: ts.symbols.filter((ss => !vs(os, ss.name))),
```

#### 8880. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106960` → after: `L106960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106960) · [Before (L106960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106960)

```diff
-                     types: qs.types.filter((ss => !Es(as, ss.value))),
+                     types: ts.types.filter((ss => !vs(os, ss.value))),
```

#### 8881. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106977` → after: `L106977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106977) · [Before (L106977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106977)

```diff
-                 symbols: uds(qs, Ps, Ms, ss),
+                 symbols: dDs(ts, ks, Cs, ss),
```

#### 8882. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106986` → after: `L106986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106986) · [Before (L106986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106986)

```diff
-             return Ms === jD(qs) ? Uos(bs.getTypeAtLocation(ss)) : void 0
+             return Cs === sX(ts) ? uqs(Ps.getTypeAtLocation(ss)) : void 0
```

#### 8883. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106994` → after: `L106994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106994) · [Before (L106994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106994)

```diff
-               const Ps = SJs.getArgumentInfoForCompletions(292 === gs.kind ? gs.parent : Ms, qs, ss, bs);
+               const ks = lTs.getArgumentInfoForCompletions(292 === Os.kind ? Os.parent : Cs, ts, ss, Ps);
```

#### 8884. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L106996` → after: `L106996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR106996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L106996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L106996) · [Before (L106996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L106996)

```diff
-                 let as = !1;
+                 let os = !1;
```

#### 8885. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107006` → after: `L107006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107006) · [Before (L107006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107006)

```diff
-                     return as = as || !!(4 & gs.flags), Qos(gs, Ys)
+                     return os = os || !!(4 & Os.flags), nqs(Os, Es)
```

#### 8886. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107011` → after: `L107011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107011) · [Before (L107011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107011)

```diff
-                   isNewIdentifier: as
+                   isNewIdentifier: os
```

#### 8887. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107020` → after: `L107020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107020) · [Before (L107020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107020)

```diff
-               kind: 0, paths: Hos(ss, Ms, Ps, as, Ys)
+               kind: 0, paths: Gqs(ss, Cs, ks, os, Es)
```

#### 8888. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107060` → after: `L107060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107060) · [Before (L107060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107060)

```diff
-           const ss = Qos(R9(Ms, bs, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 4));
+           const ss = nqs(r2(Cs, Ps, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 4));
```

#### 8889. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107069` → after: `L107069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107069) · [Before (L107069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107069)

```diff
-       function Zos(ss) {
+       function Sqs(ss) {
```

#### 8890. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107080` → after: `L107080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107080) · [Before (L107080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107080)

```diff
-       function Uos(ss) {
+       function uqs(ss) {
```

#### 8891. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107088` → after: `L107088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107088) · [Before (L107088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107088)

```diff
-       function Qos(ss) {
+       function nqs(ss) {
```

#### 8892. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107090` → after: `L107090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107090) · [Before (L107090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107090)

```diff
-         return ss ? (ss = G4(ss)).isUnion() ? Ls(ss.types, (ss => Qos(ss, Ms))) : !ss.isStringLiteral() || 1024 & ss.flags || !UQ(Ms, ss.value) ? Fs : [ss] : Fs
+         return ss ? (ss = A5(ss)).isUnion() ? Rs(ss.types, (ss => nqs(ss, Cs))) : !ss.isStringLiteral() || 1024 & ss.flags || !vn(Cs, ss.value) ? hs : [ss] : hs
```

#### 8893. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107093` → after: `L107093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107093) · [Before (L107093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107093)

```diff
-       function Wos(ss, Ms, qs) {
+       function vqs(ss, Cs, ts) {
```

#### 8894. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107101-L107102` → after: `L107101-L107102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107101-L107102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107101-L107102) · [Before (L107101-L107102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107101-L107102)

```diff
-       function Eos(ss) {
-         return Wos(ss, "directory", void 0)
+       function lqs(ss) {
+         return vqs(ss, "directory", void 0)
```

#### 8895. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107105` → after: `L107105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107105) · [Before (L107105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107105)

```diff
-       function Sos(ss, Ms, qs) {
+       function Vqs(ss, Cs, ts) {
```

#### 8896. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107109-L107110` → after: `L107109-L107110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107109-L107110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107109-L107110) · [Before (L107109-L107110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107109-L107110)

```diff
-               as = ss.length - Ps;
-             return 0 === as || xv(ss.substr(Ps, as), 99) ? void 0 : dF(Ms + Ps, as)
+               os = ss.length - ks;
+             return 0 === os || yz(ss.substr(ks, os), 99) ? void 0 : Th(Cs + ks, os)
```

#### 8897. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107112` → after: `L107112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107112) · [Before (L107112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107112)

```diff
-           as = 0 === ss.length ? void 0 : dF(Ms, ss.length);
+           os = 0 === ss.length ? void 0 : Th(Cs, ss.length);
```

#### 8898. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107123` → after: `L107123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107123) · [Before (L107123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107123)

```diff
-             span: as
+             span: os
```

#### 8899. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107133-L107134` → after: `L107133-L107134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107133-L107134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107133-L107134) · [Before (L107133-L107134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107133-L107134)

```diff
-       function Hos(ss, Ms, qs, Ps, as) {
-         return Sos(Ms.text, Ms.getStart(ss) + 1, function(ss, Ms, qs, Ps, as) {
+       function Gqs(ss, Cs, ts, ks, os) {
+         return Vqs(Cs.text, Cs.getStart(ss) + 1, function(ss, Cs, ts, ks, os) {
```

#### 8900. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107142` → after: `L107142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107142) · [Before (L107142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107142)

```diff
-             os = Kos(zs, 1, ss, Xs, as, bs);
+             qs = aqs(ps, 1, ss, xs, os, Ps);
```

#### 8901. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107150` → after: `L107150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107150) · [Before (L107150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107150)

```diff
-           }(Ys) || !zs.baseUrl && !zs.paths && (nb(Ys) || Kb(Ys)) ? function(ss, Ms, qs, Ps, as, Ys, bs) {
+           }(Es) || !ps.baseUrl && !ps.paths && (LP(Es) || RP(Es)) ? function(ss, Cs, ts, ks, os, Es, Ps) {
```

#### 8902. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107152-L107153` → after: `L107152-L107153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107152-L107153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107152-L107153) · [Before (L107152-L107153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107152-L107153)

```diff
-             return gs.rootDirs ? function(ss, Ms, qs, Ps, as, Ys, bs, gs) {
-               const vs = as.getCompilerOptions(),
+             return Os.rootDirs ? function(ss, Cs, ts, ks, os, Es, Ps, Os) {
+               const zs = os.getCompilerOptions(),
```

#### 8903. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107158-L107159` → after: `L107158-L107159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107158-L107159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107158-L107159) · [Before (L107158-L107159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107158-L107159)

```diff
-                   const as = Bs(ss, (ss => ig(ss, qs, Ms, Ps) ? qs.substr(ss.length) : void 0));
-                   return qM([...ss.map((ss => mb(ss, as))), qs].map((ss => gg(ss))), Wq, Iq)
+                   const os = fs(ss, (ss => SO(ss, ts, Cs, ks) ? ts.substr(ss.length) : void 0));
+                   return tC([...ss.map((ss => kO(ss, os))), ts].map((ss => xO(ss))), vt, Kt)
```

#### 8904. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107161-L107163` → after: `L107161-L107163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107161-L107163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107161-L107163) · [Before (L107161-L107163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107161-L107163)

```diff
-               return qM(Ls(Xs, (ss => fM(Ios(Ms, ss, Ps, as, Ys, bs, !0, gs).values()))), ((ss, Ms) => ss.name === Ms.name && ss.kind === Ms.kind && ss.extension === Ms.extension))
-             }(gs.rootDirs, ss, Ms, bs, qs, Ps, as, Ys) : fM(Ios(ss, Ms, bs, qs, Ps, as, !0, Ys).values())
-           }(Ys, vs, qs, Ps, ds, gs, os) : function(ss, Ms, qs, Ps, as, Ys, bs) {
+               return tC(Rs(xs, (ss => WC(Bqs(Cs, ss, ks, os, Es, Ps, !0, Os).values()))), ((ss, Cs) => ss.name === Cs.name && ss.kind === Cs.kind && ss.extension === Cs.extension))
+             }(Os.rootDirs, ss, Cs, Ps, ts, ks, os, Es) : WC(Bqs(ss, Cs, Ps, ts, ks, os, !0, Es).values())
+           }(Es, zs, ts, ks, Ds, Os, qs) : function(ss, Cs, ts, ks, os, Es, Ps) {
```

#### 8905. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107170` → after: `L107170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107170) · [Before (L107170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107170)

```diff
-               ds = Bos(),
+               Ds = Hqs(),
```

#### 8906. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107173-L107174` → after: `L107173-L107174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107173-L107174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107173-L107174) · [Before (L107173-L107174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107173-L107174)

```diff
-               const Ms = Pg(mb(as.getCurrentDirectory(), zs));
-               Ios(ss, Ms, bs, Ps, as, Ys, !1, void 0, ds)
+               const Cs = OO(kO(os.getCurrentDirectory(), ps));
+               Bqs(ss, Cs, Ps, ks, os, Es, !1, void 0, Ds)
```

#### 8907. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107177-L107178` → after: `L107177-L107178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107177-L107178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107177-L107178) · [Before (L107177-L107178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107177-L107178)

```diff
-               const Ms = eG(vs, as);
-               xos(ds, ss, Ms, bs, Ps, as, Ys, Xs)
+               const Cs = JA(zs, os);
+               cqs(Ds, ss, Cs, Ps, ks, os, Es, xs)
```

#### 8908. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107180` → after: `L107180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107180) · [Before (L107180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107180)

```diff
-             const Bs = los(ss);
+             const fs = Lqs(ss);
```

#### 8909. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107188-L107189` → after: `L107188-L107189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107188-L107189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107188-L107189) · [Before (L107188-L107189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107188-L107189)

```diff
-               }(ss, Bs, gs)) ds.add(Wos(Fs, "external module name", void 0));
-             if (yos(Ps, as, Ys, Ms, Bs, bs, ds), S4(os)) {
+               }(ss, fs, Os)) Ds.add(vqs(hs, "external module name", void 0));
+             if (Wqs(ks, os, Es, Cs, fs, Ps, Ds), G5(qs)) {
```

#### 8910. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107197` → after: `L107197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107197) · [Before (L107197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107197)

```diff
-                       for (const ss of eos) {
+                       for (const ss of rqs) {
```

#### 8911. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107204-L107205` → after: `L107204-L107205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107204-L107205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107204-L107205) · [Before (L107204-L107205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107204-L107205)

```diff
-                   }(as, Ms)) {
-                   const Ms = Wos(ss, "external module name", void 0);
+                   }(os, Cs)) {
+                   const Cs = vqs(ss, "external module name", void 0);
```

#### 8912. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107215-L107216` → after: `L107215-L107216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107215-L107216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107215-L107216) · [Before (L107215-L107216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107215-L107216)

```diff
-                     if (Fs = Y_(as, qs)) {
-                       Os(cU(qs, as).imports, ss, Ms, !1, !0)
+                     if (hs = P9(os, ts)) {
+                       Hs(Gu(ts, os).imports, ss, Cs, !1, !0)
```

#### 8913. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107222` → after: `L107222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107222) · [Before (L107222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107222)

```diff
-                   b_(as, qs) && Ios(ss, qs, bs, Ps, as, Ys, !1, void 0, ds), zs(Ms)
+                   O9(os, ts) && Bqs(ss, ts, Ps, ks, os, Es, !1, void 0, Ds), ps(Cs)
```

#### 8914. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107239` → after: `L107239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107239) · [Before (L107239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107239)

```diff
-                     if (!Y_(as, vs)) return Ms(qs);
+                     if (!P9(os, zs)) return Cs(ts);
```

#### 8915. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107241` → after: `L107241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107241) · [Before (L107241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107241)

```diff
-                       const Ms = cU(vs, as),
+                       const Cs = Gu(zs, os),
```

#### 8916. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107247` → after: `L107247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107247) · [Before (L107247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107247)

```diff
-                 Zy(as, Ms, Xs)
+                 Ar(os, Cs, xs)
```

#### 8917. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107256-L107257` → after: `L107256-L107257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107256-L107257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107256-L107257) · [Before (L107256-L107257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107256-L107257)

```diff
-               Los(ds, Fs, zs, Ms, gs, bs, Ps, as, Ys, Xs, (Ms => {
-                 const qs = Tos(ss[Ms], os);
+               Kqs(Ds, hs, ps, Cs, Os, Ps, ks, os, Es, xs, (Cs => {
+                 const ts = Rqs(ss[Cs], qs);
```

#### 8918. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107262` → after: `L107262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107262) · [Before (L107262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107262)

```diff
-         }(ss, Ms, qs, Ps, as))
+         }(ss, Cs, ts, ks, os))
```

#### 8919. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107265` → after: `L107265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107265) · [Before (L107265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107265)

```diff
-       function Kos(ss, Ms, qs, Ps, as, Ys) {
+       function aqs(ss, Cs, ts, ks, os, Es) {
```

#### 8920. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107267` → after: `L107267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107267) · [Before (L107267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107267)

```diff
-           extensionsToSearch: xs(nos(ss, Ps)),
+           extensionsToSearch: Ks(Fqs(ss, ks)),
```

#### 8921. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107270` → after: `L107270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107270) · [Before (L107270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107270)

```diff
-           endingPreference: null == as ? void 0 : as.importModuleSpecifierEnding,
+           endingPreference: null == os ? void 0 : os.importModuleSpecifierEnding,
```

#### 8922. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107275` → after: `L107275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107275) · [Before (L107275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107275)

```diff
-       function nos(ss, Ms) {
+       function Fqs(ss, Cs) {
```

#### 8923. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107284-L107285` → after: `L107284-L107285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107284-L107285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107284-L107285) · [Before (L107284-L107285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107284-L107285)

```diff
-       function Ios(ss, Ms, qs, Ps, as, Ys, bs, gs) {
-         let vs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Bos();
+       function Bqs(ss, Cs, ts, ks, os, Es, Ps, Os) {
+         let zs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : Hqs();
```

#### 8924. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107289` → after: `L107289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107289) · [Before (L107289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107289)

```diff
-           Xs = fb(zs) ? zs : eb(zs);
+           xs = QP(ps) ? ps : dP(ps);
```

#### 8925. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107291` → after: `L107291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107291) · [Before (L107291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107291)

```diff
-           const ss = z_(Xs, as);
+           const ss = x9(xs, os);
```

#### 8926. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107293` → after: `L107293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107293) · [Before (L107293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107293)

```diff
-             const Ms = cU(ss, as).typesVersions;
+             const Cs = Gu(ss, os).typesVersions;
```

#### 8927. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107298` → after: `L107298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107298) · [Before (L107298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107298)

```diff
-                 if (xos(vs, zs.slice(vg(Ms).length), Ms, qs, Ps, as, Ys, bs)) return vs
+                 if (cqs(zs, ps.slice(DO(Cs).length), Cs, ts, ks, os, Es, Ps)) return zs
```

#### 8928. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107303-L107305` → after: `L107303-L107305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107303-L107305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107303-L107305) · [Before (L107303-L107305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107303-L107305)

```diff
-         const ds = !(as.useCaseSensitiveFileNames && as.useCaseSensitiveFileNames());
-         if (!b_(as, Xs)) return vs;
-         const os = a_(as, Xs, qs.extensionsToSearch, void 0, ["./*"]);
+         const Ds = !(os.useCaseSensitiveFileNames && os.useCaseSensitiveFileNames());
+         if (!O9(os, xs)) return zs;
+         const qs = E9(os, xs, ts.extensionsToSearch, void 0, ["./*"]);
```

#### 8929. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107311-L107313` → after: `L107311-L107313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107311-L107313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107311-L107313) · [Before (L107311-L107313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107311-L107313)

```diff
-               extension: as
-             } = kos(hb(Os), Ps, qs, !1);
-             vs.add(Wos(ss, "script", as))
+               extension: os
+             } = bqs(eP(Hs), ks, ts, !1);
+             zs.add(vqs(ss, "script", os))
```

#### 8930. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107315` → after: `L107315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107315) · [Before (L107315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107315)

```diff
-         const Bs = P_(as, Xs);
+         const fs = o9(os, xs);
```

#### 8931. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107319` → after: `L107319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107319) · [Before (L107319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107319)

```diff
-             "@types" !== ss && vs.add(Eos(ss))
+             "@types" !== ss && zs.add(lqs(ss))
```

#### 8932. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107324-L107328` → after: `L107324-L107328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107324-L107328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107324-L107328) · [Before (L107324-L107328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107324-L107328)

```diff
-       function kos(ss, Ms, qs, Ps) {
-         const as = MC.tryGetRealFileNameForNonJsDeclarationFileName(ss);
-         if (as) return {
-           name: as,
-           extension: Fc(as)
+       function bqs(ss, Cs, ts, ks) {
+         const os = sZ.tryGetRealFileNameForNonJsDeclarationFileName(ss);
+         if (os) return {
+           name: os,
+           extension: qV(os)
```

#### 8933. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107365-L107366` → after: `L107365-L107366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107365-L107366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107365-L107366) · [Before (L107365-L107366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107365-L107366)

```diff
-       function xos(ss, Ms, qs, Ps, as, Ys, bs, gs) {
-         return Los(ss, !1, !1, Ms, qs, Ps, as, Ys, bs, LM(gs), (ss => gs[ss]), ((ss, Ms) => {
+       function cqs(ss, Cs, ts, ks, os, Es, Ps, Os) {
+         return Kqs(ss, !1, !1, Cs, ts, ks, os, Es, Ps, LC(Os), (ss => Os[ss]), ((ss, Cs) => {
```

#### 8934. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107369-L107370` → after: `L107369-L107370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107369-L107370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107369-L107370) · [Before (L107369-L107370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107369-L107370)

```diff
-             as = "object" === typeof qs ? qs.prefix.length : ss.length;
-           return cq("object" === typeof Ps ? Ps.prefix.length : Ms.length, as)
+             os = "object" === typeof ts ? ts.prefix.length : ss.length;
+           return Vt("object" === typeof ks ? ks.prefix.length : Cs.length, os)
```

#### 8935. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107374` → after: `L107374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107374) · [Before (L107374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107374)

```diff
-       function Los(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs, Xs) {
+       function Kqs(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs, ps, xs) {
```

#### 8936. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107386` → after: `L107386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107386) · [Before (L107386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107386)

```diff
-               results: Aos(ss, Fs, Ps, as, Ys, Ms, qs, bs, gs, vs).map((ss => {
+               results: gqs(ss, hs, ks, os, Es, Cs, ts, Ps, Os, zs).map((ss => {
```

#### 8937. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107392` → after: `L107392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107392) · [Before (L107392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107392)

```diff
-                 return Wos(Ms, qs, Ps)
+                 return vqs(Cs, ts, ks)
```

#### 8938. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107400` → after: `L107400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107400) · [Before (L107400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107400)

```diff
-       function Tos(ss, Ms) {
+       function Rqs(ss, Cs) {
```

#### 8939. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107405` → after: `L107405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107405) · [Before (L107405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107405)

```diff
-               return Tos(ss[qs], Ms)
+               return Rqs(ss[ts], Cs)
```

#### 8940. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107409-L107410` → after: `L107409-L107410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107409-L107410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107409-L107410) · [Before (L107409-L107410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107409-L107410)

```diff
-       function los(ss) {
-         return hos(ss) ? fb(ss) ? ss : eb(ss) : void 0
+       function Lqs(ss) {
+         return Zqs(ss) ? QP(ss) ? ss : dP(ss) : void 0
```

#### 8941. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107413` → after: `L107413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107413) · [Before (L107413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107413)

```diff
-       function Aos(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, zs) {
+       function gqs(ss, Cs, ts, ks, os, Es, Ps, Os, zs, ps) {
```

#### 8942. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107421` → after: `L107421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107421) · [Before (L107421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107421)

```diff
-             return null == (Ms = fos("", Ps, ss, as, Ys, bs, gs, vs, zs)) ? void 0 : Ms.map((ss => {
+             return null == (Cs = Uqs("", ks, ss, os, Es, Ps, Os, zs, ps)) ? void 0 : Cs.map((ss => {
```

#### 8943. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107433` → after: `L107433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107433) · [Before (L107433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107433)

```diff
-         return Ls(Ms, (ss => fos(ds, Ps, ss, as, Ys, bs, gs, vs, zs)));
+         return Rs(Cs, (ss => Uqs(Ds, ks, ss, os, Es, Ps, Os, zs, ps)));
```

#### 8944. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107444` → after: `L107444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107444) · [Before (L107444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107444)

```diff
-       function fos(ss, Ms, qs, Ps, as, Ys, bs, gs, vs) {
+       function Uqs(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
```

#### 8945. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107449` → after: `L107449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107449) · [Before (L107449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107449)

```diff
-           Xs = fb(Fs.prefix) ? zs : eb(zs),
+           xs = QP(hs.prefix) ? ps : dP(ps),
```

#### 8946. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107451` → after: `L107451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107451) · [Before (L107451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107451)

```diff
-           os = hos(ss),
+           qs = Zqs(ss),
```

#### 8947. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107465-L107466` → after: `L107465-L107466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107465-L107466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107465-L107466) · [Before (L107465-L107466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107465-L107466)

```diff
-           Hs = Es ? ps.map((ss => "**/*" + ss)) : ["./*"],
-           Ks = (as || Ys) && hq(qs, "/*");
+           as = vs ? Gs.map((ss => "**/*" + ss)) : ["./*"],
+           Fs = (os || Es) && It(ts, "/*");
```

#### 8948. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107472-L107474` → after: `L107472-L107474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107472-L107474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107472-L107474) · [Before (L107472-L107474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107472-L107474)

```diff
-           return Rs(a_(gs, ss, Ps.extensionsToSearch, void 0, Hs), (ss => {
-             const qs = (as = ss, Ys = Ms, Bs(ps, (ss => {
-               const Ms = (qs = Pg(as), bs = ss, aP(qs, Ps = Ys) && hq(qs, bs) ? qs.slice(Ps.length, qs.length - bs.length) : void 0);
+           return Ws(E9(Os, ss, ks.extensionsToSearch, void 0, as), (ss => {
+             const ts = (os = ss, Es = Cs, fs(Gs, (ss => {
+               const Cs = (ts = OO(os), Ps = ss, Pk(ts, ks = Es) && It(ts, Ps) ? ts.slice(ks.length, ts.length - Ps.length) : void 0);
```

#### 8949. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107476` → after: `L107476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107476) · [Before (L107476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107476)

```diff
-               return void 0 === Ms ? void 0 : Ros(Ms)
+               return void 0 === Cs ? void 0 : yqs(Cs)
```

#### 8950. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107478` → after: `L107478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107478) · [Before (L107478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107478)

```diff
-             var as, Ys;
+             var os, Es;
```

#### 8951. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107480` → after: `L107480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107480) · [Before (L107480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107480)

```diff
-               if (hos(qs)) return Eos(Vb(Ros(qs))[1]);
+               if (Zqs(ts)) return lqs(jP(yqs(ts))[1]);
```

#### 8952. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107484-L107485` → after: `L107484-L107485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107484-L107485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107484-L107485) · [Before (L107484-L107485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107484-L107485)

```diff
-               } = kos(qs, bs, Ps, Ks);
-               return Wos(ss, "script", Ms)
+               } = bqs(ts, Ps, ks, Fs);
+               return vqs(ss, "script", Cs)
```

#### 8953. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107491` → after: `L107491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107491) · [Before (L107491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107491)

```diff
-           return Rs(P_(gs, ss), (ss => "node_modules" === ss ? void 0 : Eos(ss)))
+           return Ws(o9(Os, ss), (ss => "node_modules" === ss ? void 0 : lqs(ss)))
```

#### 8954. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107495` → after: `L107495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107495) · [Before (L107495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107495)

```diff
-       function Ros(ss) {
+       function yqs(ss) {
```

#### 8955. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107499-L107500` → after: `L107499-L107500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107499-L107500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107499-L107500) · [Before (L107499-L107500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107499-L107500)

```diff
-       function yos(ss, Ms, qs, Ps, as, Ys) {
-         let bs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Bos();
+       function Wqs(ss, Cs, ts, ks, os, Es) {
+         let Ps = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Hqs();
```

#### 8956. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107515` → after: `L107515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107515) · [Before (L107515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107515)

```diff
-                 if (void 0 === as) vs.has(zs) || (bs.add(Wos(zs, "external module name", void 0)), vs.set(zs, !0));
+                 if (void 0 === os) zs.has(ps) || (Ps.add(vqs(ps, "external module name", void 0)), zs.set(ps, !0));
```

#### 8957. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107518-L107519` → after: `L107518-L107519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107518-L107519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107518-L107519) · [Before (L107518-L107519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107518-L107519)

```diff
-                     vs = YE(as, zs, IG(Ms));
-                   void 0 !== vs && Ios(vs, gs, Ys, ss, Ms, qs, !1, void 0, bs)
+                     zs = hl(os, ps, KA(Cs));
+                   void 0 !== zs && Bqs(zs, Os, Es, ss, Cs, ts, !1, void 0, Ps)
```

#### 8958. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107524-L107525` → after: `L107524-L107525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107524-L107525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107524-L107525) · [Before (L107524-L107525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107524-L107525)

```diff
-       var Cos = /^(\/\/\/\s*<reference\s+(path|types)\s*=\s*(?:'|"))([^\x03"]*)$/,
-         eos = ["dependencies", "devDependencies", "peerDependencies", "optionalDependencies"];
+       var iqs = /^(\/\/\/\s*<reference\s+(path|types)\s*=\s*(?:'|"))([^\x03"]*)$/,
+         rqs = ["dependencies", "devDependencies", "peerDependencies", "optionalDependencies"];
```

#### 8959. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107527` → after: `L107527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107527) · [Before (L107527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107527)

```diff
-       function hos(ss) {
+       function Zqs(ss) {
```

#### 8960. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107530` → after: `L107530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107530) · [Before (L107530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107530)

```diff
-       var Nos = {};
+       var Qqs = {};
```

#### 8961. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107532-L107533` → after: `L107532-L107533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107532-L107533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107532-L107533) · [Before (L107532-L107533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107532-L107533)

```diff
-       function uos(ss, Ms, qs, Ps) {
-         const as = function(ss, Ms, qs) {
+       function Jqs(ss, Cs, ts, ks) {
+         const os = function(ss, Cs, ts) {
```

#### 8962. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107535-L107538` → after: `L107535-L107538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107535-L107538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107535-L107538) · [Before (L107535-L107538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107535-L107538)

```diff
-           for (const as of ss) qs && qs.throwIfCancellationRequested(), sBs(as, ((ss, qs) => {
-             const as = Ms.getSymbolAtLocation(qs);
-             if (as) {
-               const Ms = Me(as).toString();
+           for (const os of ss) ts && ts.throwIfCancellationRequested(), mqs(os, ((ss, ts) => {
+             const os = Cs.getSymbolAtLocation(ts);
+             if (os) {
+               const Cs = sQ(os).toString();
```

#### 8963. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107549` → after: `L107549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107549) · [Before (L107549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107549)

```diff
-           } = function(ss, Ms, qs, Ps, as, Ys) {
+           } = function(ss, Cs, ts, ks, os, Es) {
```

#### 8964. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107603` → after: `L107603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107603) · [Before (L107603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107603)

```diff
-                       ss && 275 === ss.kind ? Ds(qs, ss.name, !1, !0) : !Xs && BD(qs) && ts(aBs(qs));
+                       ss && 275 === ss.kind ? Ms(ts, ss.name, !1, !0) : !xs && Hw(ts) && ws(tfs(ts));
```

#### 8965. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107606` → after: `L107606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107606) · [Before (L107606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107606)

```diff
-                       qs.exportClause ? 281 === qs.exportClause.kind ? ts(aBs(qs), !0) : zs.push(qs) : Bs(PBs(qs, as));
+                       ts.exportClause ? 281 === ts.exportClause.kind ? ws(tfs(ts), !0) : ps.push(ts) : fs(Cfs(ts, os));
```

#### 8966. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107617` → after: `L107617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107617) · [Before (L107617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107617)

```diff
-               ts(IF(ss, YBs) || ss.getSourceFile(), !!is(ss, !0))
+               ws(gh(ss, kfs) || ss.getSourceFile(), !!Ts(ss, !0))
```

#### 8967. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107622` → after: `L107622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107622) · [Before (L107622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107622)

```diff
-               return IF(ss, (ss => Ms && YBs(ss) ? "quit" : aT(ss) && Vs(ss.modifiers, EK)))
+               return gh(ss, (ss => Cs && kfs(ss) ? "quit" : kg(ss) && ds(ss.modifiers, aB)))
```

#### 8968. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107628` → after: `L107628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107628) · [Before (L107628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107628)

```diff
-                 const Ps = aBs(ss);
+                 const ks = tfs(ss);
```

#### 8969. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107631` → after: `L107631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107631) · [Before (L107631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107631)

```diff
-                   return !!mos(ss, (ss => {
+                   return !!Nqs(ss, (ss => {
```

#### 8970. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107635` → after: `L107635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107635) · [Before (L107635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107635)

```diff
-                       moduleSpecifier: as
+                       moduleSpecifier: os
```

#### 8971. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107637` → after: `L107637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107637) · [Before (L107637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107637)

```diff
-                     return !as && Ms && bk(Ms) && Ms.elements.some((ss => qs.getExportSpecifierLocalTargetSymbol(ss) === Ps))
+                     return !os && Cs && PK(Cs) && Cs.elements.some((ss => ts.getExportSpecifierLocalTargetSymbol(ss) === ks))
```

#### 8972. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107639` → after: `L107639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107639) · [Before (L107639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107639)

```diff
-                 }(Ps, Ms, as) ? ts(Ps, !0) : ts(Ps)
+                 }(ks, Cs, os) ? ws(ks, !0) : ws(ks)
```

#### 8973. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107648` → after: `L107648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107648) · [Before (L107648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107648)

```diff
-               const qs = as.getMergedSymbol(ss.symbol);
+               const ts = os.getMergedSymbol(ss.symbol);
```

#### 8974. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107653` → after: `L107653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107653) · [Before (L107653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107653)

```diff
-                 for (const as of Ps) En(as) || ts(aBs(as), !0)
+                 for (const os of ks) Vb(os) || ws(tfs(os), !0)
```

#### 8975. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107659` → after: `L107659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107659) · [Before (L107659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107659)

```diff
-           }(ss, Ms, as, bs, qs, Ps);
+           }(ss, Cs, os, Ps, ts, ks);
```

#### 8976. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107662-L107688` → after: `L107662-L107688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107662-L107688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107662-L107688) · [Before (L107662-L107688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107662-L107688)

```diff
-             ...ros(vs, Ys, bs.exportKind, qs, gs)
-           }
-         }
-       }
-       as(Nos, {
-         Core: () => BBs,
-         DefinitionKind: () => gBs,
-         EntryKind: () => vBs,
-         ExportKind: () => Vos,
-         FindReferencesUse: () => OBs,
-         ImportExport: () => wos,
-         createImportTracker: () => uos,
-         findModuleReferences: () => jos,
-         findReferenceOrRenameEntries: () => tBs,
-         findReferencedSymbols: () => JBs,
-         getContextNode: () => dBs,
- ... (11 more removed lines; see GitHub link above)
+             ...dqs(zs, Es, Ps.exportKind, ts, Os)
+           }
+         }
+       }
+       os(Qqs, {
+         Core: () => Dfs,
+         DefinitionKind: () => Efs,
+         EntryKind: () => Pfs,
+         ExportKind: () => Iqs,
+         FindReferencesUse: () => qfs,
+         ImportExport: () => Yqs,
+         createImportTracker: () => Jqs,
+         findModuleReferences: () => eqs,
+         findReferenceOrRenameEntries: () => Mfs,
+         findReferencedSymbols: () => ffs,
+         getContextNode: () => pfs,
+ ... (11 more added lines; see GitHub link above)
```

#### 8977. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107690-L107691` → after: `L107690-L107691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107690-L107691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107690-L107691) · [Before (L107690-L107691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107690-L107691)

```diff
-       var Vos = (ss => (ss[ss.Named = 0] = "Named", ss[ss.Default = 1] = "Default", ss[ss.ExportEquals = 2] = "ExportEquals", ss))(Vos || {}),
-         wos = (ss => (ss[ss.Import = 0] = "Import", ss[ss.Export = 1] = "Export", ss))(wos || {});
+       var Iqs = (ss => (ss[ss.Named = 0] = "Named", ss[ss.Default = 1] = "Default", ss[ss.ExportEquals = 2] = "ExportEquals", ss))(Iqs || {}),
+         Yqs = (ss => (ss[ss.Import = 0] = "Import", ss[ss.Export = 1] = "Export", ss))(Yqs || {});
```

#### 8978. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107693` → after: `L107693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107693) · [Before (L107693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107693)

```diff
-       function ros(ss, Ms, qs, Ps, as) {
+       function dqs(ss, Cs, ts, ks, os) {
```

#### 8979. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107708` → after: `L107708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107708) · [Before (L107708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107708)

```diff
-           if (272 === ss.kind) return void(bBs(ss) && Fs(ss.name));
+           if (272 === ss.kind) return void(ofs(ss) && hs(ss.name));
```

#### 8980. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107736` → after: `L107736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107736) · [Before (L107736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107736)

```diff
-           if (Ys && (1 === qs || 2 === qs) && (!as || Ys.escapedText === L4(Ms))) {
+           if (Es && (1 === ts || 2 === ts) && (!os || Es.escapedText === L5(Cs))) {
```

#### 8981. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L107742` → after: `L107742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR107742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L107742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L107742) · [Before (L107742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L107742)

```diff
-           2 !== qs || as && !Xs(ss.escapedText) || gs(ss, Ps.getSymbolAtLocation(ss))
+           2 !== ts || os && !xs(ss.escapedText) || Os(ss, ks.getSymbolAtLocation(ss))
```
