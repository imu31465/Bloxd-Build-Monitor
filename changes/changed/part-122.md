# Changed — Bundle Modifications Report (Part 122 / 231)

- **Updated at**: `2026-12-07T06:03 JST`
- **Part**: `122 / 231` (**408** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 121](part-121.md) · [Part 123 →](part-123.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/651.js` (03psyh.04fd175c → g2svyd.62c6887b · continued)

- **File**: `bundles/bloxd.io/chunks/js/651.js` (11042 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada)

#### 595. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L16837-L16840` → after: `L16837-L16840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR16837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L16837-L16840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L16837-L16840) · [Before (L16837-L16840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L16837-L16840)

```diff
-         const Fs = ZE(ss, qs, Ps, as, Ys),
-           zs = Fs.includeFilePatterns && Fs.includeFilePatterns.map((ss => UE(ss, as))),
-           Xs = Fs.includeDirectoryPattern && UE(Fs.includeDirectoryPattern, as),
-           ds = Fs.excludePattern && UE(Fs.excludePattern, as),
+         const hs = ll(ss, ts, ks, os, Es),
+           ps = hs.includeFilePatterns && hs.includeFilePatterns.map((ss => Vl(ss, os))),
+           xs = hs.includeDirectoryPattern && Vl(hs.includeDirectoryPattern, os),
+           Ds = hs.excludePattern && Vl(hs.excludePattern, os),
```

#### 596. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L16845` → after: `L16845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR16845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L16845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L16845) · [Before (L16845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L16845)

```diff
-           Os = sP(as);
+           Hs = Ck(os);
```

#### 597. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L16850-L16852` → after: `L16850-L16852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR16850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L16850-L16852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L16850-L16852) · [Before (L16850-L16852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L16850-L16852)

```diff
-           const as = Os(vs(qs));
-           if (Bs.has(as)) return;
-           Bs.set(as, !0);
+           const os = Hs(zs(ts));
+           if (fs.has(os)) return;
+           fs.set(os, !0);
```

#### 598. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L16859-L16860` → after: `L16859-L16860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR16859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L16859-L16860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L16859-L16860) · [Before (L16859-L16860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L16859-L16860)

```diff
-               as = mb(qs, gs);
-             if ((!Ms || Ab(Ps, Ms)) && (!ds || !ds.test(as)))
+               os = kO(ts, Os);
+             if ((!Cs || ZP(ks, Cs)) && (!Ds || !Ds.test(os)))
```

#### 599. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L16862` → after: `L16862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR16862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L16862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L16862) · [Before (L16862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L16862)

```diff
-                 const ss = Qs(zs, (ss => ss.test(as))); - 1 !== ss && os[ss].push(Ps)
+                 const ss = us(ps, (ss => ss.test(os))); - 1 !== ss && qs[ss].push(ks)
```

#### 600. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L16867` → after: `L16867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR16867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L16867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L16867) · [Before (L16867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L16867)

```diff
-               const as = mb(ss, Ms),
+               const os = kO(ss, Cs),
```

#### 601. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L16869` → after: `L16869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR16869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L16869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L16869) · [Before (L16869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L16869)

```diff
-               Xs && !Xs.test(Ys) || ds && ds.test(Ys) || is(as, Ys, Ps)
+               xs && !xs.test(Es) || Ds && Ds.test(Es) || Ts(os, Es, ks)
```

#### 602. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L16877` → after: `L16877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR16877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L16877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L16877) · [Before (L16877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L16877)

```diff
-           const as = [];
+           const os = [];
```

#### 603. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L16879-L16880` → after: `L16879-L16880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR16879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L16879-L16880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L16879-L16880) · [Before (L16879-L16880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L16879-L16880)

```diff
-             const Ms = nb(qs) ? qs : Pg(mb(ss, qs));
-             as.push(EE(Ms))
+             const Cs = LP(ts) ? ts : OO(kO(ss, ts));
+             os.push(Fl(Cs))
```

#### 604. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L16882-L16883` → after: `L16882-L16883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR16882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L16882-L16883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L16882-L16883) · [Before (L16882-L16883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L16882-L16883)

```diff
-           as.sort(kq(!qs));
-           for (const Ms of as) Gs(Ps, (Ps => !ig(Ps, Ms, ss, !qs))) && Ps.push(Ms)
+           os.sort(Rt(!ts));
+           for (const Cs of os) Xs(ks, (ks => !SO(ks, Cs, ss, !ts))) && ks.push(Cs)
```

#### 605. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L16942-L16944` → after: `L16942-L16944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR16942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L16942-L16944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L16942-L16944) · [Before (L16942-L16944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L16942-L16944)

```diff
-         if (!Ms || 0 === Ms.length) return qs ? kE : pE;
-         const Ps = qs ? kE : pE,
-           as = xs(Ps);
+         if (!Cs || 0 === Cs.length) return ts ? Ul : cl;
+         const ks = ts ? Ul : cl,
+           os = Ks(ks);
```

#### 606. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L16946` → after: `L16946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR16946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L16946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L16946) · [Before (L16946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L16946)

```diff
-           return 7 === ss.scriptKind || qs && (1 === (Ms = ss.scriptKind) || 2 === Ms) && !as.includes(ss.extension) ? [ss.extension] : void 0;
+           return 7 === ss.scriptKind || ts && (1 === (Cs = ss.scriptKind) || 2 === Cs) && !os.includes(ss.extension) ? [ss.extension] : void 0;
```

#### 607. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L16952` → after: `L16952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR16952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L16952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L16952) · [Before (L16952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L16952)

```diff
-         return ss && nW(ss) ? Ms === kE ? xE : Ms === pE ? KE : [...Ms, [".json"]] : Ms
+         return ss && Lv(ss) ? Cs === Ul ? yl : Cs === cl ? Rl : [...Cs, [".json"]] : Cs
```

#### 608. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L16969-L16970` → after: `L16969-L16970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR16969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L16969-L16970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L16969-L16970) · [Before (L16969-L16970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L16969-L16970)

```diff
-         const as = WW(qs),
-           Ys = 3 <= as && as <= 99;
+         const os = av(ts),
+           Es = 3 <= os && os <= 99;
```

#### 609. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L16985` → after: `L16985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR16985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L16985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L16985) · [Before (L16985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L16985)

```diff
-           const as = (null == Ps ? void 0 : Ps.imports.length) ? Ps.imports : Ps && Oi(Ps) ? function(ss) {
+           const os = (null == ks ? void 0 : ks.imports.length) ? ks.imports : ks && wM(ks) ? function(ss) {
```

#### 610. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L16993` → after: `L16993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR16993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L16993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L16993) · [Before (L16993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L16993)

```diff
-           for (const bs of as)
+           for (const Ps of os)
```

#### 611. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17006-L17007` → after: `L17006-L17007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17006-L17007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17006-L17007) · [Before (L17006-L17007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17006-L17007)

```diff
-         for (const as of xs(fE(Ms, Ps)))
-           if (lb(ss, as)) return !0;
+         for (const os of Ks(Ql(Cs, ks)))
+           if (rP(ss, os)) return !0;
```

#### 612. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17053-L17054` → after: `L17053-L17054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17053-L17054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17053-L17054) · [Before (L17053-L17054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17053-L17054)

```diff
-         const as = LM(ss);
-         for (const Ys of as) {
+         const os = LC(ss);
+         for (const Es of os) {
```

#### 613. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17078` → after: `L17078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17078) · [Before (L17078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17078)

```diff
-         return void 0 !== Ms ? Ms : tP.fail(`File ${ss} has unknown extension.`)
+         return void 0 !== Cs ? Cs : Sk.fail(`File ${ss} has unknown extension.`)
```

#### 614. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17102` → after: `L17102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17102) · [Before (L17102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17102)

```diff
-         return (null == qs ? void 0 : qs.has(Ms)) ? Ms : void 0 !== Ps && 0 !== Ps.length ? PP(Ps, (ss => ss), Ms) : void 0
+         return (null == ts ? void 0 : ts.has(Cs)) ? Cs : void 0 !== ks && 0 !== ks.length ? Ek(ks, (ss => ss), Cs) : void 0
```

#### 615. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17119-L17121` → after: `L17119-L17121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17119-L17121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17119-L17121) · [Before (L17119-L17121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17119-L17121)

```diff
-         for (let as = 1; as < ss.length; as++) {
-           const Ys = Ms(ss[as]);
-           Ys < qs ? qs = Ys : Ys > Ps && (Ps = Ys)
+         for (let os = 1; os < ss.length; os++) {
+           const Es = Cs(ss[os]);
+           Es < ts ? ts = Es : Es > ks && (ks = Es)
```

#### 616. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17189` → after: `L17189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17189) · [Before (L17189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17189)

```diff
-           as = new Uint16Array((Ps >>> 4) + (15 & Ps ? 1 : 0));
+           os = new Uint16Array((ks >>> 4) + (15 & ks ? 1 : 0));
```

#### 617. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17194` → after: `L17194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17194) · [Before (L17194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17194)

```diff
-           as[Ms] |= Ps;
+           os[Cs] |= ks;
```

#### 618. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17196` → after: `L17196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17196) · [Before (L17196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17196)

```diff
-           Ys && (as[Ms + 1] |= Ys)
+           Es && (os[Cs + 1] |= Es)
```

#### 619. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17199` → after: `L17199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17199) · [Before (L17199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17199)

```diff
-           bs = as.length - 1,
+           Ps = os.length - 1,
```

#### 620. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17205` → after: `L17205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17205) · [Before (L17205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17205)

```diff
-             const qs = ss << 16 | as[Ms],
+             const ts = ss << 16 | os[Cs],
```

#### 621. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17207` → after: `L17207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17207) · [Before (L17207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17207)

```diff
-             as[Ms] = Ps, ss = qs - 10 * Ps, Ps && !gs && (bs = Ms, gs = !0)
+             os[Cs] = ks, ss = ts - 10 * ks, ks && !Os && (Ps = Cs, Os = !0)
```

#### 622. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17230` → after: `L17230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17230) · [Before (L17230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17230)

```diff
-           base10Value: Qc(`${Ms?ss.slice(1):ss}n`)
+           base10Value: GV(`${Cs?ss.slice(1):ss}n`)
```

#### 623. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17239-L17241` → after: `L17239-L17241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17239-L17241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17239-L17241) · [Before (L17239-L17241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17239-L17241)

```diff
-         let as = qs.scan();
-         const Ys = 41 === as;
-         Ys && (as = qs.scan());
+         let os = ts.scan();
+         const Es = 41 === os;
+         Es && (os = ts.scan());
```

#### 624. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17243` → after: `L17243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17243) · [Before (L17243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17243)

```diff
-         return Ps && 10 === as && qs.getTokenEnd() === ss.length + 1 && !(512 & bs) && (!Ms || ss === Wc({
+         return ks && 10 === os && ts.getTokenEnd() === ss.length + 1 && !(512 & Ps) && (!Cs || ss === aV({
```

#### 625. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17283` → after: `L17283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17283) · [Before (L17283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17283)

```diff
-         for (let Ps = 1, as = ss.length; Ps < as; Ps++) {
+         for (let ks = 1, os = ss.length; ks < os; ks++) {
```

#### 626. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17314` → after: `L17314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17314) · [Before (L17314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17314)

```diff
-         return ss ? (kT(ss, so(ss) ? qs : function(ss, Ms) {
+         return ss ? (cg(ss, kq(ss) ? ts : function(ss, Cs) {
```

#### 627. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17455-L17456` → after: `L17455-L17456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17455-L17456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17455-L17456) · [Before (L17455-L17456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17455-L17456)

```diff
-       function rc(ss, Ms, qs, Ps, as) {
-         const Ys = as && "new" === ss;
+       function CG(ss, Cs, ts, ks, os) {
+         const Es = os && "new" === ss;
```

#### 628. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17467` → after: `L17467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17467) · [Before (L17467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17467)

```diff
-           as = 0,
+           os = 0,
```

#### 629. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17480` → after: `L17480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17480) · [Before (L17480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17480)

```diff
-             1 === Fs && "@" === ss.charAt(gs + 1) ? Fs = 2 : (as = vs, Fs = 3);
+             1 === hs && "@" === ss.charAt(Os + 1) ? hs = 2 : (os = zs, hs = 3);
```

#### 630. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17488` → after: `L17488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17488) · [Before (L17488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17488)

```diff
-           packageRootIndex: as,
+           packageRootIndex: os,
```

#### 631. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17590` → after: `L17590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17590) · [Before (L17590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17590)

```diff
-         return `${ss.namespace.escapedText}:${lF(ss.name)}`
+         return `${ss.namespace.escapedText}:${rh(ss.name)}`
```

#### 632. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17594` → after: `L17594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17594) · [Before (L17594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17594)

```diff
-         return `${lF(ss.namespace)}:${lF(ss.name)}`
+         return `${rh(ss.namespace)}:${rh(ss.name)}`
```

#### 633. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17741` → after: `L17741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17741) · [Before (L17741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17741)

```diff
-         function Ps(ss, as) {
+         function ks(ss, os) {
```

#### 634. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17747` → after: `L17747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17747) · [Before (L17747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17747)

```diff
-               const vs = Ps(ss.operand, as);
+               const zs = ks(ss.operand, os);
```

#### 635. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17758-L17759` → after: `L17758-L17759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17758-L17759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17758-L17759) · [Before (L17758-L17759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17758-L17759)

```diff
-               const Ms = Ps(ss.left, as),
-                 qs = Ps(ss.right, as);
+               const Cs = ks(ss.left, os),
+                 ts = ks(ss.right, os);
```

#### 636. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17794` → after: `L17794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17794) · [Before (L17794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17794)

```diff
-                   as = !1,
+                   os = !1,
```

#### 637. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17799` → after: `L17799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17799) · [Before (L17799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17799)

```diff
-                   qs += ss.value, qs += bs.literal.text, as || (as = ss.resolvedOtherFiles), Ys || (Ys = ss.hasExternalReferences)
+                   ts += ss.value, ts += Ps.literal.text, os || (os = ss.resolvedOtherFiles), Es || (Es = ss.hasExternalReferences)
```

#### 638. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17801-L17802` → after: `L17801-L17802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17801-L17802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17801-L17802) · [Before (L17801-L17802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17801-L17802)

```diff
-                 return ES(qs, !0, as, Ys)
-               }(ss, as);
+                 return FG(ts, !0, os, Es)
+               }(ss, os);
```

#### 639. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17806` → after: `L17806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17806) · [Before (L17806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17806)

```diff
-               return qs(ss, as);
+               return ts(ss, os);
```

#### 640. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17808` → after: `L17808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17808) · [Before (L17808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17808)

```diff
-               if (bU(ss)) return qs(ss, as);
+               if (Ou(ss)) return ts(ss, os);
```

#### 641. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17811` → after: `L17811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17811) · [Before (L17811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17811)

```diff
-               return Ms(ss, as)
+               return Cs(ss, os)
```

#### 642. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17833` → after: `L17833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17833) · [Before (L17833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17833)

```diff
-           error: as,
+           error: os,
```

#### 643. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17849-L17850` → after: `L17849-L17850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17849-L17850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17849-L17850) · [Before (L17849-L17850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17849-L17850)

```diff
-           let Ss, ps, Hs, Ks, ns, Is, ks = !1;
-           const xs = bq(vs) ? vs : vs.escapedText;
+           let Vs, Gs, as, Fs, Bs, bs, cs = !1;
+           const Ks = Pt(zs) ? zs : zs.escapedText;
```

#### 644. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17879` → after: `L17879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17879) · [Before (L17879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17879)

```diff
-                   !ds || !cW(Ms) || 33554432 & ss.flags || sB(ss) === sB(Ss.valueDeclaration) || as(cs, Sg.Cannot_access_0_from_another_file_without_qualification_when_1_is_enabled_Use_2_instead, TF(xs), Bs, `${TF(Ys(ss).escapedName)}.${TF(xs)}`);
+                   !Ds || !Bv(Cs) || 33554432 & ss.flags || Cf(ss) === Cf(Vs.valueDeclaration) || os(ls, bO.Cannot_access_0_from_another_file_without_qualification_when_1_is_enabled_Use_2_instead, ih(Ks), fs, `${ih(Es(ss).escapedName)}.${ih(Ks)}`);
```

#### 645. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17897` → after: `L17897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17897) · [Before (L17897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17897)

```diff
-                   if (ps && cZ(ps)) return void(ds && as(cs, Sg.Static_members_cannot_reference_class_type_parameters));
+                   if (Gs && GS(Gs)) return void(Ds && os(ls, bO.Static_members_cannot_reference_class_type_parameters));
```

#### 646. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17911` → after: `L17911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17911) · [Before (L17911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17911)

```diff
-                   if (TX(Ms) && (Ss = gs(Ys(Ms).members, xs, 788968 & Fs))) return void(ds && as(cs, Sg.Base_class_expressions_cannot_reference_class_type_parameters))
+                   if (rx(Cs) && (Vs = Os(Es(Cs).members, Ks, 788968 & hs))) return void(Ds && os(ls, bO.Base_class_expressions_cannot_reference_class_type_parameters))
```

#### 647. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17915` → after: `L17915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17915) · [Before (L17915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17915)

```diff
-                 if (Is = ss.parent.parent, (TX(Is) || 265 === Is.kind) && (Ss = gs(Ys(Is).members, xs, 788968 & Fs))) return void(ds && as(cs, Sg.A_computed_property_name_cannot_reference_a_type_parameter_from_its_containing_type));
+                 if (bs = ss.parent.parent, (rx(bs) || 265 === bs.kind) && (Vs = Os(Es(bs).members, Ks, 788968 & hs))) return void(Ds && os(ls, bO.A_computed_property_name_cannot_reference_a_type_parameter_from_its_containing_type));
```

#### 648. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17970-L17971` → after: `L17970-L17971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17970-L17971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17970-L17971) · [Before (L17970-L17971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17970-L17971)

```diff
-             Gs(ss, ps) && (Hs = ss), ps = ss, ss = Dx(ss) ? KD(ss) || ss.parent : (Bx(ss) || Ox(ss)) && ID(ss) || ss.parent
-           }!Os || !Ss || Hs && Ss === Hs.symbol || (Ss.isReferenced |= Fs);
+             Xs(ss, Gs) && (as = ss), Gs = ss, ss = MR(ss) ? bw(ss) || ss.parent : (qR(ss) || fR(ss)) && Rw(ss) || ss.parent
+           }!Hs || !Vs || as && Vs === as.symbol || (Vs.isReferenced |= hs);
```

#### 649. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17985` → after: `L17985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17985) · [Before (L17985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17985)

```diff
-           const as = UW(Ms),
+           const os = Vv(Cs),
```

#### 650. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17987` → after: `L17987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR17987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L17987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L17987) · [Before (L17987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L17987)

```diff
-           if (yK(Ps) && Ys.body && ss.valueDeclaration && ss.valueDeclaration.pos >= Ys.body.pos && ss.valueDeclaration.end <= Ys.body.end && as >= 2) {
+           if (JB(ks) && Es.body && ss.valueDeclaration && ss.valueDeclaration.pos >= Es.body.pos && ss.valueDeclaration.end <= Es.body.end && os >= 2) {
```

#### 651. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18008` → after: `L18008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18008) · [Before (L18008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18008)

```diff
-                 return SZ(ss) ? !Os : bs(ss.name);
+                 return aS(ss) ? !Hs : Ps(ss.name);
```

#### 652. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18010` → after: `L18010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18010) · [Before (L18010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18010)

```diff
-                 return hz(ss) || Rz(ss) ? as < 7 : Kn(ss) && ss.dotDotDotToken && pn(ss.parent) ? as < 4 : !NX(ss) && (IT(ss, bs) || !1)
+                 return Np(ss) || Ip(ss) ? os < 7 : bb(ss) && ss.dotDotDotToken && Fb(ss.parent) ? os < 4 : !mx(ss) && (bg(ss, Ps) || !1)
```

#### 653. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18098` → after: `L18098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18098) · [Before (L18098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18098)

```diff
-         const as = Ji(ss),
+         const os = XM(ss),
```

#### 654. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18102` → after: `L18102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18102) · [Before (L18102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18102)

```diff
-           if (as && Zi(bs, qs)) Ps(bs, bs.arguments[0]);
+           if (os && vM(Ps, ts)) ks(Ps, Ps.arguments[0]);
```

#### 655. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18114` → after: `L18114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18114) · [Before (L18114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18114)

```diff
-         let as = ss;
+         let os = ss;
```

#### 656. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18119-L18121` → after: `L18119-L18121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18119-L18121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18119-L18121) · [Before (L18119-L18121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18119-L18121)

```diff
-           const ss = Ps && qs && Yo(as) && ds(as.jsDoc, Ys) || IT(as, Ys);
-           if (!ss || vI(ss)) return as;
-           as = ss
+           const ss = ks && ts && zq(os) && Ds(os.jsDoc, Es) || bg(os, Es);
+           if (!ss || zc(ss)) return os;
+           os = ss
```

#### 657. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18143` → after: `L18143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18143) · [Before (L18143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18143)

```diff
-         let as;
+         let os;
```

#### 658. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18151` → after: `L18151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18151) · [Before (L18151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18151)

```diff
-             if (ss && (null == as ? void 0 : as.has(ss.sourceFile.path))) return void(gs ?? (gs = new Set)).add(ss);
+             if (ss && (null == os ? void 0 : os.has(ss.sourceFile.path))) return void(Os ?? (Os = new Set)).add(ss);
```

#### 659. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18154` → after: `L18154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18154) · [Before (L18154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18154)

```diff
-             (as || (as = new Set)).add(ss.sourceFile.path)
+             (os || (os = new Set)).add(ss.sourceFile.path)
```

#### 660. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18228` → after: `L18228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18228) · [Before (L18228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18228)

```diff
-         let ss, Ms, qs, Ps, as;
+         let ss, Cs, ts, ks, os;
```

#### 661. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18231` → after: `L18231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18231) · [Before (L18231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18231)

```diff
-             return new(as || (as = fQ.getSourceFileConstructor()))(ss, -1, -1)
+             return new(os || (os = Qn.getSourceFileConstructor()))(ss, -1, -1)
```

#### 662. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18293` → after: `L18293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18293) · [Before (L18293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18293)

```diff
-                 return qs.arguments ? Ms : ss.createParenthesizedExpression(Ms)
+                 return ts.arguments ? Cs : ss.createParenthesizedExpression(Cs)
```

#### 663. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18299` → after: `L18299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18299) · [Before (L18299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18299)

```diff
-             return dd(Ms) ? Ms : PT(ss.createParenthesizedExpression(Ms), Ms)
+             return TD(Cs) ? Cs : tg(ss.createParenthesizedExpression(Cs), Cs)
```

#### 664. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18302` → after: `L18302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18302) · [Before (L18302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18302)

```diff
-             return Bd(Ms) ? Ms : PT(ss.createParenthesizedExpression(Ms), Ms)
+             return wD(Cs) ? Cs : tg(ss.createParenthesizedExpression(Cs), Cs)
```

#### 665. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18313-L18316` → after: `L18313-L18316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18313-L18316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18313-L18316) · [Before (L18313-L18316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18313-L18316)

```diff
-                 as = uz(Ps).kind;
-               if (219 === as || 220 === as) {
-                 const as = ss.updateCallExpression(qs, PT(ss.createParenthesizedExpression(Ps), Ps), qs.typeArguments, qs.arguments);
-                 return ss.restoreOuterExpressions(Ms, as, 8)
+                 os = jp(ks).kind;
+               if (219 === os || 220 === os) {
+                 const os = ss.updateCallExpression(ts, tg(ss.createParenthesizedExpression(ks), ks), ts.typeArguments, ts.arguments);
+                 return ss.restoreOuterExpressions(Cs, os, 8)
```

#### 666. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18364` → after: `L18364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18364) · [Before (L18364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18364)

```diff
-               qs = PX(Ms) && Ms === Ps(ss.right) ? Ms : 0;
+               ts = zx(Cs) && Cs === ks(ss.right) ? Cs : 0;
```

#### 667. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18370-L18371` → after: `L18370-L18371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18370-L18371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18370-L18371) · [Before (L18370-L18371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18370-L18371)

```diff
-         function as(Ms, qs, as, Ys) {
-           return 218 === uz(qs).kind ? qs : function(ss, Ms, qs, as) {
+         function os(Cs, ts, os, Es) {
+           return 218 === jp(ts).kind ? ts : function(ss, Cs, ts, os) {
```

#### 668. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18373` → after: `L18373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18373) · [Before (L18373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18373)

```diff
-             if (rn(Ys) && (bs = ss, gs = Ys.operatorToken.kind, 61 === bs ? 56 === gs || 57 === gs : 61 === gs && (56 === bs || 57 === bs))) return !0;
+             if (Nb(Es) && (Ps = ss, Os = Es.operatorToken.kind, 61 === Ps ? 56 === Os || 57 === Os : 61 === Os && (56 === Ps || 57 === Ps))) return !0;
```

#### 669. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18390` → after: `L18390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18390) · [Before (L18390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18390)

```diff
-                     const ss = as ? Ps(as) : 0;
+                     const ss = os ? ks(os) : 0;
```

#### 670. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18396` → after: `L18396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18396) · [Before (L18396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18396)

```diff
-           }(Ms, qs, as, Ys) ? ss.createParenthesizedExpression(qs) : qs
+           }(Cs, ts, os, Es) ? ss.createParenthesizedExpression(ts) : ts
```

#### 671. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18400` → after: `L18400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18400) · [Before (L18400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18400)

```diff
-           return as(ss, Ms, !0)
+           return os(ss, Cs, !0)
```

#### 672. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18404` → after: `L18404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18404) · [Before (L18404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18404)

```diff
-           return as(ss, qs, !1, Ms)
+           return os(ss, ts, !1, Cs)
```

#### 673. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18413` → after: `L18413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18413) · [Before (L18413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18413)

```diff
-           return mt(uz(Ms)) > qG(227, 28) ? Ms : PT(ss.createParenthesizedExpression(Ms), Ms)
+           return sA(jp(Cs)) > kA(227, 28) ? Cs : tg(ss.createParenthesizedExpression(Cs), Cs)
```

#### 674. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18513-L18514` → after: `L18513-L18514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18513-L18514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18513-L18514) · [Before (L18513-L18514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18513-L18514)

```diff
-             const as = ss.createBlock([Ps], qs);
-             return PT(as, Ms), as
+             const os = ss.createBlock([ks], ts);
+             return tg(os, Cs), os
```

#### 675. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18532` → after: `L18532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18532) · [Before (L18532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18532)

```diff
-           convertToObjectAssignmentPattern: as,
+           convertToObjectAssignmentPattern: os,
```

#### 676. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18565` → after: `L18565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18565) · [Before (L18565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18565)

```diff
-               return as(ss)
+               return os(ss)
```

#### 677. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18569` → after: `L18569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18569) · [Before (L18569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18569)

```diff
-         function as(Ms) {
+         function os(Cs) {
```

#### 678. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18601-L18603` → after: `L18601-L18603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18601-L18603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18601-L18603) · [Before (L18601-L18603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18601-L18603)

```diff
-         const qs = 8 & ss ? Bq : Hp,
-           Ps = tq((() => 1 & ss ? vp : gp(Zs))),
-           as = tq((() => 2 & ss ? Xp : Fp(Zs))),
+         const ts = 8 & ss ? ft : Ka,
+           ks = Xt((() => 1 & ss ? Da : xa(As))),
+           os = Xt((() => 2 & ss ? Ha : qa(As))),
```

#### 679. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18625` → after: `L18625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18625) · [Before (L18625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18625)

```diff
-           ts = Gq((ss => (Ms, qs, Ps, as) => function(ss, Ms) {
+           ws = At((ss => (Cs, ts, ks, os) => function(ss, Cs) {
```

#### 680. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18628-L18630` → after: `L18628-L18630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18628-L18630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18628-L18630) · [Before (L18628-L18630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18628-L18630)

```diff
-               as = arguments.length > 4 ? arguments[4] : void 0;
-             return Ms.tagName !== qs || Ms.typeExpression !== Ps || Ms.comment !== as ? hY(ha(ss, qs, Ps, as), Ms) : Ms
-           }(ss, Ms, qs, Ps, as))),
+               os = arguments.length > 4 ? arguments[4] : void 0;
+             return Cs.tagName !== ts || Cs.typeExpression !== ks || Cs.comment !== os ? eE(eo(ss, ts, ks, os), Cs) : Cs
+           }(ss, Cs, ts, ks, os))),
```

#### 681. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18636` → after: `L18636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18636) · [Before (L18636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18636)

```diff
-               return as()
+               return os()
```

#### 682. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18643` → after: `L18643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18643) · [Before (L18643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18643)

```diff
-             createStringLiteral: Hs,
+             createStringLiteral: as,
```

#### 683. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18656` → after: `L18656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18656) · [Before (L18656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18656)

```diff
-                   return Hs(Ms, void 0);
+                   return as(Cs, void 0);
```

#### 684. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18690-L18692` → after: `L18690-L18692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18690-L18692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18690-L18692) · [Before (L18690-L18692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18690-L18692)

```diff
-               const Ps = Lz(ss) ? VL(!0, Ms, ss, qs, lF) : `#generated@${se(ss)}`,
-                 as = ls(Ps, 4 | (Ms || qs ? 16 : 0), Ms, qs);
-               return as.original = ss, as
+               const ks = ip(ss) ? YL(!0, Cs, ss, ts, rh) : `#generated@${jZ(ss)}`,
+                 os = gs(ks, 4 | (Cs || ts ? 16 : 0), Cs, ts);
+               return os.original = ss, os
```

#### 685. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18796-L18797` → after: `L18796-L18797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18796-L18797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18796-L18797) · [Before (L18796-L18797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18796-L18797)

```diff
-             updateNamedTupleMember: function(ss, Ms, qs, Ps, as) {
-               return ss.dotDotDotToken !== Ms || ss.name !== qs || ss.questionToken !== Ps || ss.type !== as ? hY(fM(Ms, qs, Ps, as), ss) : ss
+             updateNamedTupleMember: function(ss, Cs, ts, ks, os) {
+               return ss.dotDotDotToken !== Cs || ss.name !== ts || ss.questionToken !== ks || ss.type !== os ? eE(WC(Cs, ts, ks, os), ss) : ss
```

#### 686. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18820-L18821` → after: `L18820-L18821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18820-L18821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18820-L18821) · [Before (L18820-L18821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18820-L18821)

```diff
-             updateConditionalTypeNode: function(ss, Ms, qs, Ps, as) {
-               return ss.checkType !== Ms || ss.extendsType !== qs || ss.trueType !== Ps || ss.falseType !== as ? hY(hM(Ms, qs, Ps, as), ss) : ss
+             updateConditionalTypeNode: function(ss, Cs, ts, ks, os) {
+               return ss.checkType !== Cs || ss.extendsType !== ts || ss.trueType !== ks || ss.falseType !== os ? eE(JC(Cs, ts, ks, os), ss) : ss
```

#### 687. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18828` → after: `L18828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18828) · [Before (L18828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18828)

```diff
-             updateImportTypeNode: function(ss, Ms, qs, Ps, as) {
+             updateImportTypeNode: function(ss, Cs, ts, ks, os) {
```

#### 688. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18830` → after: `L18830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18830) · [Before (L18830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18830)

```diff
-               return ss.argument !== Ms || ss.attributes !== qs || ss.qualifier !== Ps || ss.typeArguments !== as || ss.isTypeOf !== Ys ? hY(VM(Ms, qs, Ps, as, Ys), ss) : ss
+               return ss.argument !== Cs || ss.attributes !== ts || ss.qualifier !== ks || ss.typeArguments !== os || ss.isTypeOf !== Es ? eE(dC(Cs, ts, ks, os, Es), ss) : ss
```

#### 689. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18849-L18850` → after: `L18849-L18850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18849-L18850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18849-L18850) · [Before (L18849-L18850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18849-L18850)

```diff
-             updateMappedTypeNode: function(ss, Ms, qs, Ps, as, Ys, bs) {
-               return ss.readonlyToken !== Ms || ss.typeParameter !== qs || ss.nameType !== Ps || ss.questionToken !== as || ss.type !== Ys || ss.members !== bs ? hY(mM(Ms, qs, Ps, as, Ys, bs), ss) : ss
+             updateMappedTypeNode: function(ss, Cs, ts, ks, os, Es, Ps) {
+               return ss.readonlyToken !== Cs || ss.typeParameter !== ts || ss.nameType !== ks || ss.questionToken !== os || ss.type !== Es || ss.members !== Ps ? eE(jC(Cs, ts, ks, os, Es, Ps), ss) : ss
```

#### 690. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18869-L18870` → after: `L18869-L18870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18869-L18870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18869-L18870) · [Before (L18869-L18870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18869-L18870)

```diff
-             updateBindingElement: function(ss, Ms, qs, Ps, as) {
-               return ss.propertyName !== qs || ss.dotDotDotToken !== Ms || ss.name !== Ps || ss.initializer !== as ? hY(Pq(Ms, qs, Ps, as), ss) : ss
+             updateBindingElement: function(ss, Cs, ts, ks, os) {
+               return ss.propertyName !== ts || ss.dotDotDotToken !== Cs || ss.name !== ks || ss.initializer !== os ? eE(kt(Cs, ts, ks, os), ss) : ss
```

#### 691. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L18946-L18947` → after: `L18946-L18947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR18946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L18946-L18947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L18946-L18947) · [Before (L18946-L18947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L18946-L18947)

```diff
-             updateConditionalExpression: function(ss, Ms, qs, Ps, as, Ys) {
-               return ss.condition !== Ms || ss.questionToken !== qs || ss.whenTrue !== Ps || ss.colonToken !== as || ss.whenFalse !== Ys ? hY(Cq(Ms, qs, Ps, as, Ys), ss) : ss
+             updateConditionalExpression: function(ss, Cs, ts, ks, os, Es) {
+               return ss.condition !== Cs || ss.questionToken !== ts || ss.whenTrue !== ks || ss.colonToken !== os || ss.whenFalse !== Es ? eE(Qt(Cs, ts, ks, os, Es), ss) : ss
```

#### 692. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L19025-L19026` → after: `L19025-L19026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR19025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L19025-L19026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L19025-L19026) · [Before (L19025-L19026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L19025-L19026)

```diff
-             updateForStatement: function(ss, Ms, qs, Ps, as) {
-               return ss.initializer !== Ms || ss.condition !== qs || ss.incrementor !== Ps || ss.statement !== as ? hY(UP(Ms, qs, Ps, as), ss) : ss
+             updateForStatement: function(ss, Cs, ts, ks, os) {
+               return ss.initializer !== Cs || ss.condition !== ts || ss.incrementor !== ks || ss.statement !== os ? eE(vk(Cs, ts, ks, os), ss) : ss
```

#### 693. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L19033-L19034` → after: `L19033-L19034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR19033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L19033-L19034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L19033-L19034) · [Before (L19033-L19034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L19033-L19034)

```diff
-             updateForOfStatement: function(ss, Ms, qs, Ps, as) {
-               return ss.awaitModifier !== Ms || ss.initializer !== qs || ss.expression !== Ps || ss.statement !== as ? hY(WP(Ms, qs, Ps, as), ss) : ss
+             updateForOfStatement: function(ss, Cs, ts, ks, os) {
+               return ss.awaitModifier !== Cs || ss.initializer !== ts || ss.expression !== ks || ss.statement !== os ? eE(Vk(Cs, ts, ks, os), ss) : ss
```

#### 694. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L19071-L19072` → after: `L19071-L19072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR19071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L19071-L19072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L19071-L19072) · [Before (L19071-L19072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L19071-L19072)

```diff
-             updateVariableDeclaration: function(ss, Ms, qs, Ps, as) {
-               return ss.name !== Ms || ss.type !== Ps || ss.exclamationToken !== qs || ss.initializer !== as ? hY(xP(Ms, qs, Ps, as), ss) : ss
+             updateVariableDeclaration: function(ss, Cs, ts, ks, os) {
+               return ss.name !== Cs || ss.type !== ks || ss.exclamationToken !== ts || ss.initializer !== os ? eE(gk(Cs, ts, ks, os), ss) : ss
```

#### 695. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L19227-L19228` → after: `L19227-L19228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR19227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L19227-L19228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L19227-L19228) · [Before (L19227-L19228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L19227-L19228)

```diff
-                 as = arguments.length > 4 ? arguments[4] : void 0;
-               return ss.tagName !== Ms || ss.constraint !== qs || ss.typeParameters !== Ps || ss.comment !== as ? hY(Ha(Ms, qs, Ps, as), ss) : ss
+                 os = arguments.length > 4 ? arguments[4] : void 0;
+               return ss.tagName !== Cs || ss.constraint !== ts || ss.typeParameters !== ks || ss.comment !== os ? eE(co(Cs, ts, ks, os), ss) : ss
```

#### 696. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L19235-L19236` → after: `L19235-L19236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR19235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L19235-L19236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L19235-L19236) · [Before (L19235-L19236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L19235-L19236)

```diff
-                 as = arguments.length > 4 ? arguments[4] : void 0;
-               return ss.tagName !== Ms || ss.typeExpression !== qs || ss.fullName !== Ps || ss.comment !== as ? hY(Ka(Ms, qs, Ps, as), ss) : ss
+                 os = arguments.length > 4 ? arguments[4] : void 0;
+               return ss.tagName !== Cs || ss.typeExpression !== ts || ss.fullName !== ks || ss.comment !== os ? eE(Ko(Cs, ts, ks, os), ss) : ss
```

#### 697. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L19243` → after: `L19243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR19243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L19243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L19243) · [Before (L19243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L19243)

```diff
-                 as = arguments.length > 4 ? arguments[4] : void 0,
+                 os = arguments.length > 4 ? arguments[4] : void 0,
```

#### 698. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L19246` → after: `L19246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR19246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L19246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L19246) · [Before (L19246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L19246)

```diff
-               return ss.tagName !== Ms || ss.name !== qs || ss.isBracketed !== Ps || ss.typeExpression !== as || ss.isNameFirst !== Ys || ss.comment !== bs ? hY(na(Ms, qs, Ps, as, Ys, bs), ss) : ss
+               return ss.tagName !== Cs || ss.name !== ts || ss.isBracketed !== ks || ss.typeExpression !== os || ss.isNameFirst !== Es || ss.comment !== Ps ? eE(Ro(Cs, ts, ks, os, Es, Ps), ss) : ss
```

#### 699. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L19253` → after: `L19253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR19253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L19253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L19253) · [Before (L19253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L19253)

```diff
-                 as = arguments.length > 4 ? arguments[4] : void 0,
+                 os = arguments.length > 4 ? arguments[4] : void 0,
```

#### 700. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L19256` → after: `L19256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR19256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L19256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L19256) · [Before (L19256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L19256)

```diff
-               return ss.tagName !== Ms || ss.name !== qs || ss.isBracketed !== Ps || ss.typeExpression !== as || ss.isNameFirst !== Ys || ss.comment !== bs ? hY(Ia(Ms, qs, Ps, as, Ys, bs), ss) : ss
+               return ss.tagName !== Cs || ss.name !== ts || ss.isBracketed !== ks || ss.typeExpression !== os || ss.isNameFirst !== Es || ss.comment !== Ps ? eE(Lo(Cs, ts, ks, os, Es, Ps), ss) : ss
```

#### 701. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L19263-L19264` → after: `L19263-L19264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR19263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L19263-L19264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L19263-L19264) · [Before (L19263-L19264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L19263-L19264)

```diff
-                 as = arguments.length > 4 ? arguments[4] : void 0;
-               return ss.tagName !== Ms || ss.typeExpression !== qs || ss.fullName !== Ps || ss.comment !== as ? hY(ka(Ms, qs, Ps, as), ss) : ss
+                 os = arguments.length > 4 ? arguments[4] : void 0;
+               return ss.tagName !== Cs || ss.typeExpression !== ts || ss.fullName !== ks || ss.comment !== os ? eE(go(Cs, ts, ks, os), ss) : ss
```

#### 702. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L19292-L19293` → after: `L19292-L19293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR19292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L19292-L19293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L19292-L19293) · [Before (L19292-L19293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L19292-L19293)

```diff
-             updateJSDocImportTag: function(ss, Ms, qs, Ps, as, Ys) {
-               return ss.tagName !== Ms || ss.comment !== Ys || ss.importClause !== qs || ss.moduleSpecifier !== Ps || ss.attributes !== as ? hY(Va(Ms, qs, Ps, as, Ys), ss) : ss
+             updateJSDocImportTag: function(ss, Cs, ts, ks, os, Es) {
+               return ss.tagName !== Cs || ss.comment !== Es || ss.importClause !== ts || ss.moduleSpecifier !== ks || ss.attributes !== os ? eE(jo(Cs, ts, ks, os, Es), ss) : ss
```

#### 703. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L19498-L19499` → after: `L19498-L19499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR19498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L19498-L19499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L19498-L19499) · [Before (L19498-L19499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L19498-L19499)

```diff
-               const as = Ms.createBaseSourceFileNode(308);
-               return as.statements = Us(ss), as.endOfFileToken = qs, as.flags |= Ps, as.text = "", as.fileName = "", as.path = "", as.resolvedPath = "", as.originalFileName = "", as.languageVersion = 1, as.languageVariant = 0, as.scriptKind = 0, as.isDeclarationFile = !1, as.hasN … [truncated]
+               const os = Cs.createBaseSourceFileNode(308);
+               return os.statements = Ss(ss), os.endOfFileToken = ts, os.flags |= ks, os.text = "", os.fileName = "", os.path = "", os.resolvedPath = "", os.originalFileName = "", os.languageVersion = 1, os.languageVariant = 0, os.scriptKind = 0, os.isDeclarationFile = !1, os.hasN … [truncated]
```

#### 704. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L19504` → after: `L19504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR19504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L19504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L19504) · [Before (L19504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L19504)

```diff
-                 as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ss.typeReferenceDirectives,
+                 os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ss.typeReferenceDirectives,
```

#### 705. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L19507` → after: `L19507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR19507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L19507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L19507) · [Before (L19507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L19507)

```diff
-               return ss.statements !== Ms || ss.isDeclarationFile !== qs || ss.referencedFiles !== Ps || ss.typeReferenceDirectives !== as || ss.hasNoDefaultLib !== Ys || ss.libReferenceDirectives !== bs ? hY(function(ss, Ms, qs, Ps, as, Ys, bs) {
+               return ss.statements !== Cs || ss.isDeclarationFile !== ts || ss.referencedFiles !== ks || ss.typeReferenceDirectives !== os || ss.hasNoDefaultLib !== Es || ss.libReferenceDirectives !== Ps ? eE(function(ss, Cs, ts, ks, os, Es, Ps) {
```

#### 706. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L19509-L19510` → after: `L19509-L19510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR19509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L19509-L19510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L19509-L19510) · [Before (L19509-L19510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L19509-L19510)

```diff
-                 return gs.statements = Us(Ms), gs.isDeclarationFile = qs, gs.referencedFiles = Ps, gs.typeReferenceDirectives = as, gs.hasNoDefaultLib = Ys, gs.libReferenceDirectives = bs, gs.transformFlags = Up(gs.statements) | Zp(gs.endOfFileToken), gs
-               }(ss, Ms, qs, Ps, as, Ys, bs), ss) : ss
+                 return Os.statements = Ss(Cs), Os.isDeclarationFile = ts, Os.referencedFiles = ks, Os.typeReferenceDirectives = os, Os.hasNoDefaultLib = Es, Os.libReferenceDirectives = Ps, Os.transformFlags = Va(Os.statements) | la(Os.endOfFileToken), Os
+               }(ss, Cs, ts, ks, os, Es, Ps), ss) : ss
```

#### 707. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L19655` → after: `L19655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR19655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L19655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L19655) · [Before (L19655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L19655)

```diff
-               return "null" === Ms ? Zs.createStrictEquality(ss, Cs()) : "undefined" === Ms ? Zs.createStrictEquality(ss, SY()) : Zs.createStrictEquality(Lq(ss), Hs(Ms))
+               return "null" === Cs ? As.createStrictEquality(ss, rs()) : "undefined" === Cs ? As.createStrictEquality(ss, bE()) : As.createStrictEquality(gt(ss), as(Cs))
```

#### 708. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L19658` → after: `L19658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR19658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L19658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L19658) · [Before (L19658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L19658)

```diff
-               return "null" === Ms ? Zs.createStrictInequality(ss, Cs()) : "undefined" === Ms ? Zs.createStrictInequality(ss, SY()) : Zs.createStrictInequality(Lq(ss), Hs(Ms))
+               return "null" === Cs ? As.createStrictInequality(ss, rs()) : "undefined" === Cs ? As.createStrictInequality(ss, bE()) : As.createStrictInequality(gt(ss), as(Cs))
```

#### 709. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L19694-L19695` → after: `L19694-L19695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR19694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L19694-L19695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L19694-L19695) · [Before (L19694-L19695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L19694-L19695)

```diff
-               let as = KY(qs, "get", ss.get);
-               return as = KY(qs, "set", ss.set) || as, tP.assert(!(Ps && as), "A PropertyDescriptor may not be both an accessor descriptor and a data descriptor."), bq(qs, !Ms)
+               let os = RE(ts, "get", ss.get);
+               return os = RE(ts, "set", ss.set) || os, Sk.assert(!(ks && os), "A PropertyDescriptor may not be both an accessor descriptor and a data descriptor."), Pt(ts, !Cs)
```

#### 710. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L19698` → after: `L19698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR19698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L19698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L19698) · [Before (L19698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L19698)

```diff
-               let as = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+               let os = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
```

#### 711. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L19701` → after: `L19701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR19701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L19701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L19701) · [Before (L19701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L19701)

```diff
-               hJ(Ys) ? (bs = ys(), gs = Ys) : LK(Ys) ? (bs = ys(), gs = void 0 !== qs && qs < 2 ? PT(ks("_super"), Ys) : Ys) : 8192 & xB(Ys) ? (bs = SY(), gs = Ps().parenthesizeLeftSideOfAccess(Ys, !1)) : kn(Ys) ? nY(Ys.expression, as) ? (bs = xs(Ms), gs = vq(PT(Zs.createAssignme … [truncated]
+               dT(Es) ? (Ps = is(), Os = Es) : yB(Es) ? (Ps = is(), Os = void 0 !== ts && ts < 2 ? tg(cs("_super"), Es) : Es) : 8192 & gf(Es) ? (Ps = bE(), Os = ks().parenthesizeLeftSideOfAccess(Es, !1)) : Rb(Es) ? LE(Es.expression, os) ? (Ps = Ks(Cs), Os = zt(tg(As.createAssignme … [truncated]
```

#### 712. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L19730` → after: `L19730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR19730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L19730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L19730) · [Before (L19730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L19730)

```diff
-               if (Ms && PL(Ms, Ps) && (as = Ms, !(Rn(as) && Vt(as) && Vt(lp(as)) && Vt(ep(as))) || Vs(Np(as)) || Vs(rp(as)))) return function(ss, Ms) {
+               if (Cs && tL(Cs, ks) && (os = Cs, !(ib(os) && eX(os) && eX(ra(os)) && eX(da(os))) || ds(Na(os)) || ds(sF(os)))) return function(ss, Cs) {
```

#### 713. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L19748` → after: `L19748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR19748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L19748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L19748) · [Before (L19748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L19748)

```diff
-               var as;
+               var os;
```

#### 714. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L19753` → after: `L19753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR19753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L19753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L19753) · [Before (L19753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L19753)

```diff
-               const as = nP(qs, qs.label, HI(qs.statement) ? ss(Ms, qs.statement) : Ms);
+               const os = Kk(ts, ts.label, Fc(ts.statement) ? ss(Cs, ts.statement) : Cs);
```

#### 715. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L19755` → after: `L19755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR19755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L19755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L19755) · [Before (L19755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L19755)

```diff
-               return as
+               return os
```

#### 716. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L19759-L19760` → after: `L19759-L19760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR19759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L19759-L19760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L19759-L19760) · [Before (L19759-L19760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L19759-L19760)

```diff
-               const as = TY(ss, Ms, 0, qs);
-               return lY(ss, Ms, as, Ps)
+               const os = iE(ss, Cs, 0, ts);
+               return rE(ss, Cs, os, ks)
```

#### 717. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L19775` → after: `L19775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR19775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L19775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L19775) · [Before (L19775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L19775)

```diff
-                 as = AY(ss, MJ, Ps),
+                 os = ZE(ss, oT, ks),
```

#### 718. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L19782` → after: `L19782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR19782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L19782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L19782) · [Before (L19782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L19782)

```diff
-               vs > gs && Fs.splice(as, 0, ...Ms.slice(gs, vs));
+               zs > Os && hs.splice(os, 0, ...Cs.slice(Os, zs));
```

#### 719. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L19872` → after: `L19872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR19872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L19872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L19872) · [Before (L19872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L19872)

```diff
-         function Hs(ss, Ms, qs) {
+         function as(ss, Cs, ts) {
```

#### 720. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L19888-L19889` → after: `L19888-L19889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR19888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L19888-L19889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L19888-L19889) · [Before (L19888-L19889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L19888-L19889)

```diff
-           const as = ns(LF(ss));
-           return OH(as, {
+           const os = Bs(Wh(ss));
+           return wF(os, {
```

#### 721. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L19894` → after: `L19894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR19894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L19894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L19894) · [Before (L19894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L19894)

```diff
-           }), dp++, as
+           }), Ta++, os
```

#### 722. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L19904-L19906` → after: `L19904-L19906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR19904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L19904-L19906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L19904-L19906) · [Before (L19904-L19906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L19904-L19906)

```diff
-           let as = 1;
-           Ms && (as |= 8);
-           const Ys = Is("", as, qs, Ps);
+           let os = 1;
+           Cs && (os |= 8);
+           const Es = bs("", os, ts, ks);
```

#### 723. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L19916-L19917` → after: `L19916-L19917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR19916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L19916-L19917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L19916-L19917) · [Before (L19916-L19917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L19916-L19917)

```diff
-           const as = Is(ss ? Lz(ss) ? VL(!1, qs, ss, Ps, lF) : `generated@${se(ss)}` : "", 4 | Ms, qs, Ps);
-           return as.original = ss, as
+           const os = bs(ss ? ip(ss) ? YL(!1, ts, ss, ks, rh) : `generated@${jZ(ss)}` : "", 4 | Cs, ts, ks);
+           return os.original = ss, os
```

#### 724. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L19926-L19927` → after: `L19926-L19927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR19926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L19926-L19927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L19926-L19927) · [Before (L19926-L19927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L19926-L19927)

```diff
-           const as = Ts(LF(ss));
-           return OH(as, {
+           const os = Ls(Wh(ss));
+           return wF(os, {
```

#### 725. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L19932` → after: `L19932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR19932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L19932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L19932) · [Before (L19932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L19932)

```diff
-           }), dp++, as
+           }), Ta++, os
```

#### 726. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20010` → after: `L20010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20010) · [Before (L20010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20010)

```diff
-           return 32 & ss && Ms.push(Ns(95)), 128 & ss && Ms.push(Ns(138)), 2048 & ss && Ms.push(Ns(90)), 4096 & ss && Ms.push(Ns(87)), 1 & ss && Ms.push(Ns(125)), 2 & ss && Ms.push(Ns(123)), 4 & ss && Ms.push(Ns(124)), 64 & ss && Ms.push(Ns(128)), 256 & ss && Ms.push(Ns(126)), 16 … [truncated]
+           return 32 & ss && Cs.push(Is(95)), 128 & ss && Cs.push(Is(138)), 2048 & ss && Cs.push(Is(90)), 4096 & ss && Cs.push(Is(87)), 1 & ss && Cs.push(Is(125)), 2 & ss && Cs.push(Is(123)), 4 & ss && Cs.push(Is(124)), 64 & ss && Cs.push(Is(128)), 256 & ss && Cs.push(Is(126)), 16 … [truncated]
```

#### 727. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20024-L20025` → after: `L20024-L20025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20024-L20025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20024-L20025) · [Before (L20024-L20025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20024-L20025)

```diff
-           const as = Ws(169);
-           return as.modifiers = fY(ss), as.name = RY(Ms), as.constraint = qs, as.default = Ps, as.transformFlags = 1, as.expression = void 0, as.jsDoc = void 0, as
+           const os = ns(169);
+           return os.modifiers = QE(ss), os.name = JE(Cs), os.constraint = ts, os.default = ks, os.transformFlags = 1, os.expression = void 0, os.jsDoc = void 0, os
```

#### 728. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20028-L20029` → after: `L20028-L20029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20028-L20029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20028-L20029) · [Before (L20028-L20029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20028-L20029)

```diff
-         function sM(ss, Ms, qs, Ps, as) {
-           return ss.modifiers !== Ms || ss.name !== qs || ss.constraint !== Ps || ss.default !== as ? hY(ms(Ms, qs, Ps, as), ss) : ss
+         function sC(ss, Cs, ts, ks, os) {
+           return ss.modifiers !== Cs || ss.name !== ts || ss.constraint !== ks || ss.default !== os ? eE(ms(Cs, ts, ks, os), ss) : ss
```

#### 729. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20032` → after: `L20032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20032) · [Before (L20032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20032)

```diff
-         function MM(ss, Ms, qs, Ps, as, Ys) {
+         function CC(ss, Cs, ts, ks, os, Es) {
```

#### 730. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20034` → after: `L20034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20034) · [Before (L20034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20034)

```diff
-           return bs.modifiers = fY(ss), bs.dotDotDotToken = Ms, bs.name = RY(qs), bs.questionToken = Ps, bs.type = as, bs.initializer = CY(Ys), bZ(bs.name) ? bs.transformFlags = 1 : bs.transformFlags = Up(bs.modifiers) | Zp(bs.dotDotDotToken) | tp(bs.name) | Zp(bs.questionToken)  … [truncated]
+           return Ps.modifiers = QE(ss), Ps.dotDotDotToken = Cs, Ps.name = JE(ts), Ps.questionToken = ks, Ps.type = os, Ps.initializer = YE(Es), OS(Ps.name) ? Ps.transformFlags = 1 : Ps.transformFlags = Va(Ps.modifiers) | la(Ps.dotDotDotToken) | na(Ps.name) | la(Ps.questionToken)  … [truncated]
```

#### 731. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20037-L20038` → after: `L20037-L20038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20037-L20038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20037-L20038) · [Before (L20037-L20038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20037-L20038)

```diff
-         function qM(ss, Ms, qs, Ps, as, Ys, bs) {
-           return ss.modifiers !== Ms || ss.dotDotDotToken !== qs || ss.name !== Ps || ss.questionToken !== as || ss.type !== Ys || ss.initializer !== bs ? hY(MM(Ms, qs, Ps, as, Ys, bs), ss) : ss
+         function tC(ss, Cs, ts, ks, os, Es, Ps) {
+           return ss.modifiers !== Cs || ss.dotDotDotToken !== ts || ss.name !== ks || ss.questionToken !== os || ss.type !== Es || ss.initializer !== Ps ? eE(CC(Cs, ts, ks, os, Es, Ps), ss) : ss
```

#### 732. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20047-L20048` → after: `L20047-L20048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20047-L20048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20047-L20048) · [Before (L20047-L20048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20047-L20048)

```diff
-           const as = Ws(172);
-           return as.modifiers = fY(ss), as.name = RY(Ms), as.type = Ps, as.questionToken = qs, as.transformFlags = 1, as.initializer = void 0, as.jsDoc = void 0, as
+           const os = ns(172);
+           return os.modifiers = QE(ss), os.name = JE(Cs), os.type = ks, os.questionToken = ts, os.transformFlags = 1, os.initializer = void 0, os.jsDoc = void 0, os
```

#### 733. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20051-L20052` → after: `L20051-L20052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20051-L20052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20051-L20052) · [Before (L20051-L20052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20051-L20052)

```diff
-         function YM(ss, Ms, qs, Ps, as) {
-           return ss.modifiers !== Ms || ss.name !== qs || ss.questionToken !== Ps || ss.type !== as ? function(ss, Ms) {
+         function EC(ss, Cs, ts, ks, os) {
+           return ss.modifiers !== Cs || ss.name !== ts || ss.questionToken !== ks || ss.type !== os ? function(ss, Cs) {
```

#### 734. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20055` → after: `L20055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20055) · [Before (L20055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20055)

```diff
-           }(aM(Ms, qs, Ps, as), ss) : ss
+           }(oC(Cs, ts, ks, os), ss) : ss
```

#### 735. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20058` → after: `L20058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20058) · [Before (L20058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20058)

```diff
-         function bM(ss, Ms, qs, Ps, as) {
+         function PC(ss, Cs, ts, ks, os) {
```

#### 736. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20060` → after: `L20060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20060) · [Before (L20060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20060)

```diff
-           Ys.modifiers = fY(ss), Ys.name = RY(Ms), Ys.questionToken = qs && tK(qs) ? qs : void 0, Ys.exclamationToken = qs && DK(qs) ? qs : void 0, Ys.type = Ps, Ys.initializer = CY(as);
+           Es.modifiers = QE(ss), Es.name = JE(Cs), Es.questionToken = ts && uB(ts) ? ts : void 0, Es.exclamationToken = ts && SB(ts) ? ts : void 0, Es.type = ks, Es.initializer = YE(os);
```

#### 737. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20065-L20066` → after: `L20065-L20066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20065-L20066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20065-L20066) · [Before (L20065-L20066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20065-L20066)

```diff
-         function gM(ss, Ms, qs, Ps, as, Ys) {
-           return ss.modifiers !== Ms || ss.name !== qs || ss.questionToken !== (void 0 !== Ps && tK(Ps) ? Ps : void 0) || ss.exclamationToken !== (void 0 !== Ps && DK(Ps) ? Ps : void 0) || ss.type !== as || ss.initializer !== Ys ? hY(bM(Ms, qs, Ps, as, Ys), ss) : ss
+         function OC(ss, Cs, ts, ks, os, Es) {
+           return ss.modifiers !== Cs || ss.name !== ts || ss.questionToken !== (void 0 !== ks && uB(ks) ? ks : void 0) || ss.exclamationToken !== (void 0 !== ks && SB(ks) ? ks : void 0) || ss.type !== os || ss.initializer !== Es ? eE(PC(Cs, ts, ks, os, Es), ss) : ss
```

#### 738. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20069` → after: `L20069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20069) · [Before (L20069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20069)

```diff
-         function vM(ss, Ms, qs, Ps, as, Ys) {
+         function zC(ss, Cs, ts, ks, os, Es) {
```

#### 739. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20071` → after: `L20071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20071) · [Before (L20071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20071)

```diff
-           return bs.modifiers = fY(ss), bs.name = RY(Ms), bs.questionToken = qs, bs.typeParameters = fY(Ps), bs.parameters = fY(as), bs.type = Ys, bs.transformFlags = 1, bs.jsDoc = void 0, bs.locals = void 0, bs.nextContainer = void 0, bs.typeArguments = void 0, bs
+           return Ps.modifiers = QE(ss), Ps.name = JE(Cs), Ps.questionToken = ts, Ps.typeParameters = QE(ks), Ps.parameters = QE(os), Ps.type = Es, Ps.transformFlags = 1, Ps.jsDoc = void 0, Ps.locals = void 0, Ps.nextContainer = void 0, Ps.typeArguments = void 0, Ps
```

#### 740. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20074-L20075` → after: `L20074-L20075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20074-L20075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20074-L20075) · [Before (L20074-L20075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20074-L20075)

```diff
-         function zM(ss, Ms, qs, Ps, as, Ys, bs) {
-           return ss.modifiers !== Ms || ss.name !== qs || ss.questionToken !== Ps || ss.typeParameters !== as || ss.parameters !== Ys || ss.type !== bs ? Es(vM(Ms, qs, Ps, as, Ys, bs), ss) : ss
+         function pC(ss, Cs, ts, ks, os, Es, Ps) {
+           return ss.modifiers !== Cs || ss.name !== ts || ss.questionToken !== ks || ss.typeParameters !== os || ss.parameters !== Es || ss.type !== Ps ? vs(zC(Cs, ts, ks, os, Es, Ps), ss) : ss
```

#### 741. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20078` → after: `L20078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20078) · [Before (L20078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20078)

```diff
-         function XM(ss, Ms, qs, Ps, as, Ys, bs, gs) {
+         function xC(ss, Cs, ts, ks, os, Es, Ps, Os) {
```

#### 742. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20080` → after: `L20080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20080) · [Before (L20080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20080)

```diff
-           if (vs.modifiers = fY(ss), vs.asteriskToken = Ms, vs.name = RY(qs), vs.questionToken = Ps, vs.exclamationToken = void 0, vs.typeParameters = fY(as), vs.parameters = Us(Ys), vs.type = bs, vs.body = gs, vs.body) {
+           if (zs.modifiers = QE(ss), zs.asteriskToken = Cs, zs.name = JE(ts), zs.questionToken = ks, zs.exclamationToken = void 0, zs.typeParameters = QE(os), zs.parameters = Ss(Es), zs.type = Ps, zs.body = Os, zs.body) {
```

#### 743. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20089-L20090` → after: `L20089-L20090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20089-L20090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20089-L20090) · [Before (L20089-L20090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20089-L20090)

```diff
-         function dM(ss, Ms, qs, Ps, as, Ys, bs, gs, vs) {
-           return ss.modifiers !== Ms || ss.asteriskToken !== qs || ss.name !== Ps || ss.questionToken !== as || ss.typeParameters !== Ys || ss.parameters !== bs || ss.type !== gs || ss.body !== vs ? function(ss, Ms) {
+         function DC(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
+           return ss.modifiers !== Cs || ss.asteriskToken !== ts || ss.name !== ks || ss.questionToken !== os || ss.typeParameters !== Es || ss.parameters !== Ps || ss.type !== Os || ss.body !== zs ? function(ss, Cs) {
```

#### 744. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20093` → after: `L20093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20093) · [Before (L20093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20093)

```diff
-           }(XM(Ms, qs, Ps, as, Ys, bs, gs, vs), ss) : ss
+           }(xC(Cs, ts, ks, os, Es, Ps, Os, zs), ss) : ss
```

#### 745. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20113` → after: `L20113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20113) · [Before (L20113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20113)

```diff
-         function JM(ss, Ms, qs, Ps, as) {
+         function TC(ss, Cs, ts, ks, os) {
```

#### 746. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20115` → after: `L20115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20115) · [Before (L20115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20115)

```diff
-           return Ys.modifiers = fY(ss), Ys.name = RY(Ms), Ys.parameters = Us(qs), Ys.type = Ps, Ys.body = as, Ys.body ? Ys.transformFlags = Up(Ys.modifiers) | tp(Ys.name) | Up(Ys.parameters) | Zp(Ys.type) | -67108865 & Zp(Ys.body) | (Ys.type ? 1 : 0) : Ys.transformFlags = 1, Ys.t … [truncated]
+           return Es.modifiers = QE(ss), Es.name = JE(Cs), Es.parameters = Ss(ts), Es.type = ks, Es.body = os, Es.body ? Es.transformFlags = Va(Es.modifiers) | na(Es.name) | Va(Es.parameters) | la(Es.type) | -67108865 & la(Es.body) | (Es.type ? 1 : 0) : Es.transformFlags = 1, Es.t … [truncated]
```

#### 747. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20118-L20119` → after: `L20118-L20119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20118-L20119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20118-L20119) · [Before (L20118-L20119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20118-L20119)

```diff
-         function iM(ss, Ms, qs, Ps, as, Ys) {
-           return ss.modifiers !== Ms || ss.name !== qs || ss.parameters !== Ps || ss.type !== as || ss.body !== Ys ? function(ss, Ms) {
+         function MC(ss, Cs, ts, ks, os, Es) {
+           return ss.modifiers !== Cs || ss.name !== ts || ss.parameters !== ks || ss.type !== os || ss.body !== Es ? function(ss, Cs) {
```

#### 748. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20122` → after: `L20122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20122) · [Before (L20122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20122)

```diff
-           }(JM(Ms, qs, Ps, as, Ys), ss) : ss
+           }(TC(Cs, ts, ks, os, Es), ss) : ss
```

#### 749. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20126-L20127` → after: `L20126-L20127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20126-L20127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20126-L20127) · [Before (L20126-L20127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20126-L20127)

```diff
-           const as = Ws(179);
-           return as.modifiers = fY(ss), as.name = RY(Ms), as.parameters = Us(qs), as.body = Ps, as.body ? as.transformFlags = Up(as.modifiers) | tp(as.name) | Up(as.parameters) | -67108865 & Zp(as.body) | (as.type ? 1 : 0) : as.transformFlags = 1, as.typeArguments = void 0, as.ty … [truncated]
+           const os = ns(179);
+           return os.modifiers = QE(ss), os.name = JE(Cs), os.parameters = Ss(ts), os.body = ks, os.body ? os.transformFlags = Va(os.modifiers) | na(os.name) | Va(os.parameters) | -67108865 & la(os.body) | (os.type ? 1 : 0) : os.transformFlags = 1, os.typeArguments = void 0, os.ty … [truncated]
```

#### 750. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20130-L20131` → after: `L20130-L20131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20130-L20131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20130-L20131) · [Before (L20130-L20131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20130-L20131)

```diff
-         function tM(ss, Ms, qs, Ps, as) {
-           return ss.modifiers !== Ms || ss.name !== qs || ss.parameters !== Ps || ss.body !== as ? function(ss, Ms) {
+         function XC(ss, Cs, ts, ks, os) {
+           return ss.modifiers !== Cs || ss.name !== ts || ss.parameters !== ks || ss.body !== os ? function(ss, Cs) {
```

#### 751. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20134` → after: `L20134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20134) · [Before (L20134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20134)

```diff
-           }(DM(Ms, qs, Ps, as), ss) : ss
+           }(wC(Cs, ts, ks, os), ss) : ss
```

#### 752. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20183-L20184` → after: `L20183-L20184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20183-L20184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20183-L20184) · [Before (L20183-L20184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20183-L20184)

```diff
-           const as = Ws(186);
-           return as.modifiers = fY(ss), as.typeParameters = fY(Ms), as.parameters = fY(qs), as.type = Ps, as.transformFlags = 1, as.jsDoc = void 0, as.locals = void 0, as.nextContainer = void 0, as.typeArguments = void 0, as
+           const os = ns(186);
+           return os.modifiers = QE(ss), os.typeParameters = QE(Cs), os.parameters = QE(ts), os.type = ks, os.transformFlags = 1, os.jsDoc = void 0, os.locals = void 0, os.nextContainer = void 0, os.typeArguments = void 0, os
```

#### 753. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20187-L20188` → after: `L20187-L20188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20187-L20188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20187-L20188) · [Before (L20187-L20188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20187-L20188)

```diff
-         function xM(ss, Ms, qs, Ps, as) {
-           return ss.modifiers !== Ms || ss.typeParameters !== qs || ss.parameters !== Ps || ss.type !== as ? Es(KM(Ms, qs, Ps, as), ss) : ss
+         function RC(ss, Cs, ts, ks, os) {
+           return ss.modifiers !== Cs || ss.typeParameters !== ts || ss.parameters !== ks || ss.type !== os ? vs(BC(Cs, ts, ks, os), ss) : ss
```

#### 754. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20212-L20213` → after: `L20212-L20213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20212-L20213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20212-L20213) · [Before (L20212-L20213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20212-L20213)

```diff
-           const as = Ws(203);
-           return as.dotDotDotToken = ss, as.name = Ms, as.questionToken = qs, as.type = Ps, as.transformFlags = 1, as.jsDoc = void 0, as
+           const os = ns(203);
+           return os.dotDotDotToken = ss, os.name = Cs, os.questionToken = ts, os.type = ks, os.transformFlags = 1, os.jsDoc = void 0, os
```

#### 755. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20235` → after: `L20235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20235) · [Before (L20235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20235)

```diff
-         function hM(ss, Ms, qs, as) {
+         function JC(ss, Cs, ts, os) {
```

#### 756. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20237` → after: `L20237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20237) · [Before (L20237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20237)

```diff
-           return Ys.checkType = Ps().parenthesizeCheckTypeOfConditionalType(ss), Ys.extendsType = Ps().parenthesizeExtendsTypeOfConditionalType(Ms), Ys.trueType = qs, Ys.falseType = as, Ys.transformFlags = 1, Ys.locals = void 0, Ys.nextContainer = void 0, Ys
+           return Es.checkType = ks().parenthesizeCheckTypeOfConditionalType(ss), Es.extendsType = ks().parenthesizeExtendsTypeOfConditionalType(Cs), Es.trueType = ts, Es.falseType = os, Es.transformFlags = 1, Es.locals = void 0, Es.nextContainer = void 0, Es
```

#### 757. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20250` → after: `L20250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20250) · [Before (L20250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20250)

```diff
-         function VM(ss, Ms, qs, as) {
+         function dC(ss, Cs, ts, os) {
```

#### 758. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20253` → after: `L20253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20253) · [Before (L20253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20253)

```diff
-           return bs.argument = ss, bs.attributes = Ms, bs.assertions && bs.assertions.assertClause && bs.attributes && (bs.assertions.assertClause = bs.attributes), bs.qualifier = qs, bs.typeArguments = as && Ps().parenthesizeTypeArguments(as), bs.isTypeOf = Ys, bs.transformFlags … [truncated]
+           return Ps.argument = ss, Ps.attributes = Cs, Ps.assertions && Ps.assertions.assertClause && Ps.attributes && (Ps.assertions.assertClause = Ps.attributes), Ps.qualifier = ts, Ps.typeArguments = os && ks().parenthesizeTypeArguments(os), Ps.isTypeOf = Es, Ps.transformFlags … [truncated]
```

#### 759. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20271` → after: `L20271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20271) · [Before (L20271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20271)

```diff
-         function mM(ss, Ms, qs, Ps, as, Ys) {
+         function jC(ss, Cs, ts, ks, os, Es) {
```

#### 760. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20273` → after: `L20273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20273) · [Before (L20273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20273)

```diff
-           return bs.readonlyToken = ss, bs.typeParameter = Ms, bs.nameType = qs, bs.questionToken = Ps, bs.type = as, bs.members = Ys && Us(Ys), bs.transformFlags = 1, bs.locals = void 0, bs.nextContainer = void 0, bs
+           return Ps.readonlyToken = ss, Ps.typeParameter = Cs, Ps.nameType = ts, Ps.questionToken = ks, Ps.type = os, Ps.members = Es && Ss(Es), Ps.transformFlags = 1, Ps.locals = void 0, Ps.nextContainer = void 0, Ps
```

#### 761. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20292-L20293` → after: `L20292-L20293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20292-L20293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20292-L20293) · [Before (L20292-L20293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20292-L20293)

```diff
-           const as = Ws(209);
-           return as.dotDotDotToken = ss, as.propertyName = RY(Ms), as.name = RY(qs), as.initializer = CY(Ps), as.transformFlags |= Zp(as.dotDotDotToken) | tp(as.propertyName) | tp(as.name) | Zp(as.initializer) | (as.dotDotDotToken ? 32768 : 0) | 1024, as.flowNode = void 0, as
+           const os = ns(209);
+           return os.dotDotDotToken = ss, os.propertyName = JE(Cs), os.name = JE(ts), os.initializer = YE(ks), os.transformFlags |= la(os.dotDotDotToken) | na(os.propertyName) | na(os.name) | la(os.initializer) | (os.dotDotDotToken ? 32768 : 0) | 1024, os.flowNode = void 0, os
```

#### 762. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20298-L20299` → after: `L20298-L20299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20298-L20299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20298-L20299) · [Before (L20298-L20299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20298-L20299)

```diff
-             as = ss && QM(ss),
-             Ys = Us(ss, !(!as || !PI(as)) || void 0);
+             os = ss && nC(ss),
+             Es = Ss(ss, !(!os || !kc(os)) || void 0);
```

#### 763. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20319-L20320` → after: `L20319-L20320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20319-L20320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20319-L20320) · [Before (L20319-L20320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20319-L20320)

```diff
-           const as = gq(Ps().parenthesizeLeftSideOfAccess(ss, !0), Ms, RY(qs));
-           return as.flags |= 64, as.transformFlags |= 32, as
+           const os = Ot(ks().parenthesizeLeftSideOfAccess(ss, !0), Cs, JE(ts));
+           return os.flags |= 64, os.transformFlags |= 32, os
```

#### 764. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20338-L20339` → after: `L20338-L20339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20338-L20339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20338-L20339) · [Before (L20338-L20339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20338-L20339)

```diff
-           const as = oq(Ps().parenthesizeLeftSideOfAccess(ss, !0), Ms, yY(qs));
-           return as.flags |= 64, as.transformFlags |= 32, as
+           const os = qt(ks().parenthesizeLeftSideOfAccess(ss, !0), Cs, IE(ts));
+           return os.flags |= 64, os.transformFlags |= 32, os
```

#### 765. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20347-L20348` → after: `L20347-L20348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20347-L20348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20347-L20348) · [Before (L20347-L20348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20347-L20348)

```diff
-           const as = Ws(214);
-           return as.expression = ss, as.questionDotToken = Ms, as.typeArguments = qs, as.arguments = Ps, as.transformFlags |= Zp(as.expression) | Zp(as.questionDotToken) | Up(as.typeArguments) | Up(as.arguments), as.typeArguments && (as.transformFlags |= 1), hJ(as.expression) &&  … [truncated]
+           const os = ns(214);
+           return os.expression = ss, os.questionDotToken = Cs, os.typeArguments = ts, os.arguments = ks, os.transformFlags |= la(os.expression) | la(os.questionDotToken) | Va(os.typeArguments) | Va(os.arguments), os.typeArguments && (os.transformFlags |= 1), dT(os.expression) &&  … [truncated]
```

#### 766. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20352-L20353` → after: `L20352-L20353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20352-L20353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20352-L20353) · [Before (L20352-L20353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20352-L20353)

```diff
-           const as = Dq(Ps().parenthesizeLeftSideOfAccess(ss, !1), void 0, fY(Ms), Ps().parenthesizeExpressionsOfCommaDelimitedList(Us(qs)));
-           return TK(as.expression) && (as.transformFlags |= 8388608), as
+           const os = wt(ks().parenthesizeLeftSideOfAccess(ss, !1), void 0, QE(Cs), ks().parenthesizeExpressionsOfCommaDelimitedList(Ss(ts)));
+           return WB(os.expression) && (os.transformFlags |= 8388608), os
```

#### 767. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20356-L20357` → after: `L20356-L20357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20356-L20357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20356-L20357) · [Before (L20356-L20357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20356-L20357)

```diff
-         function Uq(ss, Ms, qs, as) {
-           const Ys = Dq(Ps().parenthesizeLeftSideOfAccess(ss, !0), Ms, fY(qs), Ps().parenthesizeExpressionsOfCommaDelimitedList(Us(as)));
+         function ut(ss, Cs, ts, os) {
+           const Es = wt(ks().parenthesizeLeftSideOfAccess(ss, !0), Cs, QE(ts), ks().parenthesizeExpressionsOfCommaDelimitedList(Ss(os)));
```

#### 768. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20361-L20362` → after: `L20361-L20362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20361-L20362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20361-L20362) · [Before (L20361-L20362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20361-L20362)

```diff
-         function Qq(ss, Ms, qs, Ps, as) {
-           return tP.assert(!!(64 & ss.flags), "Cannot update a CallExpression using updateCallChain. Use updateCall instead."), ss.expression !== Ms || ss.questionDotToken !== qs || ss.typeArguments !== Ps || ss.arguments !== as ? hY(Uq(Ms, qs, Ps, as), ss) : ss
+         function nt(ss, Cs, ts, ks, os) {
+           return Sk.assert(!!(64 & ss.flags), "Cannot update a CallExpression using updateCallChain. Use updateCall instead."), ss.expression !== Cs || ss.questionDotToken !== ts || ss.typeArguments !== ks || ss.arguments !== os ? eE(ut(Cs, ts, ks, os), ss) : ss
```

#### 769. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20366-L20367` → after: `L20366-L20367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20366-L20367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20366-L20367) · [Before (L20366-L20367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20366-L20367)

```diff
-           const as = Ws(215);
-           return as.expression = Ps().parenthesizeExpressionOfNew(ss), as.typeArguments = fY(Ms), as.arguments = qs ? Ps().parenthesizeExpressionsOfCommaDelimitedList(qs) : void 0, as.transformFlags |= Zp(as.expression) | Up(as.typeArguments) | Up(as.arguments) | 32, as.typeArgum … [truncated]
+           const os = ns(215);
+           return os.expression = ks().parenthesizeExpressionOfNew(ss), os.typeArguments = QE(Cs), os.arguments = ts ? ks().parenthesizeExpressionsOfCommaDelimitedList(ts) : void 0, os.transformFlags |= la(os.expression) | Va(os.typeArguments) | Va(os.arguments) | 32, os.typeArgum … [truncated]
```

#### 770. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20371-L20372` → after: `L20371-L20372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20371-L20372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20371-L20372) · [Before (L20371-L20372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20371-L20372)

```diff
-           const as = Qs(216);
-           return as.tag = Ps().parenthesizeLeftSideOfAccess(ss, !1), as.typeArguments = fY(Ms), as.template = qs, as.transformFlags |= Zp(as.tag) | Up(as.typeArguments) | Zp(as.template) | 1024, as.typeArguments && (as.transformFlags |= 1), FG(as.template) && (as.transformFlags | … [truncated]
+           const os = us(216);
+           return os.tag = ks().parenthesizeLeftSideOfAccess(ss, !1), os.typeArguments = QE(Cs), os.template = ts, os.transformFlags |= la(os.tag) | Va(os.typeArguments) | la(os.template) | 1024, os.typeArguments && (os.transformFlags |= 1), pA(os.template) && (os.transformFlags | … [truncated]
```

#### 771. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20393` → after: `L20393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20393) · [Before (L20393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20393)

```diff
-         function Kq(ss, Ms, qs, Ps, as, Ys, bs) {
+         function bt(ss, Cs, ts, ks, os, Es, Ps) {
```

#### 772. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20395` → after: `L20395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20395) · [Before (L20395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20395)

```diff
-           gs.modifiers = fY(ss), gs.asteriskToken = Ms, gs.name = RY(qs), gs.typeParameters = fY(Ps), gs.parameters = Us(as), gs.type = Ys, gs.body = bs;
+           Os.modifiers = QE(ss), Os.asteriskToken = Cs, Os.name = JE(ts), Os.typeParameters = QE(ks), Os.parameters = Ss(os), Os.type = Es, Os.body = Ps;
```

#### 773. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20402-L20403` → after: `L20402-L20403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20402-L20403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20402-L20403) · [Before (L20402-L20403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20402-L20403)

```diff
-         function nq(ss, Ms, qs, Ps, as, Ys, bs, gs) {
-           return ss.name !== Ps || ss.modifiers !== Ms || ss.asteriskToken !== qs || ss.typeParameters !== as || ss.parameters !== Ys || ss.type !== bs || ss.body !== gs ? Es(Kq(Ms, qs, Ps, as, Ys, bs, gs), ss) : ss
+         function ct(ss, Cs, ts, ks, os, Es, Ps, Os) {
+           return ss.name !== ks || ss.modifiers !== Cs || ss.asteriskToken !== ts || ss.typeParameters !== os || ss.parameters !== Es || ss.type !== Ps || ss.body !== Os ? vs(bt(Cs, ts, ks, os, Es, Ps, Os), ss) : ss
```

#### 774. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20406` → after: `L20406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20406) · [Before (L20406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20406)

```diff
-         function Iq(ss, Ms, qs, as, Ys, bs) {
+         function Kt(ss, Cs, ts, os, Es, Ps) {
```

#### 775. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20408` → after: `L20408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20408) · [Before (L20408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20408)

```diff
-           gs.modifiers = fY(ss), gs.typeParameters = fY(Ms), gs.parameters = Us(qs), gs.type = as, gs.equalsGreaterThanToken = Ys ?? Rs(39), gs.body = Ps().parenthesizeConciseBodyOfArrowFunction(bs);
+           Os.modifiers = QE(ss), Os.typeParameters = QE(Cs), Os.parameters = Ss(ts), Os.type = os, Os.equalsGreaterThanToken = Es ?? Ws(39), Os.body = ks().parenthesizeConciseBodyOfArrowFunction(Ps);
```

#### 776. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20413-L20414` → after: `L20413-L20414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20413-L20414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20413-L20414) · [Before (L20413-L20414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20413-L20414)

```diff
-         function kq(ss, Ms, qs, Ps, as, Ys, bs) {
-           return ss.modifiers !== Ms || ss.typeParameters !== qs || ss.parameters !== Ps || ss.type !== as || ss.equalsGreaterThanToken !== Ys || ss.body !== bs ? Es(Iq(Ms, qs, Ps, as, Ys, bs), ss) : ss
+         function Rt(ss, Cs, ts, ks, os, Es, Ps) {
+           return ss.modifiers !== Cs || ss.typeParameters !== ts || ss.parameters !== ks || ss.type !== os || ss.equalsGreaterThanToken !== Es || ss.body !== Ps ? vs(Kt(Cs, ts, ks, os, Es, Ps), ss) : ss
```

#### 777. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20448` → after: `L20448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20448) · [Before (L20448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20448)

```diff
-           const as = Ws(227),
+           const os = ns(227),
```

#### 778. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20452` → after: `L20452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20452) · [Before (L20452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20452)

```diff
-           return as.left = Ps().parenthesizeLeftSideOfBinary(gs, ss), as.operatorToken = Ys, as.right = Ps().parenthesizeRightSideOfBinary(gs, as.left, qs), as.transformFlags |= Zp(as.left) | Zp(as.operatorToken) | Zp(as.right), 61 === gs ? as.transformFlags |= 32 : 64 === gs ? I … [truncated]
+           return os.left = ks().parenthesizeLeftSideOfBinary(Os, ss), os.operatorToken = Es, os.right = ks().parenthesizeRightSideOfBinary(Os, os.left, ts), os.transformFlags |= la(os.left) | la(os.operatorToken) | la(os.right), 61 === Os ? os.transformFlags |= 32 : 64 === Os ? K … [truncated]
```

#### 779. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20459` → after: `L20459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20459) · [Before (L20459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20459)

```diff
-         function Cq(ss, Ms, qs, as, Ys) {
+         function Qt(ss, Cs, ts, os, Es) {
```

#### 780. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20461` → after: `L20461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20461) · [Before (L20461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20461)

```diff
-           return bs.condition = Ps().parenthesizeConditionOfConditionalExpression(ss), bs.questionToken = Ms ?? Rs(58), bs.whenTrue = Ps().parenthesizeBranchOfConditionalExpression(qs), bs.colonToken = as ?? Rs(59), bs.whenFalse = Ps().parenthesizeBranchOfConditionalExpression(Ys … [truncated]
+           return Ps.condition = ks().parenthesizeConditionOfConditionalExpression(ss), Ps.questionToken = Cs ?? Ws(58), Ps.whenTrue = ks().parenthesizeBranchOfConditionalExpression(ts), Ps.colonToken = os ?? Ws(59), Ps.whenFalse = ks().parenthesizeBranchOfConditionalExpression(Es … [truncated]
```

#### 781. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20470-L20471` → after: `L20470-L20471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20470-L20471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20470-L20471) · [Before (L20470-L20471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20470-L20471)

```diff
-           let Ps, as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-           if (tP.assert(!(-7177 & as), "Unsupported template flags."), void 0 !== qs && qs !== Ms && (Ps = function(ss, Ms) {
+           let ks, os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+           if (Sk.assert(!(-7177 & os), "Unsupported template flags."), void 0 !== ts && ts !== Cs && (ks = function(ss, Cs) {
```

#### 782. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20512-L20513` → after: `L20512-L20513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20512-L20513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20512-L20513) · [Before (L20512-L20513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20512-L20513)

```diff
-           const as = Ws(ss);
-           return as.text = Ms, as.rawText = qs, as.templateFlags = 7176 & Ps, as.transformFlags = Nq(as.templateFlags), as
+           const os = ns(ss);
+           return os.text = Cs, os.rawText = ts, os.templateFlags = 7176 & ks, os.transformFlags = Yt(os.templateFlags), os
```

#### 783. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20518-L20519` → after: `L20518-L20519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20518-L20519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20518-L20519) · [Before (L20518-L20519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20518-L20519)

```diff
-             const as = fs(ss);
-             return as.text = Ms, as.rawText = qs, as.templateFlags = 7176 & Ps, as.transformFlags = Nq(as.templateFlags), as
+             const os = ys(ss);
+             return os.text = Cs, os.rawText = ts, os.templateFlags = 7176 & ks, os.transformFlags = Yt(os.templateFlags), os
```

#### 784. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20534` → after: `L20534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20534) · [Before (L20534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20534)

```diff
-         function jq(ss, Ms, qs, Ps, as) {
+         function jt(ss, Cs, ts, ks, os) {
```

#### 785. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20536` → after: `L20536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20536) · [Before (L20536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20536)

```diff
-           return Ys.modifiers = fY(ss), Ys.name = RY(Ms), Ys.typeParameters = fY(qs), Ys.heritageClauses = fY(Ps), Ys.members = Us(as), Ys.transformFlags |= Up(Ys.modifiers) | tp(Ys.name) | Up(Ys.typeParameters) | Up(Ys.heritageClauses) | Up(Ys.members) | (Ys.typeParameters ? 1 : … [truncated]
+           return Es.modifiers = QE(ss), Es.name = JE(Cs), Es.typeParameters = QE(ts), Es.heritageClauses = QE(ks), Es.members = Ss(os), Es.transformFlags |= Va(Es.modifiers) | na(Es.name) | Va(Es.typeParameters) | Va(Es.heritageClauses) | Va(Es.members) | (Es.typeParameters ? 1 : … [truncated]
```

#### 786. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20539-L20540` → after: `L20539-L20540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20539-L20540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20539-L20540) · [Before (L20539-L20540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20539-L20540)

```diff
-         function mq(ss, Ms, qs, Ps, as, Ys) {
-           return ss.modifiers !== Ms || ss.name !== qs || ss.typeParameters !== Ps || ss.heritageClauses !== as || ss.members !== Ys ? hY(jq(Ms, qs, Ps, as, Ys), ss) : ss
+         function sk(ss, Cs, ts, ks, os, Es) {
+           return ss.modifiers !== Cs || ss.name !== ts || ss.typeParameters !== ks || ss.heritageClauses !== os || ss.members !== Es ? eE(jt(Cs, ts, ks, os, Es), ss) : ss
```

#### 787. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20648-L20649` → after: `L20648-L20649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20648-L20649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20648-L20649) · [Before (L20648-L20649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20648-L20649)

```diff
-           const as = Qs(249);
-           return as.initializer = ss, as.condition = Ms, as.incrementor = qs, as.statement = eY(Ps), as.transformFlags |= Zp(as.initializer) | Zp(as.condition) | Zp(as.incrementor) | Zp(as.statement), as.jsDoc = void 0, as.locals = void 0, as.nextContainer = void 0, as.flowNode = … [truncated]
+           const os = us(249);
+           return os.initializer = ss, os.condition = Cs, os.incrementor = ts, os.statement = dE(ks), os.transformFlags |= la(os.initializer) | la(os.condition) | la(os.incrementor) | la(os.statement), os.jsDoc = void 0, os.locals = void 0, os.nextContainer = void 0, os.flowNode = … [truncated]
```

#### 788. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20657` → after: `L20657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20657) · [Before (L20657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20657)

```diff
-         function WP(ss, Ms, qs, as) {
+         function Vk(ss, Cs, ts, os) {
```

#### 789. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20659` → after: `L20659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20659) · [Before (L20659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20659)

```diff
-           return Ys.awaitModifier = ss, Ys.initializer = Ms, Ys.expression = Ps().parenthesizeExpressionForDisallowedComma(qs), Ys.statement = eY(as), Ys.transformFlags |= Zp(Ys.awaitModifier) | Zp(Ys.initializer) | Zp(Ys.expression) | Zp(Ys.statement) | 1024, ss && (Ys.transform … [truncated]
+           return Es.awaitModifier = ss, Es.initializer = Cs, Es.expression = ks().parenthesizeExpressionForDisallowedComma(ts), Es.statement = dE(os), Es.transformFlags |= la(Es.awaitModifier) | la(Es.initializer) | la(Es.expression) | la(Es.statement) | 1024, ss && (Es.transform … [truncated]
```

#### 790. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20707-L20708` → after: `L20707-L20708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20707-L20708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20707-L20708) · [Before (L20707-L20708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20707-L20708)

```diff
-           const as = Ws(261);
-           return as.name = RY(ss), as.exclamationToken = Ms, as.type = qs, as.initializer = CY(Ps), as.transformFlags |= tp(as.name) | Zp(as.initializer) | (as.exclamationToken ?? as.type ? 1 : 0), as.jsDoc = void 0, as
+           const os = ns(261);
+           return os.name = JE(ss), os.exclamationToken = Cs, os.type = ts, os.initializer = YE(ks), os.transformFlags |= na(os.name) | la(os.initializer) | (os.exclamationToken ?? os.type ? 1 : 0), os.jsDoc = void 0, os
```

#### 791. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20717` → after: `L20717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20717) · [Before (L20717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20717)

```diff
-         function TP(ss, Ms, qs, Ps, as, Ys, bs) {
+         function yk(ss, Cs, ts, ks, os, Es, Ps) {
```

#### 792. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20719` → after: `L20719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20719) · [Before (L20719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20719)

```diff
-           if (gs.modifiers = fY(ss), gs.asteriskToken = Ms, gs.name = RY(qs), gs.typeParameters = fY(Ps), gs.parameters = Us(as), gs.type = Ys, gs.body = bs, !gs.body || 128 & hZ(gs.modifiers)) gs.transformFlags = 1;
+           if (Os.modifiers = QE(ss), Os.asteriskToken = Cs, Os.name = JE(ts), Os.typeParameters = QE(ks), Os.parameters = Ss(os), Os.type = Es, Os.body = Ps, !Os.body || 128 & IS(Os.modifiers)) Os.transformFlags = 1;
```

#### 793. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20729-L20730` → after: `L20729-L20730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20729-L20730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20729-L20730) · [Before (L20729-L20730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20729-L20730)

```diff
-         function lP(ss, Ms, qs, Ps, as, Ys, bs, gs) {
-           return ss.modifiers !== Ms || ss.asteriskToken !== qs || ss.name !== Ps || ss.typeParameters !== as || ss.parameters !== Ys || ss.type !== bs || ss.body !== gs ? function(ss, Ms) {
+         function Wk(ss, Cs, ts, ks, os, Es, Ps, Os) {
+           return ss.modifiers !== Cs || ss.asteriskToken !== ts || ss.name !== ks || ss.typeParameters !== os || ss.parameters !== Es || ss.type !== Ps || ss.body !== Os ? function(ss, Cs) {
```

#### 794. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20733` → after: `L20733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20733) · [Before (L20733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20733)

```diff
-           }(TP(Ms, qs, Ps, as, Ys, bs, gs), ss) : ss
+           }(yk(Cs, ts, ks, os, Es, Ps, Os), ss) : ss
```

#### 795. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20736` → after: `L20736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20736) · [Before (L20736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20736)

```diff
-         function AP(ss, Ms, qs, Ps, as) {
+         function ik(ss, Cs, ts, ks, os) {
```

#### 796. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20738` → after: `L20738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20738) · [Before (L20738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20738)

```diff
-           return Ys.modifiers = fY(ss), Ys.name = RY(Ms), Ys.typeParameters = fY(qs), Ys.heritageClauses = fY(Ps), Ys.members = Us(as), 128 & hZ(Ys.modifiers) ? Ys.transformFlags = 1 : (Ys.transformFlags |= Up(Ys.modifiers) | tp(Ys.name) | Up(Ys.typeParameters) | Up(Ys.heritageCl … [truncated]
+           return Es.modifiers = QE(ss), Es.name = JE(Cs), Es.typeParameters = QE(ts), Es.heritageClauses = QE(ks), Es.members = Ss(os), 128 & IS(Es.modifiers) ? Es.transformFlags = 1 : (Es.transformFlags |= Va(Es.modifiers) | na(Es.name) | Va(Es.typeParameters) | Va(Es.heritageCl … [truncated]
```

#### 797. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20741-L20742` → after: `L20741-L20742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20741-L20742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20741-L20742) · [Before (L20741-L20742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20741-L20742)

```diff
-         function fP(ss, Ms, qs, Ps, as, Ys) {
-           return ss.modifiers !== Ms || ss.name !== qs || ss.typeParameters !== Ps || ss.heritageClauses !== as || ss.members !== Ys ? hY(AP(Ms, qs, Ps, as, Ys), ss) : ss
+         function rk(ss, Cs, ts, ks, os, Es) {
+           return ss.modifiers !== Cs || ss.name !== ts || ss.typeParameters !== ks || ss.heritageClauses !== os || ss.members !== Es ? eE(ik(Cs, ts, ks, os, Es), ss) : ss
```

#### 798. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20745` → after: `L20745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20745) · [Before (L20745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20745)

```diff
-         function RP(ss, Ms, qs, Ps, as) {
+         function Zk(ss, Cs, ts, ks, os) {
```

#### 799. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20747` → after: `L20747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20747) · [Before (L20747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20747)

```diff
-           return Ys.modifiers = fY(ss), Ys.name = RY(Ms), Ys.typeParameters = fY(qs), Ys.heritageClauses = fY(Ps), Ys.members = Us(as), Ys.transformFlags = 1, Ys.jsDoc = void 0, Ys
+           return Es.modifiers = QE(ss), Es.name = JE(Cs), Es.typeParameters = QE(ts), Es.heritageClauses = QE(ks), Es.members = Ss(os), Es.transformFlags = 1, Es.jsDoc = void 0, Es
```

#### 800. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20750-L20751` → after: `L20750-L20751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20750-L20751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20750-L20751) · [Before (L20750-L20751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20750-L20751)

```diff
-         function yP(ss, Ms, qs, Ps, as, Ys) {
-           return ss.modifiers !== Ms || ss.name !== qs || ss.typeParameters !== Ps || ss.heritageClauses !== as || ss.members !== Ys ? hY(RP(Ms, qs, Ps, as, Ys), ss) : ss
+         function Qk(ss, Cs, ts, ks, os, Es) {
+           return ss.modifiers !== Cs || ss.name !== ts || ss.typeParameters !== ks || ss.heritageClauses !== os || ss.members !== Es ? eE(Zk(Cs, ts, ks, os, Es), ss) : ss
```

#### 801. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20755-L20756` → after: `L20755-L20756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20755-L20756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20755-L20756) · [Before (L20755-L20756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20755-L20756)

```diff
-           const as = Ws(266);
-           return as.modifiers = fY(ss), as.name = RY(Ms), as.typeParameters = fY(qs), as.type = Ps, as.transformFlags = 1, as.jsDoc = void 0, as.locals = void 0, as.nextContainer = void 0, as
+           const os = ns(266);
+           return os.modifiers = QE(ss), os.name = JE(Cs), os.typeParameters = QE(ts), os.type = ks, os.transformFlags = 1, os.jsDoc = void 0, os.locals = void 0, os.nextContainer = void 0, os
```

#### 802. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20759-L20760` → after: `L20759-L20760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20759-L20760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20759-L20760) · [Before (L20759-L20760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20759-L20760)

```diff
-         function eP(ss, Ms, qs, Ps, as) {
-           return ss.modifiers !== Ms || ss.name !== qs || ss.typeParameters !== Ps || ss.type !== as ? hY(CP(Ms, qs, Ps, as), ss) : ss
+         function Ik(ss, Cs, ts, ks, os) {
+           return ss.modifiers !== Cs || ss.name !== ts || ss.typeParameters !== ks || ss.type !== os ? eE(Jk(Cs, ts, ks, os), ss) : ss
```

#### 803. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20774-L20775` → after: `L20774-L20775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20774-L20775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20774-L20775) · [Before (L20774-L20775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20774-L20775)

```diff
-           const as = Ws(268);
-           return as.modifiers = fY(ss), as.flags |= 2088 & Ps, as.name = Ms, as.body = qs, 128 & hZ(as.modifiers) ? as.transformFlags = 1 : as.transformFlags |= Up(as.modifiers) | Zp(as.name) | Zp(as.body) | 1, as.transformFlags &= -67108865, as.jsDoc = void 0, as.locals = void 0 … [truncated]
+           const os = ns(268);
+           return os.modifiers = QE(ss), os.flags |= 2088 & ks, os.name = Cs, os.body = ts, 128 & IS(os.modifiers) ? os.transformFlags = 1 : os.transformFlags |= Va(os.modifiers) | la(os.name) | la(os.body) | 1, os.transformFlags &= -67108865, os.jsDoc = void 0, os.locals = void 0 … [truncated]
```

#### 804. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20798-L20799` → after: `L20798-L20799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20798-L20799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20798-L20799) · [Before (L20798-L20799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20798-L20799)

```diff
-           const as = Ws(272);
-           return as.modifiers = fY(ss), as.name = RY(qs), as.isTypeOnly = Ms, as.moduleReference = Ps, as.transformFlags |= Up(as.modifiers) | Gp(as.name) | Zp(as.moduleReference), dk(as.moduleReference) || (as.transformFlags |= 1), as.transformFlags &= -67108865, as.jsDoc = void … [truncated]
+           const os = ns(272);
+           return os.modifiers = QE(ss), os.name = JE(ts), os.isTypeOnly = Cs, os.moduleReference = ks, os.transformFlags |= Va(os.modifiers) | va(os.name) | la(os.moduleReference), DK(os.moduleReference) || (os.transformFlags |= 1), os.transformFlags &= -67108865, os.jsDoc = void … [truncated]
```

#### 805. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20802-L20803` → after: `L20802-L20803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20802-L20803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20802-L20803) · [Before (L20802-L20803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20802-L20803)

```diff
-         function sa(ss, Ms, qs, Ps, as) {
-           return ss.modifiers !== Ms || ss.isTypeOnly !== qs || ss.name !== Ps || ss.moduleReference !== as ? hY(mP(Ms, qs, Ps, as), ss) : ss
+         function to(ss, Cs, ts, ks, os) {
+           return ss.modifiers !== Cs || ss.isTypeOnly !== ts || ss.name !== ks || ss.moduleReference !== os ? eE(Co(Cs, ts, ks, os), ss) : ss
```

#### 806. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20807-L20808` → after: `L20807-L20808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20807-L20808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20807-L20808) · [Before (L20807-L20808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20807-L20808)

```diff
-           const as = Qs(273);
-           return as.modifiers = fY(ss), as.importClause = Ms, as.moduleSpecifier = qs, as.attributes = as.assertClause = Ps, as.transformFlags |= Zp(as.importClause) | Zp(as.moduleSpecifier), as.transformFlags &= -67108865, as.jsDoc = void 0, as
+           const os = us(273);
+           return os.modifiers = QE(ss), os.importClause = Cs, os.moduleSpecifier = ts, os.attributes = os.assertClause = ks, os.transformFlags |= la(os.importClause) | la(os.moduleSpecifier), os.transformFlags &= -67108865, os.jsDoc = void 0, os
```

#### 807. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20811-L20812` → after: `L20811-L20812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20811-L20812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20811-L20812) · [Before (L20811-L20812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20811-L20812)

```diff
-         function qa(ss, Ms, qs, Ps, as) {
-           return ss.modifiers !== Ms || ss.importClause !== qs || ss.moduleSpecifier !== Ps || ss.attributes !== as ? hY(Ma(Ms, qs, Ps, as), ss) : ss
+         function oo(ss, Cs, ts, ks, os) {
+           return ss.modifiers !== Cs || ss.importClause !== ts || ss.moduleSpecifier !== ks || ss.attributes !== os ? eE(ko(Cs, ts, ks, os), ss) : ss
```

#### 808. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20866-L20867` → after: `L20866-L20867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20866-L20867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20866-L20867) · [Before (L20866-L20867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20866-L20867)

```diff
-           const as = Ws(278);
-           return as.modifiers = fY(ss), as.isExportEquals = Ms, as.expression = Ms ? Ps().parenthesizeRightSideOfBinary(64, void 0, qs) : Ps().parenthesizeExpressionOfExportDefault(qs), as.transformFlags |= Up(as.modifiers) | Zp(as.expression), as.transformFlags &= -67108865, as. … [truncated]
+           const os = ns(278);
+           return os.modifiers = QE(ss), os.isExportEquals = Cs, os.expression = Cs ? ks().parenthesizeRightSideOfBinary(64, void 0, ts) : ks().parenthesizeExpressionOfExportDefault(ts), os.transformFlags |= Va(os.modifiers) | la(os.expression), os.transformFlags &= -67108865, os. … [truncated]
```

#### 809. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20874` → after: `L20874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20874) · [Before (L20874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20874)

```diff
-         function Oa(ss, Ms, qs, Ps, as) {
+         function Mo(ss, Cs, ts, ks, os) {
```

#### 810. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20876` → after: `L20876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20876) · [Before (L20876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20876)

```diff
-           return Ys.modifiers = fY(ss), Ys.isTypeOnly = Ms, Ys.exportClause = qs, Ys.moduleSpecifier = Ps, Ys.attributes = Ys.assertClause = as, Ys.transformFlags |= Up(Ys.modifiers) | Zp(Ys.exportClause) | Zp(Ys.moduleSpecifier), Ys.transformFlags &= -67108865, Ys.jsDoc = void 0 … [truncated]
+           return Es.modifiers = QE(ss), Es.isTypeOnly = Cs, Es.exportClause = ts, Es.moduleSpecifier = ks, Es.attributes = Es.assertClause = os, Es.transformFlags |= Va(Es.modifiers) | la(Es.exportClause) | la(Es.moduleSpecifier), Es.transformFlags &= -67108865, Es.jsDoc = void 0 … [truncated]
```

#### 811. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20879-L20880` → after: `L20879-L20880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20879-L20880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20879-L20880) · [Before (L20879-L20880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20879-L20880)

```diff
-         function Ja(ss, Ms, qs, Ps, as, Ys) {
-           return ss.modifiers !== Ms || ss.isTypeOnly !== qs || ss.exportClause !== Ps || ss.moduleSpecifier !== as || ss.attributes !== Ys ? function(ss, Ms) {
+         function wo(ss, Cs, ts, ks, os, Es) {
+           return ss.modifiers !== Cs || ss.isTypeOnly !== ts || ss.exportClause !== ks || ss.moduleSpecifier !== os || ss.attributes !== Es ? function(ss, Cs) {
```

#### 812. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20883` → after: `L20883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20883) · [Before (L20883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20883)

```diff
-           }(Oa(Ms, qs, Ps, as, Ys), ss) : ss
+           }(Mo(Cs, ts, ks, os, Es), ss) : ss
```

#### 813. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20903-L20904` → after: `L20903-L20904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20903-L20904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20903-L20904) · [Before (L20903-L20904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20903-L20904)

```diff
-           const as = Za(ss, qs ? Ms && Ps().parenthesizeNonArrayTypeOfPostfixType(Ms) : Ms);
-           return as.postfix = qs, as
+           const os = no(ss, ts ? Cs && ks().parenthesizeNonArrayTypeOfPostfixType(Cs) : Cs);
+           return os.postfix = ts, os
```

#### 814. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20949-L20950` → after: `L20949-L20950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20949-L20950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20949-L20950) · [Before (L20949-L20950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20949-L20950)

```diff
-           const as = Sa(346, ss ?? ks("template"), Ps);
-           return as.constraint = Ms, as.typeParameters = Us(qs), as
+           const os = Bo(346, ss ?? cs("template"), ks);
+           return os.constraint = Cs, os.typeParameters = Ss(ts), os
```

#### 815. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20954-L20955` → after: `L20954-L20955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20954-L20955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20954-L20955) · [Before (L20954-L20955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20954-L20955)

```diff
-           const as = pa(347, ss ?? ks("typedef"), Ps);
-           return as.typeExpression = Ms, as.fullName = qs, as.name = GL(qs), as.locals = void 0, as.nextContainer = void 0, as
+           const os = bo(347, ss ?? cs("typedef"), ks);
+           return os.typeExpression = Cs, os.fullName = ts, os.name = XL(ts), os.locals = void 0, os.nextContainer = void 0, os
```

#### 816. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20958` → after: `L20958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20958) · [Before (L20958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20958)

```diff
-         function na(ss, Ms, qs, Ps, as, Ys) {
+         function Ro(ss, Cs, ts, ks, os, Es) {
```

#### 817. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20960` → after: `L20960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20960) · [Before (L20960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20960)

```diff
-           return bs.typeExpression = Ps, bs.name = Ms, bs.isNameFirst = !!as, bs.isBracketed = qs, bs
+           return Ps.typeExpression = ks, Ps.name = Cs, Ps.isNameFirst = !!os, Ps.isBracketed = ts, Ps
```

#### 818. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20963` → after: `L20963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20963) · [Before (L20963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20963)

```diff
-         function Ia(ss, Ms, qs, Ps, as, Ys) {
+         function Lo(ss, Cs, ts, ks, os, Es) {
```

#### 819. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20965` → after: `L20965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20965) · [Before (L20965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20965)

```diff
-           return bs.typeExpression = Ps, bs.name = Ms, bs.isNameFirst = !!as, bs.isBracketed = qs, bs
+           return Ps.typeExpression = ks, Ps.name = Cs, Ps.isNameFirst = !!os, Ps.isBracketed = ts, Ps
```

#### 820. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L20969-L20970` → after: `L20969-L20970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR20969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L20969-L20970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L20969-L20970) · [Before (L20969-L20970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L20969-L20970)

```diff
-           const as = pa(339, ss ?? ks("callback"), Ps);
-           return as.typeExpression = Ms, as.fullName = qs, as.name = GL(qs), as.locals = void 0, as.nextContainer = void 0, as
+           const os = bo(339, ss ?? cs("callback"), ks);
+           return os.typeExpression = Cs, os.fullName = ts, os.name = XL(ts), os.locals = void 0, os.nextContainer = void 0, os
```

#### 821. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21023-L21024` → after: `L21023-L21024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21023-L21024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21023-L21024) · [Before (L21023-L21024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21023-L21024)

```diff
-           const as = Sa(ss, Ms ?? ks(ip(ss)), Ps);
-           return as.typeExpression = qs, as
+           const os = Bo(ss, Cs ?? cs(Sa(ss)), ks);
+           return os.typeExpression = ts, os
```

#### 822. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21036-L21038` → after: `L21036-L21038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21036-L21038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21036-L21038) · [Before (L21036-L21038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21036-L21038)

```diff
-         function Va(ss, Ms, qs, Ps, as) {
-           const Ys = Sa(352, ss ?? ks("import"), as);
-           return Ys.importClause = Ms, Ys.moduleSpecifier = qs, Ys.attributes = Ps, Ys.comment = as, Ys
+         function jo(ss, Cs, ts, ks, os) {
+           const Es = Bo(352, ss ?? cs("import"), os);
+           return Es.importClause = Cs, Es.moduleSpecifier = ts, Es.attributes = ks, Es.comment = os, Es
```

#### 823. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21301-L21304` → after: `L21301-L21304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21301-L21304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21301-L21304) · [Before (L21301-L21304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21301-L21304)

```diff
-           const as = (arguments.length > 4 ? arguments[4] : void 0) ? ss && NF(ss) : uF(ss);
-           if (as && QK(as) && !JX(as)) {
-             const ss = Tc(PT(cY(as), as), as.parent);
-             return Ps |= xB(as), qs || (Ps |= 96), Ms || (Ps |= 3072), Ps && kp(ss, Ps), ss
+           const os = (arguments.length > 4 ? arguments[4] : void 0) ? ss && Nh(ss) : mh(ss);
+           if (os && VB(os) && !Sx(os)) {
+             const ss = iV(tg(BE(os), os), os.parent);
+             return ks |= gf(os), ts || (ks |= 96), Cs || (ks |= 3072), ks && Ua(ss, ks), ss
```

#### 824. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21314-L21315` → after: `L21314-L21315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21314-L21315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21314-L21315) · [Before (L21314-L21315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21314-L21315)

```diff
-           const as = vq(ss, Vt(Ms) ? Ms : cY(Ms));
-           PT(as, Ms);
+           const os = zt(ss, eX(Cs) ? Cs : BE(Cs));
+           tg(os, Cs);
```

#### 825. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21317` → after: `L21317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21317) · [Before (L21317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21317)

```diff
-           return Ps || (Ys |= 96), qs || (Ys |= 3072), Ys && kp(as, Ys), as
+           return ks || (Es |= 96), ts || (Es |= 3072), Es && Ua(os, Es), os
```

#### 826. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21321` → after: `L21321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21321) · [Before (L21321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21321)

```diff
-           return bL(iP(Hs("use strict")))
+           return EL(Xk(as("use strict")))
```

#### 827. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21328` → after: `L21328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21328) · [Before (L21328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21328)

```diff
-           let as = !1;
+           let os = !1;
```

#### 828. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21333` → after: `L21333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21333) · [Before (L21333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21333)

```diff
-             bK((bs = Ps).expression) && "use strict" === bs.expression.text && (as = !0), Ms.push(Ps), qs++
+             hB((Ps = ks).expression) && "use strict" === Ps.expression.text && (os = !0), Cs.push(ks), ts++
```

#### 829. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21336` → after: `L21336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21336) · [Before (L21336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21336)

```diff
-           return Ps && !as && Ms.push(LY()), qs
+           return ks && !os && Cs.push(WE()), ts
```

#### 830. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21340` → after: `L21340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21340) · [Before (L21340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21340)

```diff
-           let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : dq;
+           let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Dt;
```

#### 831. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21344` → after: `L21344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21344) · [Before (L21344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21344)

```diff
-             if (!(2097152 & xB(Ys) && as(Ys))) break;
+             if (!(2097152 & gf(Es) && os(Es))) break;
```

#### 832. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21365` → after: `L21365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21365) · [Before (L21365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21365)

```diff
-           return "string" === typeof ss ? Hs(ss) : "number" === typeof ss ? cs(ss) : "boolean" === typeof ss ? ss ? es() : hs() : ss
+           return "string" === typeof ss ? as(ss) : "number" === typeof ss ? ls(ss) : "boolean" === typeof ss ? ss ? Zs() : Qs() : ss
```

#### 833. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21424` → after: `L21424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21424) · [Before (L21424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21424)

```diff
-             return tP.fail(`Unsupported kind: ${tP.formatSyntaxKind(ss)}`)
+             return Sk.fail(`Unsupported kind: ${Sk.formatSyntaxKind(ss)}`)
```

#### 834. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21540` → after: `L21540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21540) · [Before (L21540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21540)

```diff
-               leadingComments: as,
+               leadingComments: os,
```

#### 835. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21555` → after: `L21555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21555) · [Before (L21555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21555)

```diff
-             as && (Ms.leadingComments = dM(as.slice(), Ms.leadingComments));
+             os && (Cs.leadingComments = DC(os.slice(), Cs.leadingComments));
```

#### 836. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21595` → after: `L21595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21595) · [Before (L21595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21595)

```diff
-           for (const as of Ps) as.emitNode = void 0
+           for (const os of ks) os.emitNode = void 0
```

#### 837. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21737-L21738` → after: `L21737-L21738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21737-L21738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21737-L21738) · [Before (L21737-L21738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21737-L21738)

```diff
-           as = Ps && Ps.helpers;
-         if (!Vs(as)) return;
+           os = ks && ks.helpers;
+         if (!ds(os)) return;
```

#### 838. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21741-L21743` → after: `L21741-L21743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21741-L21743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21741-L21743) · [Before (L21741-L21743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21741-L21743)

```diff
-         for (let gs = 0; gs < as.length; gs++) {
-           const ss = as[gs];
-           qs(ss) ? (bs++, Ys.helpers = BM(Ys.helpers, ss)) : bs > 0 && (as[gs - bs] = ss)
+         for (let Os = 0; Os < os.length; Os++) {
+           const ss = os[Os];
+           ts(ss) ? (Ps++, Es.helpers = fC(Es.helpers, ss)) : Ps > 0 && (os[Os - Ps] = ss)
```

#### 839. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21745` → after: `L21745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21745) · [Before (L21745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21745)

```diff
-         bs > 0 && (as.length -= bs)
+         Ps > 0 && (os.length -= Ps)
```

#### 840. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21803` → after: `L21803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21803) · [Before (L21803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21803)

```diff
-           getUnscopedHelperName: as,
+           getUnscopedHelperName: os,
```

#### 841. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21808` → after: `L21808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21808) · [Before (L21808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21808)

```diff
-             return Ms.createCallExpression(as("__decorate"), void 0, gs)
+             return Cs.createCallExpression(os("__decorate"), void 0, Os)
```

#### 842. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21811` → after: `L21811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21811) · [Before (L21811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21811)

```diff
-             return ss.requestEmitHelper(WH), Ms.createCallExpression(as("__metadata"), void 0, [Ms.createStringLiteral(qs), Ps])
+             return ss.requestEmitHelper(GF), Cs.createCallExpression(os("__metadata"), void 0, [Cs.createStringLiteral(ts), ks])
```

#### 843. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21814` → after: `L21814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21814) · [Before (L21814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21814)

```diff
-             return ss.requestEmitHelper(EH), PT(Ms.createCallExpression(as("__param"), void 0, [Ms.createNumericLiteral(Ps + ""), qs]), Ys)
+             return ss.requestEmitHelper(aF), tg(Cs.createCallExpression(os("__param"), void 0, [Cs.createNumericLiteral(ks + ""), ts]), Es)
```

#### 844. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21817` → after: `L21817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21817) · [Before (L21817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21817)

```diff
-             return ss.requestEmitHelper(cH), Ms.createCallExpression(as("__esDecorate"), void 0, [qs ?? Ms.createNull(), Ps ?? Ms.createNull(), Ys, bs(gs), vs, Fs])
+             return ss.requestEmitHelper(FF), Cs.createCallExpression(os("__esDecorate"), void 0, [ts ?? Cs.createNull(), ks ?? Cs.createNull(), Es, Ps(Os), zs, hs])
```

#### 845. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21820` → after: `L21820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21820) · [Before (L21820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21820)

```diff
-             return ss.requestEmitHelper(SH), Ms.createCallExpression(as("__runInitializers"), void 0, Ys ? [qs, Ps, Ys] : [qs, Ps])
+             return ss.requestEmitHelper(BF), Cs.createCallExpression(os("__runInitializers"), void 0, Es ? [ts, ks, Es] : [ts, ks])
```

#### 846. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21824` → after: `L21824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21824) · [Before (L21824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21824)

```diff
-             return ss.requestEmitHelper(pH), Ms.createCallExpression(as("__assign"), void 0, qs)
+             return ss.requestEmitHelper(bF), Cs.createCallExpression(os("__assign"), void 0, ts)
```

#### 847. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21827` → after: `L21827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21827) · [Before (L21827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21827)

```diff
-             return ss.requestEmitHelper(HH), Ms.createCallExpression(as("__await"), void 0, [qs])
+             return ss.requestEmitHelper(cF), Cs.createCallExpression(os("__await"), void 0, [ts])
```

#### 848. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21830` → after: `L21830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21830) · [Before (L21830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21830)

```diff
-             return ss.requestEmitHelper(HH), ss.requestEmitHelper(KH), (qs.emitNode || (qs.emitNode = {})).flags |= 1572864, Ms.createCallExpression(as("__asyncGenerator"), void 0, [Ps ? Ms.createThis() : Ms.createVoidZero(), Ms.createIdentifier("arguments"), qs])
+             return ss.requestEmitHelper(cF), ss.requestEmitHelper(KF), (ts.emitNode || (ts.emitNode = {})).flags |= 1572864, Cs.createCallExpression(os("__asyncGenerator"), void 0, [ks ? Cs.createThis() : Cs.createVoidZero(), Cs.createIdentifier("arguments"), ts])
```

#### 849. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21833` → after: `L21833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21833) · [Before (L21833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21833)

```diff
-             return ss.requestEmitHelper(HH), ss.requestEmitHelper(nH), Ms.createCallExpression(as("__asyncDelegator"), void 0, [qs])
+             return ss.requestEmitHelper(cF), ss.requestEmitHelper(RF), Cs.createCallExpression(os("__asyncDelegator"), void 0, [ts])
```

#### 850. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21836` → after: `L21836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21836) · [Before (L21836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21836)

```diff
-             return ss.requestEmitHelper(IH), Ms.createCallExpression(as("__asyncValues"), void 0, [qs])
+             return ss.requestEmitHelper(LF), Cs.createCallExpression(os("__asyncValues"), void 0, [ts])
```

#### 851. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21851` → after: `L21851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21851) · [Before (L21851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21851)

```diff
-             return Ms.createCallExpression(as("__rest"), void 0, [qs, PT(Ms.createArrayLiteralExpression(gs), bs)])
+             return Cs.createCallExpression(os("__rest"), void 0, [ts, tg(Cs.createArrayLiteralExpression(Os), Ps)])
```

#### 852. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21856` → after: `L21856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21856) · [Before (L21856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21856)

```diff
-             return (vs.emitNode || (vs.emitNode = {})).flags |= 1572864, Ms.createCallExpression(as("__awaiter"), void 0, [qs ? Ms.createThis() : Ms.createVoidZero(), Ps ?? Ms.createVoidZero(), Ys ? yx(Ms, Ys) : Ms.createVoidZero(), vs])
+             return (zs.emitNode || (zs.emitNode = {})).flags |= 1572864, Cs.createCallExpression(os("__awaiter"), void 0, [ts ? Cs.createThis() : Cs.createVoidZero(), ks ?? Cs.createVoidZero(), Es ? iR(Cs, Es) : Cs.createVoidZero(), zs])
```

#### 853. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21859` → after: `L21859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21859) · [Before (L21859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21859)

```diff
-             return ss.requestEmitHelper(LH), Ms.createCallExpression(as("__extends"), void 0, [qs, Ms.createUniqueName("_super", 48)])
+             return ss.requestEmitHelper(yF), Cs.createCallExpression(os("__extends"), void 0, [ts, Cs.createUniqueName("_super", 48)])
```

#### 854. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21862` → after: `L21862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21862) · [Before (L21862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21862)

```diff
-             return ss.requestEmitHelper(TH), Ms.createCallExpression(as("__makeTemplateObject"), void 0, [qs, Ps])
+             return ss.requestEmitHelper(WF), Cs.createCallExpression(os("__makeTemplateObject"), void 0, [ts, ks])
```

#### 855. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21865` → after: `L21865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21865) · [Before (L21865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21865)

```diff
-             return ss.requestEmitHelper(AH), Ms.createCallExpression(as("__spreadArray"), void 0, [Ys, bs, gs ? qs() : Ps()])
+             return ss.requestEmitHelper(rF), Cs.createCallExpression(os("__spreadArray"), void 0, [Es, Ps, Os ? ts() : ks()])
```

#### 856. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21868` → after: `L21868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21868) · [Before (L21868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21868)

```diff
-             return ss.requestEmitHelper(fH), Ms.createCallExpression(as("__propKey"), void 0, [qs])
+             return ss.requestEmitHelper(ZF), Cs.createCallExpression(os("__propKey"), void 0, [ts])
```

#### 857. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21871` → after: `L21871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21871) · [Before (L21871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21871)

```diff
-             return ss.requestEmitHelper(RH), ss.factory.createCallExpression(as("__setFunctionName"), void 0, Ps ? [Ms, qs, ss.factory.createStringLiteral(Ps)] : [Ms, qs])
+             return ss.requestEmitHelper(QF), ss.factory.createCallExpression(os("__setFunctionName"), void 0, ks ? [Cs, ts, ss.factory.createStringLiteral(ks)] : [Cs, ts])
```

#### 858. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21874` → after: `L21874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21874) · [Before (L21874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21874)

```diff
-             return ss.requestEmitHelper(yH), Ms.createCallExpression(as("__values"), void 0, [qs])
+             return ss.requestEmitHelper(JF), Cs.createCallExpression(os("__values"), void 0, [ts])
```

#### 859. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21877` → after: `L21877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21877) · [Before (L21877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21877)

```diff
-             return ss.requestEmitHelper(lH), Ms.createCallExpression(as("__read"), void 0, void 0 !== Ps ? [qs, Ms.createNumericLiteral(Ps + "")] : [qs])
+             return ss.requestEmitHelper(iF), Cs.createCallExpression(os("__read"), void 0, void 0 !== ks ? [ts, Cs.createNumericLiteral(ks + "")] : [ts])
```

#### 860. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21880` → after: `L21880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21880) · [Before (L21880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21880)

```diff
-             return ss.requestEmitHelper(CH), Ms.createCallExpression(as("__generator"), void 0, [Ms.createThis(), qs])
+             return ss.requestEmitHelper(IF), Cs.createCallExpression(os("__generator"), void 0, [Cs.createThis(), ts])
```

#### 861. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21883` → after: `L21883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21883) · [Before (L21883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21883)

```diff
-             return ss.requestEmitHelper(hH), Ms.createCallExpression(as("__importStar"), void 0, [qs])
+             return ss.requestEmitHelper(dF), Cs.createCallExpression(os("__importStar"), void 0, [ts])
```

#### 862. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21886` → after: `L21886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21886) · [Before (L21886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21886)

```diff
-             return ss.requestEmitHelper(hH), as("__importStar")
+             return ss.requestEmitHelper(dF), os("__importStar")
```

#### 863. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21889` → after: `L21889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21889) · [Before (L21889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21889)

```diff
-             return ss.requestEmitHelper(NH), Ms.createCallExpression(as("__importDefault"), void 0, [qs])
+             return ss.requestEmitHelper(eF), Cs.createCallExpression(os("__importDefault"), void 0, [ts])
```

#### 864. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21893` → after: `L21893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21893) · [Before (L21893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21893)

```diff
-             return ss.requestEmitHelper(uH), ss.requestEmitHelper(eH), Ms.createCallExpression(as("__exportStar"), void 0, [qs, Ps])
+             return ss.requestEmitHelper(NF), ss.requestEmitHelper(YF), Cs.createCallExpression(os("__exportStar"), void 0, [ts, ks])
```

#### 865. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21898` → after: `L21898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21898) · [Before (L21898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21898)

```diff
-             return Ms.createCallExpression(as("__classPrivateFieldGet"), void 0, gs)
+             return Cs.createCallExpression(os("__classPrivateFieldGet"), void 0, Os)
```

#### 866. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21903` → after: `L21903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21903) · [Before (L21903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21903)

```diff
-             return Ms.createCallExpression(as("__classPrivateFieldSet"), void 0, vs)
+             return Cs.createCallExpression(os("__classPrivateFieldSet"), void 0, zs)
```

#### 867. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21906` → after: `L21906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21906) · [Before (L21906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21906)

```diff
-             return ss.requestEmitHelper(rH), Ms.createCallExpression(as("__classPrivateFieldIn"), void 0, [qs, Ps])
+             return ss.requestEmitHelper(sB), Cs.createCallExpression(os("__classPrivateFieldIn"), void 0, [ts, ks])
```

#### 868. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21909` → after: `L21909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21909) · [Before (L21909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21909)

```diff
-             return ss.requestEmitHelper(jH), Ms.createCallExpression(as("__addDisposableResource"), void 0, [qs, Ps, Ys ? Ms.createTrue() : Ms.createFalse()])
+             return ss.requestEmitHelper(CB), Cs.createCallExpression(os("__addDisposableResource"), void 0, [ts, ks, Es ? Cs.createTrue() : Cs.createFalse()])
```

#### 869. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21912` → after: `L21912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21912) · [Before (L21912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21912)

```diff
-             return ss.requestEmitHelper(mH), Ms.createCallExpression(as("__disposeResources"), void 0, [qs])
+             return ss.requestEmitHelper(tB), Cs.createCallExpression(os("__disposeResources"), void 0, [ts])
```

#### 870. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21915` → after: `L21915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21915) · [Before (L21915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21915)

```diff
-             return ss.requestEmitHelper(sK), Ms.createCallExpression(as("__rewriteRelativeImportExtension"), void 0, 1 === ss.getCompilerOptions().jsx ? [qs, Ms.createTrue()] : [qs])
+             return ss.requestEmitHelper(kB), Cs.createCallExpression(os("__rewriteRelativeImportExtension"), void 0, 1 === ss.getCompilerOptions().jsx ? [ts, Cs.createTrue()] : [ts])
```

#### 871. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21919` → after: `L21919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21919) · [Before (L21919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21919)

```diff
-         function as(ss) {
+         function os(ss) {
```

#### 872. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L21956` → after: `L21956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR21956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L21956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L21956) · [Before (L21956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L21956)

```diff
-           for (let as = 0; as < qs.length; as++) Ps += ss[as], Ps += Ms(qs[as]);
+           for (let os = 0; os < ts.length; os++) ks += ss[os], ks += Cs(ts[os]);
```

#### 873. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23134-L23135` → after: `L23134-L23135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23134-L23135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23134-L23135) · [Before (L23134-L23135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23134-L23135)

```diff
-             as = ss.createIdentifier(lF(Ms.right));
-           return as.escapedText = Ms.right.escapedText, ss.createPropertyAccessExpression(Ps, as)
+             os = ss.createIdentifier(rh(Cs.right));
+           return os.escapedText = Cs.right.escapedText, ss.createPropertyAccessExpression(ks, os)
```

#### 874. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23144` → after: `L23144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23144) · [Before (L23144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23144)

```diff
-       function Ax(ss, Ms, qs, Ps, as, Ys) {
+       function UR(ss, Cs, ts, ks, os, Es) {
```

#### 875. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23146-L23149` → after: `L23146-L23149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23146-L23149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23146-L23149) · [Before (L23146-L23149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23146-L23149)

```diff
-         if (Ps && bs.push(Ps), as && as.length > 0)
-           if (Ps || bs.push(ss.createNull()), as.length > 1)
-             for (const gs of as) bL(gs), bs.push(gs);
-           else bs.push(as[0]);
+         if (ks && Ps.push(ks), os && os.length > 0)
+           if (ks || Ps.push(ss.createNull()), os.length > 1)
+             for (const Os of os) EL(Os), Ps.push(Os);
+           else Ps.push(os[0]);
```

#### 876. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23153` → after: `L23153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23153) · [Before (L23153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23153)

```diff
-       function fx(ss, Ms, qs, Ps, as, Ys, bs) {
+       function yR(ss, Cs, ts, ks, os, Es, Ps) {
```

#### 877. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23158-L23161` → after: `L23158-L23161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23158-L23161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23158-L23161) · [Before (L23158-L23161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23158-L23161)

```diff
-         if (as && as.length > 0)
-           if (as.length > 1)
-             for (const Fs of as) bL(Fs), vs.push(Fs);
-           else vs.push(as[0]);
+         if (os && os.length > 0)
+           if (os.length > 1)
+             for (const hs of os) EL(hs), zs.push(hs);
+           else zs.push(os[0]);
```

#### 878. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23168-L23169` → after: `L23168-L23169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23168-L23169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23168-L23169) · [Before (L23168-L23169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23168-L23169)

```diff
-             as = ss.updateVariableDeclaration(Ps, Ps.name, void 0, void 0, qs);
-           return PT(ss.createVariableStatement(void 0, ss.updateVariableDeclarationList(Ms, [as])), Ms)
+             os = ss.updateVariableDeclaration(ks, ks.name, void 0, void 0, ts);
+           return tg(ss.createVariableStatement(void 0, ss.updateVariableDeclarationList(Cs, [os])), Cs)
```

#### 879. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23193` → after: `L23193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23193) · [Before (L23193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23193)

```diff
-             return function(ss, Ms, qs, Ps, as) {
+             return function(ss, Cs, ts, ks, os) {
```

#### 880. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23204` → after: `L23204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23204) · [Before (L23204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23204)

```diff
-               }, !as)), Ys)
+               }, !os)), Es)
```

#### 881. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23221` → after: `L23221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23221) · [Before (L23221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23221)

```diff
-       function hx(ss, Ms, qs, Ps, as) {
+       function QR(ss, Cs, ts, ks, os) {
```

#### 882. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23227` → after: `L23227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23227) · [Before (L23227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23227)

```diff
-         return PT(gs, Ms), as && (gs = ss.createAssignment(as, gs), PT(gs, Ms)), PT(qs = ss.createComma(qs, gs), Ms), wn(Ms) && PT(qs = ss.createComma(qs, bs), Ms), qs
+         return tg(Os, Cs), os && (Os = ss.createAssignment(os, Os), tg(Os, Cs)), tg(ts = ss.createComma(ts, Os), Cs), eb(Cs) && tg(ts = ss.createComma(ts, Ps), Cs), ts
```

#### 883. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23324` → after: `L23324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23324) · [Before (L23324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23324)

```diff
-       function FL(ss, Ms, qs, Ps, as, Ys, bs) {
+       function zL(ss, Cs, ts, ks, os, Es, Ps) {
```

#### 884. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23340` → after: `L23340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23340) · [Before (L23340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23340)

```diff
-                 const as = ss.createNamedImports(ns(Ps, (Ps => gB(qs, Ps) ? ss.createImportSpecifier(!1, void 0, ss.createIdentifier(Ps)) : ss.createImportSpecifier(!1, ss.createIdentifier(Ps), Ms.getUnscopedHelperName(Ps)))));
+                 const os = ss.createNamedImports(Bs(ks, (ks => zf(ts, ks) ? ss.createImportSpecifier(!1, void 0, ss.createIdentifier(ks)) : ss.createImportSpecifier(!1, ss.createIdentifier(ks), Cs.getUnscopedHelperName(ks)))));
```

#### 885. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23342` → after: `L23342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23342) · [Before (L23342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23342)

```diff
-                 const Ys = ss.createImportDeclaration(void 0, ss.createImportClause(void 0, void 0, as), ss.createStringLiteral(Zo), void 0);
+                 const Es = ss.createImportDeclaration(void 0, ss.createImportClause(void 0, void 0, os), ss.createStringLiteral(nq), void 0);
```

#### 886. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23347` → after: `L23347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23347) · [Before (L23347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23347)

```diff
-             const Ms = function(ss, Ms, qs, Ps, as, Ys) {
+             const Cs = function(ss, Cs, ts, ks, os, Es) {
```

#### 887. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23350` → after: `L23350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23350) · [Before (L23350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23350)

```diff
-               const gs = Vs(Ps) || (as || SW(qs) && Ys) && hV(Ms, qs) < 4;
+               const Os = ds(ks) || (os || bv(ts) && Es) && Id(Cs, ts) < 4;
```

#### 888. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23355` → after: `L23355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23355) · [Before (L23355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23355)

```diff
-             }(ss, qs, Ps, Fs, as, Ys || bs);
+             }(ss, ts, ks, hs, os, Es || Ps);
```

#### 889. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23367-L23368` → after: `L23367-L23368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23367-L23368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23367-L23368) · [Before (L23367-L23368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23367-L23368)

```diff
-           const as = Ps.name;
-           return 11 === as.kind ? ss.getGeneratedNameForNode(Ms) : JX(as) ? as : ss.createIdentifier(EB(qs, as) || lF(as))
+           const os = ks.name;
+           return 11 === os.kind ? ss.getGeneratedNameForNode(Cs) : Sx(os) ? os : ss.createIdentifier(Vf(ts, os) || rh(os))
```

#### 890. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23373` → after: `L23373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23373) · [Before (L23373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23373)

```diff
-       function XL(ss, Ms, qs, Ps, as, Ys) {
+       function pL(ss, Cs, ts, ks, os, Es) {
```

#### 891. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23375-L23377` → after: `L23375-L23377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23375-L23377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23375-L23377) · [Before (L23375-L23377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23375-L23377)

```diff
-         if (bs && bK(bs)) return function(ss, Ms, qs, Ps, as) {
-           return dL(qs, Ps.getExternalModuleFileFromDeclaration(ss), Ms, as)
-         }(Ms, Ps, ss, as, Ys) || function(ss, Ms, qs) {
+         if (Ps && hB(Ps)) return function(ss, Cs, ts, ks, os) {
+           return xL(ts, ks.getExternalModuleFileFromDeclaration(ss), Cs, os)
+         }(Cs, ks, ss, os, Es) || function(ss, Cs, ts) {
```

#### 892. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23466` → after: `L23466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23466) · [Before (L23466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23466)

```diff
-             if (QK(Ms) || !Ms.body) return QK(Ms) ? Ms : Ms.name;
+             if (VB(Cs) || !Cs.body) return VB(Cs) ? Cs : Cs.name;
```

#### 893. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23557` → after: `L23557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23557) · [Before (L23557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23557)

```diff
-         function Ms(ss, qs, Ps, as, Ys, bs, vs) {
+         function Cs(ss, ts, ks, os, Es, Ps, zs) {
```

#### 894. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23559` → after: `L23559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23559) · [Before (L23559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23559)

```diff
-           return tP.assertEqual(Ps[qs], Ms), Ys[qs] = ss.onEnter(as[qs], Fs, vs), Ps[qs] = gs(ss, Ms), qs
+           return Sk.assertEqual(ks[ts], Cs), Es[ts] = ss.onEnter(os[ts], hs, zs), ks[ts] = Os(ss, Cs), ts
```

#### 895. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23562` → after: `L23562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23562) · [Before (L23562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23562)

```diff
-         function qs(ss, Ms, Ps, as, Ys, bs, zs) {
+         function ts(ss, Cs, ks, os, Es, Ps, ps) {
```

#### 896. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23564-L23565` → after: `L23564-L23565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23564-L23565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23564-L23565) · [Before (L23564-L23565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23564-L23565)

```diff
-           const Xs = ss.onLeft(as[Ms].left, Ys[Ms], as[Ms]);
-           return Xs ? (Fs(Ms, as, Xs), vs(Ms, Ps, as, Ys, Xs)) : Ms
+           const xs = ss.onLeft(os[Cs].left, Es[Cs], os[Cs]);
+           return xs ? (hs(Cs, os, xs), zs(Cs, ks, os, Es, xs)) : Cs
```

#### 897. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23568-L23569` → after: `L23568-L23569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23568-L23569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23568-L23569) · [Before (L23568-L23569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23568-L23569)

```diff
-         function Ps(ss, Ms, qs, as, Ys, bs, vs) {
-           return tP.assertEqual(qs[Ms], Ps), tP.assertIsDefined(ss.onOperator), qs[Ms] = gs(ss, Ps), ss.onOperator(as[Ms].operatorToken, Ys[Ms], as[Ms]), Ms
+         function ks(ss, Cs, ts, os, Es, Ps, zs) {
+           return Sk.assertEqual(ts[Cs], ks), Sk.assertIsDefined(ss.onOperator), ts[Cs] = Os(ss, ks), ss.onOperator(os[Cs].operatorToken, Es[Cs], os[Cs]), Cs
```

#### 898. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23572-L23573` → after: `L23572-L23573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23572-L23573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23572-L23573) · [Before (L23572-L23573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23572-L23573)

```diff
-         function as(ss, Ms, qs, Ps, Ys, bs, zs) {
-           tP.assertEqual(qs[Ms], as), tP.assertIsDefined(ss.onRight), qs[Ms] = gs(ss, as);
+         function os(ss, Cs, ts, ks, Es, Ps, ps) {
+           Sk.assertEqual(ts[Cs], os), Sk.assertIsDefined(ss.onRight), ts[Cs] = Os(ss, os);
```

#### 899. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23578` → after: `L23578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23578) · [Before (L23578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23578)

```diff
-         function Ys(ss, Ms, qs, Ps, as, bs, vs) {
+         function Es(ss, Cs, ts, ks, os, Ps, zs) {
```

#### 900. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23580` → after: `L23580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23580) · [Before (L23580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23580)

```diff
-           const Fs = ss.onExit(Ps[Ms], as[Ms]);
+           const hs = ss.onExit(ks[Cs], os[Cs]);
```

#### 901. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23584` → after: `L23584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23584) · [Before (L23584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23584)

```diff
-               as[Ms] = ss.foldState(as[Ms], Fs, Ps)
+               os[Cs] = ss.foldState(os[Cs], hs, ks)
```

#### 902. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23590` → after: `L23590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23590) · [Before (L23590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23590)

```diff
-         function bs(ss, Ms, qs, Ps, as, Ys, gs) {
+         function Ps(ss, Cs, ts, ks, os, Es, Os) {
```

#### 903. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23596` → after: `L23596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23596) · [Before (L23596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23596)

```diff
-             case Ms:
+             case Cs:
```

#### 904. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23598` → after: `L23598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23598) · [Before (L23598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23598)

```diff
-             case qs:
+             case ts:
```

#### 905. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23600-L23602` → after: `L23600-L23602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23600-L23602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23600-L23602) · [Before (L23600-L23602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23600-L23602)

```diff
-             case Ps:
-               if (ss.onRight) return as;
-             case as:
+             case ks:
+               if (ss.onRight) return os;
+             case os:
```

#### 906. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23604-L23605` → after: `L23604-L23605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23604-L23605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23604-L23605) · [Before (L23604-L23605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23604-L23605)

```diff
-             case Ys:
-             case bs:
+             case Es:
+             case Ps:
```

#### 907. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23612-L23613` → after: `L23612-L23613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23612-L23613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23612-L23613) · [Before (L23612-L23613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23612-L23613)

```diff
-         function vs(ss, qs, Ps, as, Ys) {
-           return qs[++ss] = Ms, Ps[ss] = Ys, as[ss] = void 0, ss
+         function zs(ss, ts, ks, os, Es) {
+           return ts[++ss] = Cs, ks[ss] = Es, os[ss] = void 0, ss
```

#### 908. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23620` → after: `L23620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23620) · [Before (L23620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23620)

```diff
-         ss.enter = Ms, ss.left = qs, ss.operator = Ps, ss.right = as, ss.exit = Ys, ss.done = bs, ss.nextState = gs
+         ss.enter = Cs, ss.left = ts, ss.operator = ks, ss.right = os, ss.exit = Es, ss.done = Ps, ss.nextState = Os
```

#### 909. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23623-L23624` → after: `L23623-L23624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23623-L23624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23623-L23624) · [Before (L23623-L23624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23623-L23624)

```diff
-         constructor(ss, Ms, qs, Ps, as, Ys) {
-           this.onEnter = ss, this.onLeft = Ms, this.onOperator = qs, this.onRight = Ps, this.onExit = as, this.foldState = Ys
+         constructor(ss, Cs, ts, ks, os, Es) {
+           this.onEnter = ss, this.onLeft = Cs, this.onOperator = ts, this.onRight = ks, this.onExit = os, this.foldState = Es
```

#### 910. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23628-L23629` → after: `L23628-L23629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23628-L23629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23628-L23629) · [Before (L23628-L23629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23628-L23629)

```diff
-       function yL(ss, Ms, qs, Ps, as, Ys) {
-         const bs = new RL(ss, Ms, qs, Ps, as, Ys);
+       function iL(ss, Cs, ts, ks, os, Es) {
+         const Ps = new WL(ss, Cs, ts, ks, os, Es);
```

#### 911. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23635` → after: `L23635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23635) · [Before (L23635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23635)

```diff
-             as = [ss],
+             os = [ss],
```

#### 912. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23638` → after: `L23638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23638) · [Before (L23638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23638)

```diff
-           for (; Ps[gs] !== Sx.done;) gs = Ps[gs](bs, gs, Ps, as, Ys, qs, Ms);
+           for (; ks[Os] !== VR.done;) Os = ks[Os](Ps, Os, ks, os, Es, ts, Cs);
```

#### 913. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23650` → after: `L23650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23650) · [Before (L23650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23650)

```diff
-         if (void 0 !== Ms) return 0 === Ms.length ? Ms : PT(ss.createNodeArray([], Ms.hasTrailingComma), Ms)
+         if (void 0 !== Cs) return 0 === Cs.length ? Cs : tg(ss.createNodeArray([], Cs.hasTrailingComma), Cs)
```

#### 914. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23658-L23659` → after: `L23658-L23659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23658-L23659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23658-L23659) · [Before (L23658-L23659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23658-L23659)

```diff
-           let as = ss,
-             Ys = as.original;
+           let os = ss,
+             Es = os.original;
```

#### 915. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23661-L23664` → after: `L23661-L23664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23661-L23664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23661-L23664) · [Before (L23661-L23664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23661-L23664)

```diff
-             as = Ys;
-             const ss = null == (Ms = as.emitNode) ? void 0 : Ms.autoGenerate;
-             if (Lz(as) && (void 0 === ss || 4 & ss.flags && ss.id !== Ps)) break;
-             Ys = as.original
+             os = Es;
+             const ss = null == (Cs = os.emitNode) ? void 0 : Cs.autoGenerate;
+             if (ip(os) && (void 0 === ss || 4 & ss.flags && ss.id !== ks)) break;
+             Es = os.original
```

#### 916. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23666` → after: `L23666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23666) · [Before (L23666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23666)

```diff
-           return as
+           return os
```

#### 917. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23681-L23682` → after: `L23681-L23682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23681-L23682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23681-L23682) · [Before (L23681-L23682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23681-L23682)

```diff
-       function VL(ss, Ms, qs, Ps, as) {
-         return Ms = NL(Ms, as), Ps = NL(Ps, as), `${ss?"#":""}${Ms}${qs=uL(qs,as)}${Ps}`
+       function YL(ss, Cs, ts, ks, os) {
+         return Cs = JL(Cs, os), ks = JL(ks, os), `${ss?"#":""}${Cs}${ts=IL(ts,os)}${ks}`
```

#### 918. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23690-L23691` → after: `L23690-L23691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23690-L23691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23690-L23691) · [Before (L23690-L23691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23690-L23691)

```diff
-         let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ss.createThis();
-         return ss.createGetAccessorDeclaration(qs, Ps, [], void 0, ss.createBlock([ss.createReturnStatement(ss.createPropertyAccessExpression(as, ss.getGeneratedPrivateNameForNode(Ms.name, void 0, "_accessor_storage")))]))
+         let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ss.createThis();
+         return ss.createGetAccessorDeclaration(ts, ks, [], void 0, ss.createBlock([ss.createReturnStatement(ss.createPropertyAccessExpression(os, ss.getGeneratedPrivateNameForNode(Cs.name, void 0, "_accessor_storage")))]))
```

#### 919. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L23695-L23696` → after: `L23695-L23696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR23695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L23695-L23696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L23695-L23696) · [Before (L23695-L23696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L23695-L23696)

```diff
-         let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ss.createThis();
-         return ss.createSetAccessorDeclaration(qs, Ps, [ss.createParameterDeclaration(void 0, void 0, "value")], ss.createBlock([ss.createExpressionStatement(ss.createAssignment(ss.createPropertyAccessExpression(as, ss.getGeneratedPrivateNameForNode(Ms.name, void 0, "_accessor_st … [truncated]
+         let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ss.createThis();
+         return ss.createSetAccessorDeclaration(ts, ks, [ss.createParameterDeclaration(void 0, void 0, "value")], ss.createBlock([ss.createExpressionStatement(ss.createAssignment(ss.createPropertyAccessExpression(os, ss.getGeneratedPrivateNameForNode(Cs.name, void 0, "_accessor_st … [truncated]
```

#### 920. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24299-L24300` → after: `L24299-L24300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24299-L24300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24299-L24300) · [Before (L24299-L24300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24299-L24300)

```diff
-           as = [];
-         for (; as.length < Ps.length;) as.push(ss);
+           os = [];
+         for (; os.length < ks.length;) os.push(ss);
```

#### 921. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24303` → after: `L24303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24303) · [Before (L24303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24303)

```diff
-             Ys = as.pop();
+             Es = os.pop();
```

#### 922. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24312` → after: `L24312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24312) · [Before (L24312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24312)

```diff
-             for (let Ms = ss.length - 1; Ms >= 0; --Ms) Ps.push(ss[Ms]), as.push(Ys)
+             for (let Cs = ss.length - 1; Cs >= 0; --Cs) ks.push(ss[Cs]), os.push(Es)
```

#### 923. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24320` → after: `L24320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24320) · [Before (L24320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24320)

```diff
-               for (const Ms of xT(ss)) Ps.push(Ms), as.push(ss)
+               for (const Cs of Kg(ss)) ks.push(Cs), os.push(ss)
```

#### 924. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24340` → after: `L24340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24340) · [Before (L24340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24340)

```diff
-           as = arguments.length > 4 ? arguments[4] : void 0;
+           os = arguments.length > 4 ? arguments[4] : void 0;
```

#### 925. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24351` → after: `L24351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24351) · [Before (L24351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24351)

```diff
-         } = "object" === typeof qs ? qs : {
+         } = "object" === typeof ts ? ts : {
```

#### 926. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24356-L24357` → after: `L24356-L24357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24356-L24357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24356-L24357) · [Before (L24356-L24357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24356-L24357)

```diff
-           const qs = void 0 === zs ? Fs : ss => (ss.impliedNodeFormat = zs, (Fs || LT)(ss));
-           gs = BT.parseSourceFile(ss, Ms, vs, void 0, Ps, as, qs, Xs)
+           const ts = void 0 === ps ? hs : ss => (ss.impliedNodeFormat = ps, (hs || Rg)(ss));
+           Os = qg.parseSourceFile(ss, Cs, zs, void 0, ks, os, ts, xs)
```

#### 927. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24376-L24377` → after: `L24376-L24377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24376-L24377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24376-L24377) · [Before (L24376-L24377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24376-L24377)

```diff
-         const as = hT.updateSourceFile(ss, Ms, qs, Ps);
-         return as.flags |= 12582912 & ss.flags, as
+         const os = Qg.updateSourceFile(ss, Cs, ts, ks);
+         return os.flags |= 12582912 & ss.flags, os
```

#### 928. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24388` → after: `L24388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24388) · [Before (L24388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24388)

```diff
-         var Ms, qs, Ps, as, Ys, bs = Lv(99, !0),
+         var Cs, ts, ks, os, Es, Ps = Wz(99, !0),
```

#### 929. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24394` → after: `L24394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24394) · [Before (L24394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24394)

```diff
-         var Xs, ds, os, Bs, Os, is, Ds, ts, Gs, Zs, Us, Ws, Es, cs, Ss, ps, Hs = Jp(11, {
+         var xs, Ds, qs, fs, Hs, Ts, Ms, ws, Xs, As, Ss, ns, vs, ls, Vs, Gs, as = Aa(11, {
```

#### 930. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24397` → after: `L24397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24397) · [Before (L24397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24397)

```diff
-             createBasePrivateIdentifierNode: ss => vs(new as(ss, 0, 0)),
+             createBasePrivateIdentifierNode: ss => zs(new os(ss, 0, 0)),
```

#### 931. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24428` → after: `L24428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24428) · [Before (L24428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24428)

```diff
-           } = Hs,
+           } = as,
```

#### 932. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24436-L24437` → after: `L24436-L24437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24436-L24437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24436-L24437) · [Before (L24436-L24437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24436-L24437)

```diff
-           let as, Ys;
-           if (1 === uM()) as = pq([], Ps, Ps), Ys = Wq();
+           let os, Es;
+           if (1 === YC()) os = Ft([], ks, ks), Es = vt();
```

#### 933. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24467` → after: `L24467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24467) · [Before (L24467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24467)

```diff
-             Hq(qs, Ps), as = pq([qs], Ps), Ys = Qq(1, Sg.Unexpected_token)
+             Bt(ts, ks), os = Ft([ts], ks), Es = nt(1, bO.Unexpected_token)
```

#### 934. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24469` → after: `L24469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24469) · [Before (L24469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24469)

```diff
-           const bs = DM(ss, 2, 6, !1, as, Ys, ds, zq);
+           const Ps = wC(ss, 2, 6, !1, os, Es, Ds, pt);
```

#### 935. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24476` → after: `L24476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24476) · [Before (L24476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24476)

```diff
-           switch (Ms = fQ.getNodeConstructor(), qs = fQ.getTokenConstructor(), Ps = fQ.getIdentifierConstructor(), as = fQ.getPrivateIdentifierConstructor(), Ys = fQ.getSourceFileConstructor(), Xs = Pg(ss), os = gs, Bs = vs, Gs = Fs, Os = zs, is = oW(zs), Ds = [], cs = 0, Ws = ne … [truncated]
+           switch (Cs = Qn.getNodeConstructor(), ts = Qn.getTokenConstructor(), ks = Qn.getIdentifierConstructor(), os = Qn.getPrivateIdentifierConstructor(), Es = Qn.getSourceFileConstructor(), xs = OO(ss), qs = Os, fs = zs, Xs = hs, Hs = ps, Ts = Mv(ps), Ms = [], ls = 0, ns = ne … [truncated]
```

#### 936. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24494` → after: `L24494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24494) · [Before (L24494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24494)

```diff
-           let as = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           let os = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
```

#### 937. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24500` → after: `L24500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24500) · [Before (L24500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24500)

```diff
-             const Ys = XM(ss, Ms, qs, Ps, as);
+             const Es = xC(ss, Cs, ts, ks, os);
```

#### 938. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24504` → after: `L24504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24504) · [Before (L24504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24504)

```diff
-           const Os = function(ss, Ms, qs, Ps, as) {
+           const Hs = function(ss, Cs, ts, ks, os) {
```

#### 939. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24513` → after: `L24513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24513) · [Before (L24513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24513)

```diff
-             rT(zs, os), jT(zs, Bs), zs.commentDirectives = bs.getCommentDirectives(), zs.nodeCount = Us, zs.identifierCount = Es, zs.identifiers = Ws, zs.parseDiagnostics = jQ(Ds, zs), zs.jsDocParsingMode = as, ts && (zs.jsDocDiagnostics = jQ(ts, zs));
+             eg(ps, qs), Ng(ps, fs), ps.commentDirectives = Ps.getCommentDirectives(), ps.nodeCount = Ss, ps.identifierCount = vs, ps.identifiers = ns, ps.parseDiagnostics = tv(Ms, ps), ps.jsDocParsingMode = os, ws && (ps.jsDocDiagnostics = tv(ws, ps));
```

#### 940. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24520` → after: `L24520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24520) · [Before (L24520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24520)

```diff
-           }(qs, as, Ys, gs || LT, vs);
+           }(ts, os, Es, Os || Rg, zs);
```

#### 941. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24526` → after: `L24526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24526) · [Before (L24526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24526)

```diff
-           return BM(), Ps ? qs : void 0
+           return fC(), ks ? ts : void 0
```

#### 942. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24541-L24542` → after: `L24541-L24542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24541-L24542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24541-L24542) · [Before (L24541-L24542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24541-L24542)

```diff
-         function DM(ss, Ms, qs, Ps, as, Ys, gs, vs) {
-           let Fs = Hs.createSourceFile(as, Ys, gs);
+         function wC(ss, Cs, ts, ks, os, Es, Os, zs) {
+           let hs = as.createSourceFile(os, Es, Os);
```

#### 943. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24555` → after: `L24555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24555) · [Before (L24555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24555)

```diff
-                 as = Ds;
+                 os = Ms;
```

#### 944. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24563-L24565` → after: `L24563-L24565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24563-L24565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24563-L24565) · [Before (L24563-L24565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24563-L24565)

```diff
-                 const vs = Qs(as, (ss => ss.start >= Ms.pos)),
-                   Xs = vs >= 0 ? Qs(as, (ss => ss.start >= qs.pos), vs) : -1;
-                 vs >= 0 && dM(Ds, as, vs, Xs >= 0 ? Xs : void 0), gq((() => {
+                 const zs = us(os, (ss => ss.start >= Cs.pos)),
+                   xs = zs >= 0 ? us(os, (ss => ss.start >= ts.pos), zs) : -1;
+                 zs >= 0 && DC(Ms, os, zs, xs >= 0 ? xs : void 0), Ot((() => {
```

#### 945. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24582-L24583` → after: `L24582-L24583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24582-L24583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24582-L24583) · [Before (L24582-L24583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24582-L24583)

```diff
-                 const qs = Qs(as, (ss => ss.start >= Ms.pos));
-                 qs >= 0 && dM(Ds, as, qs)
+                 const ts = us(os, (ss => ss.start >= Cs.pos));
+                 ts >= 0 && DC(Ms, os, ts)
```

#### 946. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24585` → after: `L24585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24585) · [Before (L24585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24585)

```diff
-               return Gs = Ms, Hs.updateSourceFile(ss, PT(Ks(Ps), ss.statements));
+               return Xs = Cs, as.updateSourceFile(ss, tg(Fs(ks), ss.statements));
```

#### 947. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24606-L24607` → after: `L24606-L24607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24606-L24607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24606-L24607) · [Before (L24606-L24607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24606-L24607)

```diff
-           function zs(as) {
-             as.text = os, as.bindDiagnostics = [], as.bindSuggestionDiagnostics = void 0, as.languageVersion = Ms, as.fileName = ss, as.languageVariant = oW(qs), as.isDeclarationFile = Ps, as.scriptKind = qs, vs(as), as.setExternalModuleIndicator = vs
+           function ps(os) {
+             os.text = qs, os.bindDiagnostics = [], os.bindSuggestionDiagnostics = void 0, os.languageVersion = Cs, os.fileName = ss, os.languageVariant = Mv(ts), os.isDeclarationFile = ks, os.scriptKind = ts, zs(os), os.setExternalModuleIndicator = zs
```

#### 948. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24612` → after: `L24612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24612) · [Before (L24612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24612)

```diff
-           ss ? ps |= Ms : ps &= ~Ms
+           ss ? Gs |= Cs : Gs &= ~Cs
```

#### 949. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24702` → after: `L24702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24702) · [Before (L24702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24702)

```diff
-           let as;
+           let os;
```

#### 950. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24705` → after: `L24705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24705) · [Before (L24705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24705)

```diff
-             as = VQ(Xs, os, ss, Ms, qs, ...bs), Ds.push(as)
+             os = jn(xs, qs, ss, Cs, ts, ...Ps), Ms.push(os)
```

#### 951. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24707` → after: `L24707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24707) · [Before (L24707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24707)

```diff
-           return zM = !0, as
+           return pC = !0, os
```

#### 952. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24711-L24712` → after: `L24711-L24712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24711-L24712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24711-L24712) · [Before (L24711-L24712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24711-L24712)

```diff
-           for (var Ps = arguments.length, as = new Array(Ps > 3 ? Ps - 3 : 0), Ys = 3; Ys < Ps; Ys++) as[Ys - 3] = arguments[Ys];
-           return RM(ss, Ms - ss, qs, ...as)
+           for (var ks = arguments.length, os = new Array(ks > 3 ? ks - 3 : 0), Es = 3; Es < ks; Es++) os[Es - 3] = arguments[Es];
+           return iC(ss, Cs - ss, ts, ...os)
```

#### 953. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24716` → after: `L24716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24716) · [Before (L24716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24716)

```diff
-           for (var qs = arguments.length, Ps = new Array(qs > 2 ? qs - 2 : 0), as = 2; as < qs; as++) Ps[as - 2] = arguments[as];
+           for (var ts = arguments.length, ks = new Array(ts > 2 ? ts - 2 : 0), os = 2; os < ts; os++) ks[os - 2] = arguments[os];
```

#### 954. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24783` → after: `L24783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24783) · [Before (L24783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24783)

```diff
-             as = zM,
+             os = pC,
```

#### 955. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24786` → after: `L24786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24786) · [Before (L24786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24786)

```diff
-           return tP.assert(Ys === ps), gs && 0 === Ms || (Zs = qs, 2 !== Ms && (Ds.length = Ps), zM = as), gs
+           return Sk.assert(Es === Gs), Os && 0 === Cs || (As = ts, 2 !== Cs && (Ms.length = ks), pC = os), Os
```

#### 956. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24836` → after: `L24836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24836) · [Before (L24836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24836)

```diff
-               if (ss.length > Ms.length + 2 && aP(ss, Ms)) return `${Ms} ${ss.slice(Ms.length)}`;
+               if (ss.length > Cs.length + 2 && Pk(ss, Cs)) return `${Cs} ${ss.slice(Cs.length)}`;
```

#### 957. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24852-L24853` → after: `L24852-L24853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24852-L24853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24852-L24853) · [Before (L24852-L24853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24852-L24853)

```diff
-           const as = fM(Sg._0_expected, ug(Ms));
-           qs && as && Bc(as, VQ(Xs, os, Ps, 1, Sg.The_parser_expected_to_find_a_1_to_match_the_0_token_here, ug(ss), ug(Ms)))
+           const os = WC(bO._0_expected, mO(Cs));
+           ts && os && wV(os, jn(xs, qs, ks, 1, bO.The_parser_expected_to_find_a_1_to_match_the_0_token_here, mO(ss), mO(Cs)))
```

#### 958. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24895-L24896` → after: `L24895-L24896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24895-L24896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24895-L24896) · [Before (L24895-L24896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24895-L24896)

```diff
-           const as = Ks(ss, Ps);
-           return kc(as, Ms, qs ?? bs.getTokenFullStart()), as
+           const os = Fs(ss, ks);
+           return UV(os, Cs, ts ?? Ps.getTokenFullStart()), os
```

#### 959. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24904-L24905` → after: `L24904-L24905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24904-L24905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24904-L24905) · [Before (L24904-L24905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24904-L24905)

```diff
-           for (var Ps = arguments.length, as = new Array(Ps > 3 ? Ps - 3 : 0), Ys = 3; Ys < Ps; Ys++) as[Ys - 3] = arguments[Ys];
-           Ms ? RM(bs.getTokenFullStart(), 0, qs, ...as) : qs && fM(qs, ...as);
+           for (var ks = arguments.length, os = new Array(ks > 3 ? ks - 3 : 0), Es = 3; Es < ks; Es++) os[Es - 3] = arguments[Es];
+           Cs ? iC(Ps.getTokenFullStart(), 0, ts, ...os) : ts && WC(ts, ...os);
```

#### 960. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24907` → after: `L24907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24907) · [Before (L24907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24907)

```diff
-           return Hq(80 === ss ? xs("", void 0) : bX(ss) ? Hs.createTemplateLiteralLikeNode(ss, "", "", void 0) : 9 === ss ? ns("", void 0) : 11 === ss ? Is("", void 0) : 283 === ss ? Hs.createMissingDeclaration() : Ts(ss), gs)
+           return Bt(80 === ss ? Ks("", void 0) : xx(ss) ? as.createTemplateLiteralLikeNode(ss, "", "", void 0) : 9 === ss ? Bs("", void 0) : 11 === ss ? bs("", void 0) : 283 === ss ? as.createMissingDeclaration() : Ls(ss), Os)
```

#### 961. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24928` → after: `L24928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24928) · [Before (L24928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24928)

```diff
-             as = bs.isReservedWord(),
+             os = Ps.isReservedWord(),
```

#### 962. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24930` → after: `L24930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24930) · [Before (L24930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24930)

```diff
-             gs = as ? Sg.Identifier_expected_0_is_a_reserved_word_that_cannot_be_used_here : Sg.Identifier_expected;
+             Os = os ? bO.Identifier_expected_0_is_a_reserved_word_that_cannot_be_used_here : bO.Identifier_expected;
```

#### 963. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L24963` → after: `L24963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR24963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L24963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L24963) · [Before (L24963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L24963)

```diff
-             return oq(24), Hq(Hs.createComputedPropertyName(Ms), ss)
+             return qt(24), Bt(as.createComputedPropertyName(Cs), ss)
```

#### 964. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25174` → after: `L25174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25174) · [Before (L25174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25174)

```diff
-             as = hM();
+             os = JC();
```

#### 965. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25178` → after: `L25178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25178) · [Before (L25178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25178)

```diff
-           return cs = qs, pq(Ps, as)
+           return ls = ts, Ft(ks, os)
```

#### 966. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25379` → after: `L25379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25379) · [Before (L25379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25379)

```diff
-           const as = [],
+           const os = [],
```

#### 967. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25387` → after: `L25387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25387) · [Before (L25387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25387)

```diff
-               if (as.push(vs), gs = bs.getTokenStart(), Gq(28)) continue;
+               if (os.push(zs), Os = Ps.getTokenStart(), At(28)) continue;
```

#### 968. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25393` → after: `L25393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25393) · [Before (L25393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25393)

```diff
-             } return cs = Ps, pq(as, Ys, void 0, gs >= 0)
+             } return ls = ks, Ft(os, Es, void 0, Os >= 0)
```

#### 969. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25416` → after: `L25416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25416) · [Before (L25416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25416)

```diff
-           for (; Gq(25) && 30 !== uM();) Ps = Hq(Hs.createQualifiedName(Ps, DP(ss, !1, !0)), qs);
+           for (; At(25) && 30 !== YC();) ks = Bt(as.createQualifiedName(ks, Ak(ss, !1, !0)), ts);
```

#### 970. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25421` → after: `L25421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25421) · [Before (L25421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25421)

```diff
-           return Hq(Hs.createQualifiedName(ss, Ms), ss.pos)
+           return Bt(as.createQualifiedName(ss, Cs), ss.pos)
```

#### 971. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25437` → after: `L25437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25437) · [Before (L25437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25437)

```diff
-           return Hq(Hs.createTemplateExpression(cP(ss), function(ss) {
+           return Bt(as.createTemplateExpression(ak(ss), function(ss) {
```

#### 972. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25450` → after: `L25450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25450) · [Before (L25450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25450)

```diff
-           return Hq(Hs.createTemplateLiteralType(cP(!1), function() {
+           return Bt(as.createTemplateLiteralType(ak(!1), function() {
```

#### 973. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25463` → after: `L25463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25463) · [Before (L25463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25463)

```diff
-           return Hq(Hs.createTemplateLiteralTypeSpan(Ha(), QP(!1)), ss)
+           return Bt(as.createTemplateLiteralTypeSpan(co(), lk(!1)), ss)
```

#### 974. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25475` → after: `L25475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25475) · [Before (L25475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25475)

```diff
-           return Hq(Hs.createTemplateSpan(pM(ka), QP(ss)), Ms)
+           return Bt(as.createTemplateSpan(aC(go), lk(ss)), Cs)
```

#### 975. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25490` → after: `L25490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25490) · [Before (L25490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25490)

```diff
-             qs = bX(ss) ? Hs.createTemplateLiteralLikeNode(ss, bs.getTokenValue(), function(ss) {
+             ts = xx(ss) ? as.createTemplateLiteralLikeNode(ss, Ps.getTokenValue(), function(ss) {
```

#### 976. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25508` → after: `L25508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25508) · [Before (L25508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25508)

```diff
-           return Hq(Hs.createTypeReferenceNode(pP(), HP()), ss)
+           return Bt(as.createTypeReferenceNode(Bk(), bk()), ss)
```

#### 977. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25532` → after: `L25532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25532) · [Before (L25532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25532)

```diff
-           return rM(), Hq(Hs.createThisTypeNode(), ss)
+           return NC(), Bt(as.createThisTypeNode(), ss)
```

#### 978. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25538` → after: `L25538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25538) · [Before (L25538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25538)

```diff
-           return 110 !== uM() && 105 !== uM() || (Ms = Lq(), oq(59)), Hq(Hs.createParameterDeclaration(void 0, void 0, Ms, void 0, xP(), void 0), ss)
+           return 110 !== YC() && 105 !== YC() || (Cs = gt(), qt(59)), Bt(as.createParameterDeclaration(void 0, void 0, Cs, void 0, gk(), void 0), ss)
```

#### 979. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25545` → after: `L25545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25545) · [Before (L25545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25545)

```diff
-             const Ms = Hs.createJSDocNamepathType(void 0);
+             const Cs = as.createJSDocNamepathType(void 0);
```

#### 980. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25559` → after: `L25559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25559) · [Before (L25559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25559)

```diff
-           return bs.setSkipJsDocLeadingAsterisks(!1), Ms && (qs = Hq(Hs.createJSDocVariadicType(qs), ss)), 64 === uM() ? (rM(), Hq(Hs.createJSDocOptionalType(qs), ss)) : qs
+           return Ps.setSkipJsDocLeadingAsterisks(!1), Cs && (ts = Bt(as.createJSDocVariadicType(ts), ss)), 64 === YC() ? (NC(), Bt(as.createJSDocOptionalType(ts), ss)) : ts
```

#### 981. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25566-L25567` → after: `L25566-L25567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25566-L25567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25566-L25567) · [Before (L25566-L25567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25566-L25567)

```diff
-           let Ps, as;
-           Gq(96) && (Oa() || !Ia() ? Ps = Ha() : as = wa());
+           let ks, os;
+           At(96) && (Mo() || !Lo() ? ks = co() : os = sE());
```

#### 982. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25569-L25570` → after: `L25569-L25570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25569-L25570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25569-L25570) · [Before (L25569-L25570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25569-L25570)

```diff
-             bs = Hs.createTypeParameterDeclaration(Ms, qs, Ps, Ys);
-           return bs.expression = as, Hq(bs, ss)
+             Ps = as.createTypeParameterDeclaration(Cs, ts, ks, Es);
+           return Ps.expression = os, Bt(Ps, ss)
```

#### 983. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25589` → after: `L25589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25589) · [Before (L25589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25589)

```diff
-             as = ss ? nM((() => Ub(!0))) : IM((() => Ub(!0)));
+             os = ss ? bC((() => VP(!0))) : cC((() => VP(!0)));
```

#### 984. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25591-L25592` → after: `L25591-L25592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25591-L25592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25591-L25592) · [Before (L25591-L25592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25591-L25592)

```diff
-             const ss = Hs.createParameterDeclaration(as, void 0, Iq(!0), void 0, Ka(), void 0),
-               Ms = tM(as);
+             const ss = as.createParameterDeclaration(os, void 0, Kt(!0), void 0, Ko(), void 0),
+               Cs = XC(os);
```

#### 985. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25599` → after: `L25599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25599) · [Before (L25599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25599)

```diff
-           const gs = JM(Hq(Hs.createParameterDeclaration(as, bs, function(ss) {
+           const Os = TC(Bt(as.createParameterDeclaration(os, Ps, function(ss) {
```

#### 986. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25602` → after: `L25602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25602) · [Before (L25602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25602)

```diff
-           }(as), Zq(58), Ka(), xa()), qs), Ps);
+           }(os), St(58), Ko(), Uo()), ts), ks);
```

#### 987. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25619-L25620` → after: `L25619-L25620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25619-L25620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25619-L25620) · [Before (L25619-L25620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25619-L25620)

```diff
-           const as = 32 & ss ? dP(17, kP) : dP(16, (() => Ms ? AP(Ps) : fP(Ps, !1)));
-           return UM(qs), EM(Ps), as
+           const os = 32 & ss ? fk(17, Lk) : fk(16, (() => Cs ? ik(ks) : rk(ks, !1)));
+           return uC(ts), lC(ks), os
```

#### 988. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25638` → after: `L25638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25638) · [Before (L25638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25638)

```diff
-             as = CP(4),
+             os = Jk(4),
```

#### 989. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25641` → after: `L25641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25641) · [Before (L25641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25641)

```diff
-           return JM(Hq(180 === ss ? Hs.createCallSignature(Ps, as, Ys) : Hs.createConstructSignature(Ps, as, Ys), Ms), qs)
+           return TC(Bt(180 === ss ? as.createCallSignature(ks, os, Es) : as.createConstructSignature(ks, os, Es), Cs), ts)
```

#### 990. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25661` → after: `L25661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25661) · [Before (L25661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25661)

```diff
-             as = Ka();
+             os = Ko();
```

#### 991. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25663` → after: `L25663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25663) · [Before (L25663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25663)

```diff
-           return JM(Hq(Hs.createIndexSignature(qs, Ps, as), ss), Ms)
+           return TC(Bt(as.createIndexSignature(ts, ks, os), ss), Cs)
```

#### 992. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25681` → after: `L25681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25681) · [Before (L25681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25681)

```diff
-               as = Zq(58);
+               os = St(58);
```

#### 993. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25687` → after: `L25687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25687) · [Before (L25687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25687)

```diff
-               Ys = Hs.createMethodSignature(qs, Ps, as, ss, Ms, bs)
+               Es = as.createMethodSignature(ts, ks, os, ss, Cs, Ps)
```

#### 994. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25690` → after: `L25690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25690) · [Before (L25690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25690)

```diff
-               Ys = Hs.createPropertySignature(qs, Ps, as, ss), 64 === uM() && (Ys.initializer = xa())
+               Es = as.createPropertySignature(ts, ks, os, ss), 64 === YC() && (Es.initializer = Uo())
```

#### 995. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25732` → after: `L25732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25732) · [Before (L25732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25732)

```diff
-               return Hq(Hs.createTypeParameterDeclaration(void 0, Ms, qs, void 0), ss)
+               return Bt(as.createTypeParameterDeclaration(void 0, Cs, ts, void 0), ss)
```

#### 996. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25735-L25736` → after: `L25735-L25736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25735-L25736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25735-L25736) · [Before (L25735-L25736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25735-L25736)

```diff
-           let as;
-           oq(24), 58 !== uM() && 40 !== uM() && 41 !== uM() || (as = Wq(), 58 !== as.kind && oq(58));
+           let os;
+           qt(24), 58 !== YC() && 40 !== YC() && 41 !== YC() || (os = vt(), 58 !== os.kind && qt(58));
```

#### 997. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25740` → after: `L25740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25740) · [Before (L25740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25740)

```diff
-           return oq(20), Hq(Hs.createMappedTypeNode(Ms, qs, Ps, as, Ys, bs), ss)
+           return qt(20), Bt(as.createMappedTypeNode(Cs, ts, ks, os, Es, Ps), ss)
```

#### 998. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25745` → after: `L25745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25745) · [Before (L25745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25745)

```diff
-           if (Gq(26)) return Hq(Hs.createRestTypeNode(Ha()), ss);
+           if (At(26)) return Bt(as.createRestTypeNode(co()), ss);
```

#### 999. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25748` → after: `L25748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25748) · [Before (L25748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25748)

```diff
-             const ss = Hs.createOptionalTypeNode(Ms.type);
+             const ss = as.createOptionalTypeNode(Cs.type);
```

#### 1000. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25768` → after: `L25768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25768) · [Before (L25768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25768)

```diff
-               as = Zq(58);
+               os = St(58);
```

#### 1001. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25771` → after: `L25771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25771) · [Before (L25771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25771)

```diff
-             return JM(Hq(Hs.createNamedTupleMember(qs, Ps, as, Ys), ss), Ms)
+             return TC(Bt(as.createNamedTupleMember(ts, ks, os, Es), ss), Cs)
```

#### 1002. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L25789` → after: `L25789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR25789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L25789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/651.js#L25789) · [Before (L25789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/651.js#L25789)

```diff
-           const as = TP(),
+           const os = yk(),
```
