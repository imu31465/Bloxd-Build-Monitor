# Changed — Bundle Modifications Report (Part 014 / 144)

- **Updated at**: `2026-12-05T01:45 JST`
- **Part**: `14 / 144` (**388** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 013](part-013.md) · [Part 015 →](part-015.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/110.js` (d74n7s.47e0d8cb → tjvbl.ddc90569 · continued)

- **File**: `bundles/bloxd.io/chunks/js/110.js` (2872 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a)

#### 2109. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L22812` → after: `L22812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR22812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L22812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L22812) · [Before (L22812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L22812)

```diff
-                                 const rs = (0, QJ.t)(Xs, /\s+(?=[A-Z`"])/g, (0, QJ.p)(".!?")).flatMap((ss => !fs.isAddSentence(ss) || Fz.test(ss) ? [ss] : Bs ? [] : (Bs = !0, [fs.change])));
+                                 const bF = (0, UA.u)(iF, /\s+(?=[A-Z`"])/g, (0, UA.r)(".!?")).flatMap((FF => !KF.isAddSentence(FF) || RH.test(FF) ? [FF] : sF ? [] : (sF = !0, [KF.change])));
```

#### 2110. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L22824` → after: `L22824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR22824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L22824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L22824) · [Before (L22824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L22824)

```diff
-                               Gs[Es] = `${lF.exec(Gs[Es])[1]}replace the line \`${fs.replacedLine}\``;
+                               AF[oF] = `${US.exec(AF[oF])[1]}replace the line \`${KF.replacedLine}\``;
```

#### 2111. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L22834-L22835` → after: `L22834-L22835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR22834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L22834-L22835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L22834-L22835) · [Before (L22834-L22835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L22834-L22835)

```diff
-                                   const Xs = (null !== (xs = qs.get(Bs)) && void 0 !== xs ? xs : 0) + 1;
-                                   return qs.set(Bs, Xs), `${fs[1]}${Xs}${fs[3]}${ss.slice(fs[0].length)}`
+                                   const iF = (null !== (IF = rF.get(sF)) && void 0 !== IF ? IF : 0) + 1;
+                                   return rF.set(sF, iF), `${KF[1]}${iF}${KF[3]}${FF.slice(KF[0].length)}`
```

#### 2112. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L22859-L22861` → after: `L22859-L22861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR22859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L22859-L22861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L22859-L22861) · [Before (L22859-L22861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L22859-L22861)

```diff
-                               Sz = new RegExp(`^,?\\s*(?:that|which)\\s+(${Rz})(?:s|es)?\\b\\s*`, "i"),
-                               bz = new RegExp(`^,?\\s*(${Rz.replace(/e\|/g,"|").replace(/e$/,"")})ing\\b\\s*`, "i"),
-                               Wz = new RegExp(`^,?\\s*to\\s+(${Rz})\\b\\s*`, "i");
+                               xH = new RegExp(`^,?\\s*(?:that|which)\\s+(${CH})(?:s|es)?\\b\\s*`, "i"),
+                               aH = new RegExp(`^,?\\s*(${CH.replace(/e\|/g,"|").replace(/e$/,"")})ing\\b\\s*`, "i"),
+                               qH = new RegExp(`^,?\\s*to\\s+(${CH})\\b\\s*`, "i");
```

#### 2113. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L22875` → after: `L22875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR22875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L22875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L22875) · [Before (L22875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L22875)

```diff
-                                   Bs = null !== (xs = ez[fs]) && void 0 !== xs ? xs : ez[`${fs}e`];
+                                   sF = null !== (IF = LH[KF]) && void 0 !== IF ? IF : LH[`${KF}e`];
```

#### 2114. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L22908` → after: `L22908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR22908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L22908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L22908) · [Before (L22908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L22908)

```diff
-                                 Xs = null !== (ds = null === (xs = Gz.exec(Ys)) || void 0 === xs ? void 0 : xs[0]) && void 0 !== ds ? ds : "",
+                                 iF = null !== (cF = null === (IF = rH.exec(uF)) || void 0 === IF ? void 0 : IF[0]) && void 0 !== cF ? cF : "",
```

#### 2115. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L22910` → after: `L22910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR22910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L22910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L22910) · [Before (L22910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L22910)

```diff
-                                 Es = null !== (fs = null === (Bs = Yz.exec(rs)) || void 0 === Bs ? void 0 : Bs[0]) && void 0 !== fs ? fs : "";
+                                 oF = null !== (KF = null === (sF = GH.exec(bF)) || void 0 === sF ? void 0 : sF[0]) && void 0 !== KF ? KF : "";
```

#### 2116. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L22912` → after: `L22912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR22912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L22912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L22912) · [Before (L22912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L22912)

```diff
-                                 head: `${Gs[0]}${Xs}`,
+                                 head: `${AF[0]}${iF}`,
```

#### 2117. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L22923` → after: `L22923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR22923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L22923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L22923) · [Before (L22923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L22923)

```diff
-                               if (null === Gs || uz.test(null !== (xs = Gs[1]) && void 0 !== xs ? xs : "")) return null;
+                               if (null === AF || eH.test(null !== (IF = AF[1]) && void 0 !== IF ? IF : "")) return null;
```

#### 2118. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L22927` → after: `L22927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR22927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L22927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L22927) · [Before (L22927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L22927)

```diff
-                               Ys = Ys.slice(null !== (fs = null === Xs || void 0 === Xs ? void 0 : Xs[0].length) && void 0 !== fs ? fs : 0);
+                               uF = uF.slice(null !== (KF = null === iF || void 0 === iF ? void 0 : iF[0].length) && void 0 !== KF ? KF : 0);
```

#### 2119. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L22930` → after: `L22930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR22930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L22930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L22930) · [Before (L22930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L22930)

```diff
-                               if (null === rs) return /\bwelcome\b/i.test(null !== (Es = Gs[1]) && void 0 !== Es ? Es : "") ? "drop" : null;
+                               if (null === bF) return /\bwelcome\b/i.test(null !== (oF = AF[1]) && void 0 !== oF ? oF : "") ? "drop" : null;
```

#### 2120. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L22932-L22933` → after: `L22932-L22933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR22932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L22932-L22933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L22932-L22933) · [Before (L22932-L22933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L22932-L22933)

```diff
-                                 Ns = `change your welcome message ("${Ez(ds.text)}") so it also ${rs.verb} ${rs.after}`;
-                               return `${Bs.head}${qs}${""===qs&&/^[A-Z]/.test(Bs.text)?`C${Ns.slice(1)}`:Ns}`
+                                 GF = `change your welcome message ("${YH(cF.text)}") so it also ${bF.verb} ${bF.after}`;
+                               return `${sF.head}${rF}${""===rF&&/^[A-Z]/.test(sF.text)?`C${GF.slice(1)}`:GF}`
```

#### 2121. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L22950` → after: `L22950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR22950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L22950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L22950) · [Before (L22950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L22950)

```diff
-                               const rs = (null !== (fs = null !== (Bs = null !== (Gs = Xs[1]) && void 0 !== Gs ? Gs : Xs[2]) && void 0 !== Bs ? Bs : Xs[3]) && void 0 !== fs ? fs : Xs[4]).trim(),
+                               const bF = (null !== (KF = null !== (sF = null !== (AF = iF[1]) && void 0 !== AF ? AF : iF[2]) && void 0 !== sF ? sF : iF[3]) && void 0 !== KF ? KF : iF[4]).trim(),
```

#### 2122. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L22961` → after: `L22961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR22961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L22961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L22961) · [Before (L22961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L22961)

```diff
-                               return null === Ns ? "drop" : `${Ys.head}Your shop already has "${rs}": make it ${Cz[Ns[1].toLowerCase()]}${qs.slice(Ns[0].length)}`
+                               return null === GF ? "drop" : `${uF.head}Your shop already has "${bF}": make it ${OH[GF[1].toLowerCase()]}${rF.slice(GF[0].length)}`
```

#### 2123. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L22972-L22973` → after: `L22972-L22973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR22972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L22972-L22973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L22972-L22973) · [Before (L22972-L22973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L22972-L22973)

```diff
-                               const rs = Xz(null !== (xs = null !== (fs = null !== (Bs = Xs[1]) && void 0 !== Bs ? Bs : Xs[2]) && void 0 !== fs ? fs : Xs[3]) && void 0 !== xs ? xs : Xs[4]),
-                                 Es = (null !== (Gs = ds.calls) && void 0 !== Gs ? Gs : []).flatMap((ss => {
+                               const bF = kH(null !== (IF = null !== (KF = null !== (sF = iF[1]) && void 0 !== sF ? sF : iF[2]) && void 0 !== KF ? KF : iF[3]) && void 0 !== IF ? IF : iF[4]),
+                                 oF = (null !== (AF = cF.calls) && void 0 !== AF ? AF : []).flatMap((FF => {
```

#### 2124. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L22975` → after: `L22975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR22975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L22975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L22975) · [Before (L22975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L22975)

```diff
-                                   return "giveItem" === ss.name && Xz(null !== (ds = ss.strings[0]) && void 0 !== ds ? ds : "") === rs ? [YX(ss.where)] : []
+                                   return "giveItem" === FF.name && kH(null !== (cF = FF.strings[0]) && void 0 !== cF ? cF : "") === bF ? [uo(FF.where)] : []
```

#### 2125. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L22982` → after: `L22982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR22982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L22982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L22982) · [Before (L22982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L22982)

```diff
-                               return Es.length > 0 && (0 === qs.size ? !Ns : [...qs].every((ss => Es.includes(ss))))
+                               return oF.length > 0 && (0 === rF.size ? !GF : [...rF].every((FF => oF.includes(FF))))
```

#### 2126. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L22991` → after: `L22991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR22991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L22991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L22991) · [Before (L22991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L22991)

```diff
-                               const Xs = (null !== (xs = ds.calls) && void 0 !== xs ? xs : []).filter((ss => ss.strings.some((ss => /leaderboard/i.test(ss)))));
+                               const iF = (null !== (IF = cF.calls) && void 0 !== IF ? IF : []).filter((FF => FF.strings.some((FF => /leaderboard/i.test(FF)))));
```

#### 2127. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L22995-L22996` → after: `L22995-L22996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR22995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L22995-L22996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L22995-L22996) · [Before (L22995-L22996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L22995-L22996)

```diff
-                                 return /\bkills?\s*:/i.test(null !== (ds = ss.line) && void 0 !== ds ? ds : "")
-                               })) || (null !== (rs = ds.messages) && void 0 !== rs ? rs : []).some((ss => {
+                                 return /\bkills?\s*:/i.test(null !== (cF = FF.line) && void 0 !== cF ? cF : "")
+                               })) || (null !== (bF = cF.messages) && void 0 !== bF ? bF : []).some((FF => {
```

#### 2128. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23005` → after: `L23005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23005) · [Before (L23005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23005)

```diff
-                                 return (null !== (ds = ss.line) && void 0 !== ds ? ds : "").toLowerCase().includes(Es)
+                                 return (null !== (cF = FF.line) && void 0 !== cF ? cF : "").toLowerCase().includes(oF)
```

#### 2129. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23042` → after: `L23042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23042) · [Before (L23042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23042)

```diff
-                                     ps = wz.test(`${Fs}\n${is}`) || "" !== Os && Os === Vz(Vs.text),
+                                     VF = SH.test(`${BF}\n${JF}`) || "" !== SF && SF === tH(zF.text),
```

#### 2130. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23045` → after: `L23045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23045) · [Before (L23045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23045)

```diff
-                                   const gs = ps ? Ls.trim() : /[.!?]$/.test(Vs.text.trim()) ? `${Vs.text.trim()} ${us}` : `${Vs.text.trim()}. ${us}`,
+                                   const RF = VF ? YF.trim() : /[.!?]$/.test(zF.text.trim()) ? `${zF.text.trim()} ${tF}` : `${zF.text.trim()}. ${tF}`,
```

#### 2131. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23049-L23050` → after: `L23049-L23050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23049-L23050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23049-L23050) · [Before (L23049-L23050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23049-L23050)

```diff
-                                     bs = `${Vs.line.slice(0,Rs.start)}${dB(gs,Rs.quote)}${Vs.line.slice(Rs.end)}`,
-                                     Ws = `Change your welcome message ("${Ez(Vs.text)}") to "${gs}".`,
+                                     eF = `${zF.line.slice(0,fF.start)}${WA(RF,fF.quote)}${zF.line.slice(fF.end)}`,
+                                     DF = `Change your welcome message ("${YH(zF.text)}") to "${RF}".`,
```

#### 2132. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23058` → after: `L23058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23058) · [Before (L23058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23058)

```diff
-                                     newCode: [`${Ss}${bs}`],
+                                     newCode: [`${MF}${eF}`],
```

#### 2133. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23081` → after: `L23081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23081) · [Before (L23081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23081)

```diff
-                                 if (WY.test(ss) && (Ks = !Ks), !Ks && /^##\s/.test(ss) && (qs = Os, Ns = /track|measure/i.test(ss)), null !== Xs && Os === Xs.start) Es.set(qs, (null !== (Vs = Es.get(qs)) && void 0 !== Vs ? Vs : 0) + 1);
+                                 if (Db.test(FF) && (kF = !kF), !kF && /^##\s/.test(FF) && (rF = SF, GF = /track|measure/i.test(FF)), null !== iF && SF === iF.start) oF.set(rF, (null !== (zF = oF.get(rF)) && void 0 !== zF ? zF : 0) + 1);
```

#### 2134. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23087` → after: `L23087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23087) · [Before (L23087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23087)

```diff
-                                 if (Es.set(qs, (null !== (ws = Es.get(qs)) && void 0 !== ws ? ws : 0) + 1), null !== Xs && Os > Xs.start && Os < Xs.end && /^\s*\d+[.)]/.test(ss)) {
+                                 if (oF.set(rF, (null !== (QF = oF.get(rF)) && void 0 !== QF ? QF : 0) + 1), null !== iF && SF > iF.start && SF < iF.end && /^\s*\d+[.)]/.test(FF)) {
```

#### 2135. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23094-L23095` → after: `L23094-L23095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23094-L23095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23094-L23095) · [Before (L23094-L23095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23094-L23095)

```diff
-                                   ps = null !== (Ls = null !== Gs && void 0 !== Gs ? Gs : Fs) && void 0 !== Ls ? Ls : null === is ? null : "drop",
-                                   us = null !== Gs ? "drop" === Gs ? "welcomeDropped" : "welcomeIdea" : null !== Fs ? "drop" === Fs ? "shopDropped" : "shopItem" : null !== is && void 0 !== is ? is : "givenDropped";
+                                   VF = null !== (YF = null !== AF && void 0 !== AF ? AF : BF) && void 0 !== YF ? YF : null === JF ? null : "drop",
+                                   tF = null !== AF ? "drop" === AF ? "welcomeDropped" : "welcomeIdea" : null !== BF ? "drop" === BF ? "shopDropped" : "shopItem" : null !== JF && void 0 !== JF ? JF : "givenDropped";
```

#### 2136. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23107` → after: `L23107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23107) · [Before (L23107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23107)

```diff
-                                 if ("drop" === Os.to) Fs.set(Os.section, (null !== (is = Fs.get(Os.section)) && void 0 !== is ? is : 0) + 1)
+                                 if ("drop" === SF.to) BF.set(SF.section, (null !== (JF = BF.get(SF.section)) && void 0 !== JF ? JF : 0) + 1)
```

#### 2137. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23160` → after: `L23160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23160) · [Before (L23160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23160)

```diff
-                               return new RegExp(`(?:^|[^\\p{L}\\p{N}])${xs}(?![\\p{L}\\p{N}])`, "iu").test(ss)
+                               return new RegExp(`(?:^|[^\\p{L}\\p{N}])${IF}(?![\\p{L}\\p{N}])`, "iu").test(FF)
```

#### 2138. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23173-L23174` → after: `L23173-L23174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23173-L23174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23173-L23174) · [Before (L23173-L23174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23173-L23174)

```diff
-                                   for (const [Ys] of(0, QJ.g)(ss, /\/[a-z][\w-]*/gi, (0, QJ.j)("\\w/"))) fs.push(Ys);
-                                 const Bs = (null !== (xs = ds.calls) && void 0 !== xs ? xs : []).flatMap((ss => /^createShopItem/.test(ss.name) && void 0 !== ss.strings[0] ? [ss.strings[0]] : [])),
+                                   for (const [uF] of(0, UA.g)(FF, /\/[a-z][\w-]*/gi, (0, UA.k)("\\w/"))) KF.push(uF);
+                                 const sF = (null !== (IF = cF.calls) && void 0 !== IF ? IF : []).flatMap((FF => /^createShopItem/.test(FF.name) && void 0 !== FF.strings[0] ? [FF.strings[0]] : [])),
```

#### 2139. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23188` → after: `L23188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23188) · [Before (L23188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23188)

```diff
-                               return ss.length > Mz ? `${ss.slice(0,Mz-1).trimEnd()}\u2026` : ss
+                               return FF.length > vH ? `${FF.slice(0,vH-1).trimEnd()}\u2026` : FF
```

#### 2140. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23192` → after: `L23192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23192) · [Before (L23192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23192)

```diff
-                               return /[.!?]$/.test(ss.trim()) ? ss.trim() : `${ss.trim()}.`
+                               return /[.!?]$/.test(FF.trim()) ? FF.trim() : `${FF.trim()}.`
```

#### 2141. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23205-L23207` → after: `L23205-L23207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23205-L23207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23205-L23207) · [Before (L23205-L23207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23205-L23207)

```diff
-                                     Ys = Gs[1][0] === Gs[1][0].toUpperCase() ? `${fs[0].toUpperCase()}${fs.slice(1)}` : fs,
-                                     Xs = `${null!==(xs=Gs[2])&&void 0!==xs?xs:""}${Gs[3]}`;
-                                   return `${ss.slice(0,Gs.index)}${Ys} "${ds}" to your ${Xs}${ss.slice(Gs.index+Gs[0].length)}`
+                                     uF = AF[1][0] === AF[1][0].toUpperCase() ? `${KF[0].toUpperCase()}${KF.slice(1)}` : KF,
+                                     iF = `${null!==(IF=AF[2])&&void 0!==IF?IF:""}${AF[3]}`;
+                                   return `${FF.slice(0,AF.index)}${uF} "${cF}" to your ${iF}${FF.slice(AF.index+AF[0].length)}`
```

#### 2142. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23234` → after: `L23234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23234) · [Before (L23234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23234)

```diff
-                                 const Xs = (null !== (fs = ds.messages) && void 0 !== fs ? fs : []).filter((ss => void 0 !== ss.line && null !== fa(ss.line, ss.text) && !ss.text.includes("\u2026"))),
+                                 const iF = (null !== (KF = cF.messages) && void 0 !== KF ? KF : []).filter((FF => void 0 !== FF.line && null !== iO(FF.line, FF.text) && !FF.text.includes("\u2026"))),
```

#### 2143. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23239` → after: `L23239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23239) · [Before (L23239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23239)

```diff
-                                   return null !== (Es = Xs.find((ds => ds.line.trim().replace(/;\s*$/, "").replace(/\s+/g, "") === ss))) && void 0 !== Es ? Es : null
+                                   return null !== (oF = iF.find((cF => cF.line.trim().replace(/;\s*$/, "").replace(/\s+/g, "") === FF))) && void 0 !== oF ? oF : null
```

#### 2144. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23243` → after: `L23243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23243) · [Before (L23243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23243)

```diff
-                                 const Ns = Xs.filter((ss => YX(ss.where) === qs && new RegExp(`\\bapi\\.${xs}\\s*\\(`).test(ss.line))),
+                                 const GF = iF.filter((FF => uo(FF.where) === rF && new RegExp(`\\bapi\\.${IF}\\s*\\(`).test(FF.line))),
```

#### 2145. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23251` → after: `L23251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23251) · [Before (L23251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23251)

```diff
-                               if (0 === ps.length || !hz.test(`${is}\n${Os}`)) return null;
+                               if (0 === VF.length || !cO.test(`${JF}\n${SF}`)) return null;
```

#### 2146. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23256` → after: `L23256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23256) · [Before (L23256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23256)

```diff
-                                   if (null === xs) return `${Ya(ss)} ${Ya(ds)}`;
+                                   if (null === IF) return `${GO(FF)} ${GO(cF)}`;
```

#### 2147. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23258` → after: `L23258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23258) · [Before (L23258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23258)

```diff
-                                   return "" === fs ? `${xs[1]} ${Ya(ds)}` : `${xs[1]} ${Ya(ds)} ${fs}`
+                                   return "" === KF ? `${IF[1]} ${GO(cF)}` : `${IF[1]} ${GO(cF)} ${KF}`
```

#### 2148. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23262-L23263` → after: `L23262-L23263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23262-L23263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23262-L23263) · [Before (L23262-L23263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23262-L23263)

```diff
-                                 Ss = `${Fs.line.slice(0,es.start)}${dB(gs,es.quote)}${Fs.line.slice(es.end)}`,
-                                 bs = `Change your ${/\bwelcome\b/i.test(Fs.text)?`welcome message ("${Ga(Fs.text)}")`:`"${Ga(Fs.text)}" message in ${YX(Fs.where)}`} so it also says "${us}".`,
+                                 MF = `${BF.line.slice(0,pF.start)}${WA(RF,pF.quote)}${BF.line.slice(pF.end)}`,
+                                 eF = `Change your ${/\bwelcome\b/i.test(BF.text)?`welcome message ("${rO(BF.text)}")`:`"${rO(BF.text)}" message in ${uo(BF.where)}`} so it also says "${tF}".`,
```

#### 2149. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23272` → after: `L23272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23272) · [Before (L23272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23272)

```diff
-                                 newCode: [`${Rs}${Ss}`],
+                                 newCode: [`${fF}${MF}`],
```

#### 2150. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23280` → after: `L23280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23280) · [Before (L23280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23280)

```diff
-                                 null !== ds && null !== fs && (ss[Hs] = `${ds[0]}${fs[1]}${bs}`)
+                                 null !== cF && null !== KF && (FF[CF] = `${cF[0]}${KF[1]}${eF}`)
```

#### 2151. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23298` → after: `L23298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23298) · [Before (L23298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23298)

```diff
-                               const [, Bs, Gs, Ys, Xs, rs] = fs, Es = (null !== (xs = ds.messages) && void 0 !== xs ? xs : []).find((ss => xa(ss.text) === xa(Xs)));
+                               const [, sF, AF, uF, iF, bF] = KF, oF = (null !== (IF = cF.messages) && void 0 !== IF ? IF : []).find((FF => uO(FF.text) === uO(iF)));
```

#### 2152. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23303` → after: `L23303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23303) · [Before (L23303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23303)

```diff
-                                 to: `${Bs}${Gs}hange your "${Xs}" message in ${YX(Es.where)} so it also says "${Ys}"${rs}`,
+                                 to: `${sF}${AF}hange your "${iF}" message in ${uo(oF.where)} so it also says "${uF}"${bF}`,
```

#### 2153. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23309` → after: `L23309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23309) · [Before (L23309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23309)

```diff
-                               wa = new RegExp(`\\b(?:the|your)\\s+(${[...Na,...Ka].join("|")})\\s+(?:(?:\`[^\`\\n]+\`|[A-Za-z-]+)\\s+){0,2}?(?:message|line)\\b`, "gi"),
+                               SO = new RegExp(`\\b(?:the|your)\\s+(${[...BO,...JO].join("|")})\\s+(?:(?:\`[^\`\\n]+\`|[A-Za-z-]+)\\s+){0,2}?(?:message|line)\\b`, "gi"),
```

#### 2154. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23338` → after: `L23338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23338) · [Before (L23338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23338)

```diff
-                               const fs = null !== (xs = null === ds || void 0 === ds ? void 0 : ds.messageOrders) && void 0 !== xs ? xs : [];
+                               const KF = null !== (IF = null === cF || void 0 === cF ? void 0 : cF.messageOrders) && void 0 !== IF ? IF : [];
```

#### 2155. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23406` → after: `L23406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23406) · [Before (L23406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23406)

```diff
-                               return `(?:\\b${ss}s?(?:_start)?[\\s:#]*\\d+\\b|\\b\\d+\\s+${ss}s?\\b)`
+                               return `(?:\\b${FF}s?(?:_start)?[\\s:#]*\\d+\\b|\\b\\d+\\s+${FF}s?\\b)`
```

#### 2156. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23451-L23453` → after: `L23451-L23453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23451-L23453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23451-L23453) · [Before (L23451-L23453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23451-L23453)

```diff
-                                 Ys = `[\\w'\u2019-]+${Gs}`,
-                                 Xs = `(?:['\u2019]s)?${Gs}(?:${Ys}){0,${Sa}}?`,
-                                 rs = new RegExp(`(?:^|[^\\w-])${fs}(?![\\w-])${Xs}${Bs}|${Bs}${Xs}(?:${Ys})?${fs}(?![\\w-])`, "i");
+                                 uF = `[\\w'\u2019-]+${AF}`,
+                                 iF = `(?:['\u2019]s)?${AF}(?:${uF}){0,${xO}}?`,
+                                 bF = new RegExp(`(?:^|[^\\w-])${KF}(?![\\w-])${iF}${sF}|${sF}${iF}(?:${uF})?${KF}(?![\\w-])`, "i");
```

#### 2157. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23458-L23459` → after: `L23458-L23459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23458-L23459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23458-L23459) · [Before (L23458-L23459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23458-L23459)

```diff
-                               const xs = new RegExp(`\\b(${ds})\\s+\\d+`, "i").exec(ss);
-                               return null === xs ? ds : xs[1]
+                               const IF = new RegExp(`\\b(${cF})\\s+\\d+`, "i").exec(FF);
+                               return null === IF ? cF : IF[1]
```

#### 2158. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23464` → after: `L23464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23464) · [Before (L23464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23464)

```diff
-                               return (null !== (ds = null === ss || void 0 === ss ? void 0 : ss.ordinals) && void 0 !== ds ? ds : []).filter((ss => /^[a-z]{3,20}$/.test(ss.thing)))
+                               return (null !== (cF = null === FF || void 0 === FF ? void 0 : FF.ordinals) && void 0 !== cF ? cF : []).filter((FF => /^[a-z]{3,20}$/.test(FF.thing)))
```

#### 2159. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23482` → after: `L23482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23482) · [Before (L23482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23482)

```diff
-                                 const ds = `${rs.unit}\n${rs.n}`;
+                                 const cF = `${bF.unit}\n${bF.n}`;
```

#### 2160. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23485-L23487` → after: `L23485-L23487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23485-L23487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23485-L23487) · [Before (L23485-L23487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23485-L23487)

```diff
-                                   Es = new RegExp(`(?:^|[^\\w-])${ea}\\s+(?:the|your)\\s+${ga}$`, "i"),
-                                   qs = new RegExp(`${fs}(?![\\w-])`, "gi"),
-                                   Ns = "final" === rs.thing ? ` (${Ta(ss,rs.unit)} ${rs.n})` : ` ${"round"===rs.unit?"in":"on"} ${Ta(ss,rs.unit)} ${rs.n}`,
+                                   oF = new RegExp(`(?:^|[^\\w-])${LO}\\s+(?:the|your)\\s+${DO}$`, "i"),
+                                   rF = new RegExp(`${KF}(?![\\w-])`, "gi"),
+                                   GF = "final" === bF.thing ? ` (${yO(FF,bF.unit)} ${bF.n})` : ` ${"round"===bF.unit?"in":"on"} ${yO(FF,bF.unit)} ${bF.n}`,
```

#### 2161. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23489-L23490` → after: `L23489-L23490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23489-L23490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23489-L23490) · [Before (L23489-L23490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23489-L23490)

```diff
-                                   ws = new RegExp(`(?:^|[^\\d.,])${rs.n}(?!\\d|[.,]\\d)`),
-                                   Ls = Ha(Bs, Gs, qs, (0, QJ.j)("\\w-"));
+                                   QF = new RegExp(`(?:^|[^\\d.,])${bF.n}(?!\\d|[.,]\\d)`),
+                                   YF = TO(sF, AF, rF, (0, UA.k)("\\w-"));
```

#### 2162. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23497` → after: `L23497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23497) · [Before (L23497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23497)

```diff
-                                 xs.has(Vs) || !Es.test(Os.slice(0, Fs)) || /^(?:['\u2019]s\b|-)/.test(Os.slice(ps)) || ws.test(Os.slice(us, gs)) || Ks.test(Os.slice(ps, gs)) || !Ra.test(Os.slice(ps)) || (Bs[Vs] = `${Os.slice(0,ps)}${Ns}${Os.slice(ps)}`, Ys.push({
+                                 IF.has(zF) || !oF.test(SF.slice(0, BF)) || /^(?:['\u2019]s\b|-)/.test(SF.slice(VF)) || QF.test(SF.slice(tF, RF)) || kF.test(SF.slice(VF, RF)) || !CO.test(SF.slice(VF)) || (sF[zF] = `${SF.slice(0,VF)}${GF}${SF.slice(VF)}`, uF.push({
```

#### 2163. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23499` → after: `L23499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23499) · [Before (L23499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23499)

```diff
-                                   text: `${Os.slice(Fs,ps)}${Ns}`
+                                   text: `${SF.slice(BF,VF)}${GF}`
```

#### 2164. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23503` → after: `L23503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23503) · [Before (L23503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23503)

```diff
-                                 markdown: 0 === Ys.length ? ss : Bs.join("\n"),
+                                 markdown: 0 === uF.length ? FF : sF.join("\n"),
```

#### 2165. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23542` → after: `L23542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23542) · [Before (L23542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23542)

```diff
-                                 sections: ss.sections.map(((ss, ds) => qs[ds + 1] === ss.markdown ? ss : {
+                                 sections: FF.sections.map(((FF, cF) => rF[cF + 1] === FF.markdown ? FF : {
```

#### 2166. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23552` → after: `L23552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23552) · [Before (L23552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23552)

```diff
-                                 Bs = null !== (xs = null === ss || void 0 === ss ? void 0 : ss.ordinals) && void 0 !== xs ? xs : [],
+                                 sF = null !== (IF = null === FF || void 0 === FF ? void 0 : FF.ordinals) && void 0 !== IF ? IF : [],
```

#### 2167. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23558` → after: `L23558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23558) · [Before (L23558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23558)

```diff
-                                   return `${ds}\n${xs}`
+                                   return `${cF}\n${IF}`
```

#### 2168. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23572` → after: `L23572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23572) · [Before (L23572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23572)

```diff
-                                 })).filter((ss => "final" !== ss)), qs = Es.includes("boss") ? "boss" : null !== (Ys = Es[0]) && void 0 !== Ys ? Ys : null;
+                                 })).filter((FF => "final" !== FF)), rF = oF.includes("boss") ? "boss" : null !== (uF = oF[0]) && void 0 !== uF ? uF : null;
```

#### 2169. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23581` → after: `L23581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23581) · [Before (L23581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23581)

```diff
-                                   const xs = rs ? `${ds("your last")} ${ss}, ${ds("with the")} ${qs}` : `${ds("your")} ${qs} ${ss}`;
+                                   const IF = bF ? `${cF("your last")} ${FF}, ${cF("with the")} ${rF}` : `${cF("your")} ${rF} ${FF}`;
```

#### 2170. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23587-L23588` → after: `L23587-L23588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23587-L23588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23587-L23588) · [Before (L23587-L23588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23587-L23588)

```diff
-                                   paren: `${ds("your last")} ${ss}`,
-                                   inline: `${ds("your last")} ${ss}`
+                                   paren: `${cF("your last")} ${FF}`,
+                                   inline: `${cF("your last")} ${FF}`
```

#### 2171. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23596-L23597` → after: `L23596-L23597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23596-L23597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23596-L23597) · [Before (L23596-L23597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23596-L23597)

```diff
-                               return 0 === ds.size ? [...ss] : ss.map((ss => "string" !== typeof ss ? ss : ss.replace(/\b(wave|level|round|stage)\s+(\d+)\b(?![\d.,]\d)(\s*\(|\s*\u2192)?/gi, ((ss, fs, Bs, Gs) => {
-                                 const Ys = `${fs.toLowerCase()}\n${Bs}`,
+                               return 0 === cF.size ? [...FF] : FF.map((FF => "string" !== typeof FF ? FF : FF.replace(/\b(wave|level|round|stage)\s+(\d+)\b(?![\d.,]\d)(\s*\(|\s*\u2192)?/gi, ((FF, KF, sF, AF) => {
+                                 const uF = `${KF.toLowerCase()}\n${sF}`,
```

#### 2172. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23599` → after: `L23599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23599) · [Before (L23599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23599)

```diff
-                                 return void 0 === Xs || xs.has(Ys) || null !== Gs && void 0 !== Gs && Gs.includes("\u2192") ? ss : (xs.add(Ys), void 0 === Gs ? `${fs} ${Bs} (${Xs.paren})` : `${fs} ${Bs}, ${Xs.inline}${Gs}`)
+                                 return void 0 === iF || IF.has(uF) || null !== AF && void 0 !== AF && AF.includes("\u2192") ? FF : (IF.add(uF), void 0 === AF ? `${KF} ${sF} (${iF.paren})` : `${KF} ${sF}, ${iF.inline}${AF}`)
```

#### 2173. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23634` → after: `L23634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23634) · [Before (L23634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23634)

```diff
-                                 keep: (0, QJ.h)(/\b(?:iron|items?|mobs?|blocks?|ores?|loot|chests?|resources?|gold)\s+$/i),
+                                 keep: (0, UA.i)(/\b(?:iron|items?|mobs?|blocks?|ores?|loot|chests?|resources?|gold)\s+$/i),
```

#### 2174. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23695` → after: `L23695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23695) · [Before (L23695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23695)

```diff
-                               return new RegExp(`\\b(?:from|is|currently|now)\\s+${xs}(?![\\d.,]*\\d)|(?:^|[^\\d.,])${xs}(?:\\s*(?:seconds?|secs?|ms|milliseconds?|coins|gold))?\\s*(?:to|->|\u2192)\\s*\\d`, "i").test(ss.replace(/(\d),(?=\d{3}\b)/g, "$1"))
+                               return new RegExp(`\\b(?:from|is|currently|now)\\s+${IF}(?![\\d.,]*\\d)|(?:^|[^\\d.,])${IF}(?:\\s*(?:seconds?|secs?|ms|milliseconds?|coins|gold))?\\s*(?:to|->|\u2192)\\s*\\d`, "i").test(FF.replace(/(\d),(?=\d{3}\b)/g, "$1"))
```

#### 2175. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23700` → after: `L23700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23700) · [Before (L23700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23700)

```diff
-                               return new RegExp(`(?:^|\\W)${nJ(ds)}(?![\\w])`).test(ss)
+                               return new RegExp(`(?:^|\\W)${nA(cF)}(?![\\w])`).test(FF)
```

#### 2176. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23736` → after: `L23736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23736) · [Before (L23736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23736)

```diff
-                                 } = Es[0], Ks = qs.split(".").pop(), ws = /(?:ms|millis?)$/i.test(Ks) || /\*\s*1000$/.test(Ns) ? tA(/ms$/i.test(Ks) ? Ks : `${Ks}_MS`, Ns.trim()) : null, Ls = null === ws ? null : /^[\d.]+/.exec(ws)[0];
+                                 } = oF[0], kF = rF.split(".").pop(), QF = /(?:ms|millis?)$/i.test(kF) || /\*\s*1000$/.test(GF) ? FH(/ms$/i.test(kF) ? kF : `${kF}_MS`, GF.trim()) : null, YF = null === QF ? null : /^[\d.]+/.exec(QF)[0];
```

#### 2177. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23747` → after: `L23747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23747) · [Before (L23747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23747)

```diff
-                                     return `${ss} (\`${qs}${Gs?"":` = ${Ns.trim()}${null===ws?"":` // ${ws}`}`}\`)`
+                                     return `${FF} (\`${rF}${AF?"":` = ${GF.trim()}${null===QF?"":` // ${QF}`}`}\`)`
```

#### 2178. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23758` → after: `L23758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23758) · [Before (L23758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23758)

```diff
-                                 const fs = null !== (xs = ss.calls) && void 0 !== xs ? xs : null;
+                                 const KF = null !== (IF = FF.calls) && void 0 !== IF ? IF : null;
```

#### 2179. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23830` → after: `L23830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23830) · [Before (L23830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23830)

```diff
-                                   phrase: new RegExp(`\\b(?:the|your|their|a|an)\\s+(?:(?:free|starter|starting)\\s+)?${ss}\\b(?!\\s*-)`, "i"),
+                                   phrase: new RegExp(`\\b(?:the|your|their|a|an)\\s+(?:(?:free|starter|starting)\\s+)?${FF}\\b(?!\\s*-)`, "i"),
```

#### 2180. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23840` → after: `L23840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23840) · [Before (L23840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23840)

```diff
-                                     return [/^[A-Z]/.test(fs) ? `${Es[0].toUpperCase()}${Es.slice(1)}` : Es, ...Bs, Gs].join(" ")
+                                     return [/^[A-Z]/.test(KF) ? `${oF[0].toUpperCase()}${oF.slice(1)}` : oF, ...sF, AF].join(" ")
```

#### 2181. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23862` → after: `L23862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23862) · [Before (L23862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23862)

```diff
-                                   return [`\`${ds}\``, `${ds}:`, `"${ds}"`, `${ds} event`]
+                                   return [`\`${cF}\``, `${cF}:`, `"${cF}"`, `${cF} event`]
```

#### 2182. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23870` → after: `L23870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23870) · [Before (L23870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23870)

```diff
-                                 rewrite: ss => `${ss} (logged as \`${Ys}\`)`
+                                 rewrite: FF => `${FF} (logged as \`${uF}\`)`
```

#### 2183. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23878` → after: `L23878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23878) · [Before (L23878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23878)

```diff
-                                 rewrite: ss => `${ss} (logged as \`${Xs}\`)`
+                                 rewrite: FF => `${FF} (logged as \`${iF}\`)`
```

#### 2184. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23898` → after: `L23898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23898) · [Before (L23898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23898)

```diff
-                                     return ds.includes(fs) ? `${xs} (logged as \`${ss}: ${fs}\`)` : null
+                                     return cF.includes(KF) ? `${IF} (logged as \`${FF}: ${KF}\`)` : null
```

#### 2185. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23916` → after: `L23916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23916) · [Before (L23916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23916)

```diff
-                                 if (null !== Xs && Xs !== fs[0]) return `${ss.slice(0,Bs)}${Xs}${ss.slice(Gs)}`
+                                 if (null !== iF && iF !== KF[0]) return `${FF.slice(0,sF)}${iF}${FF.slice(AF)}`
```

#### 2186. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23967-L23971` → after: `L23967-L23971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR23967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L23967-L23971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L23967-L23971) · [Before (L23967-L23971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L23967-L23971)

```diff
-                               Jl = new RegExp(String.raw`(${fl})\s*,\s*(${fl})\s*,\s*(${fl})(?![\w.])`, "g"),
-                               Bl = (0, QJ.j)("\\w."),
-                               Gl = new RegExp(String.raw`(\bapi\s*\.\s*setPosition\s*\(\s*[A-Za-z_$][\w$.[\]]*\s*,\s*)(\[\s*)?(${fl}|x)(\s*,\s*)(${fl}|y)(\s*,\s*)(${fl}|z)(\s*\]?\s*\))`, "g"),
-                               Yl = new RegExp(String.raw`(\bapi\s*\.\s*setBlock\s*\(\s*)(\[\s*)?(${fl}|x)(\s*,\s*)(${fl}|y)(\s*,\s*)(${fl}|z)(\s*\]?\s*,)`, "g"),
-                               Xl = new RegExp(String.raw`^(.*?)\breturn\s*\[\s*(${fl})\s*,\s*(${fl})\s*,\s*(${fl})\s*\]`),
+                               bU = new RegExp(String.raw`(${iU})\s*,\s*(${iU})\s*,\s*(${iU})(?![\w.])`, "g"),
+                               oU = (0, UA.k)("\\w."),
+                               rU = new RegExp(String.raw`(\bapi\s*\.\s*setPosition\s*\(\s*[A-Za-z_$][\w$.[\]]*\s*,\s*)(\[\s*)?(${iU}|x)(\s*,\s*)(${iU}|y)(\s*,\s*)(${iU}|z)(\s*\]?\s*\))`, "g"),
+                               GU = new RegExp(String.raw`(\bapi\s*\.\s*setBlock\s*\(\s*)(\[\s*)?(${iU}|x)(\s*,\s*)(${iU}|y)(\s*,\s*)(${iU}|z)(\s*\]?\s*,)`, "g"),
+                               kU = new RegExp(String.raw`^(.*?)\breturn\s*\[\s*(${iU})\s*,\s*(${iU})\s*,\s*(${iU})\s*\]`),
```

#### 2187. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24003` → after: `L24003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24003) · [Before (L24003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24003)

```diff
-                                     const Gs = null !== (Bs = xs.get(ss)) && void 0 !== Bs ? Bs : new Map;
+                                     const AF = null !== (sF = IF.get(FF)) && void 0 !== sF ? sF : new Map;
```

#### 2188. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24018` → after: `L24018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24018) · [Before (L24018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24018)

```diff
-                                   for (const Gs of [...ss.callbacks, ...null !== (xs = ss.functions) && void 0 !== xs ? xs : []]) {
+                                   for (const AF of [...FF.callbacks, ...null !== (IF = FF.functions) && void 0 !== IF ? IF : []]) {
```

#### 2189. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24041` → after: `L24041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24041) · [Before (L24041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24041)

```diff
-                                     of [...null !== (fs = ss.messages) && void 0 !== fs ? fs : [], ...null !== (Bs = ss.calls) && void 0 !== Bs ? Bs : []]) {
+                                     of [...null !== (KF = FF.messages) && void 0 !== KF ? KF : [], ...null !== (sF = FF.calls) && void 0 !== sF ? sF : []]) {
```

#### 2190. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24050` → after: `L24050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24050) · [Before (L24050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24050)

```diff
-                                     text: `${Gs.name} = ${Gs.value}`,
+                                     text: `${AF.name} = ${AF.value}`,
```

#### 2191. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24066` → after: `L24066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24066) · [Before (L24066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24066)

```diff
-                                     test: `${null!==Ys&&void 0!==Ys?Ys:""} ${Bs.slice(0,ss.index)}`,
+                                     test: `${null!==uF&&void 0!==uF?uF:""} ${sF.slice(0,FF.index)}`,
```

#### 2192. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24070` → after: `L24070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24070) · [Before (L24070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24070)

```diff
-                                     test: `${null!==Ys&&void 0!==Ys?Ys:""} ${xs[1]}`,
+                                     test: `${null!==uF&&void 0!==uF?uF:""} ${IF[1]}`,
```

#### 2193. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24076` → after: `L24076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24076) · [Before (L24076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24076)

```diff
-                                 fs(Es ? il(rs.test, !1) : null !== qs && void 0 !== qs ? qs : il(Gs, !1), rs.position, Gs)
+                                 KF(oF ? pU(bF.test, !1) : null !== rF && void 0 !== rF ? rF : pU(AF, !1), bF.position, AF)
```

#### 2194. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24094-L24096` → after: `L24094-L24096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24094-L24096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24094-L24096) · [Before (L24094-L24096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24094-L24096)

```diff
-                                     if (null === ss || "" === ss[1] || !new RegExp(`^${fl}$`).test(Ys)) continue;
-                                     const Xs = null !== (fs = ds.get(ss[1])) && void 0 !== fs ? fs : {};
-                                     Xs[ss[2].toLowerCase()] = Ys, ds.set(ss[1], Xs), xs.set(ss[1], [...null !== (Bs = xs.get(ss[1])) && void 0 !== Bs ? Bs : [], Gs])
+                                     if (null === FF || "" === FF[1] || !new RegExp(`^${iU}$`).test(uF)) continue;
+                                     const iF = null !== (KF = cF.get(FF[1])) && void 0 !== KF ? KF : {};
+                                     iF[FF[2].toLowerCase()] = uF, cF.set(FF[1], iF), IF.set(FF[1], [...null !== (sF = IF.get(FF[1])) && void 0 !== sF ? sF : [], AF])
```

#### 2195. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24129-L24131` → after: `L24129-L24131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24129-L24131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24129-L24131) · [Before (L24129-L24131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24129-L24131)

```diff
-                               if (new RegExp(String.raw`\b(?:const|let|var)\s+(?:\[[^\]]*\b${ss}\b|\{[^}]*\b${ss}\b|${ss}\b)|\(([^()]*\b)?${ss}\b[^()]*\)\s*=>`).test(ds)) return !0;
-                               const rs = new Set(null !== (Bs = xs.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== Bs ? Bs : []),
-                                 Es = [...null !== (Gs = fs.messages) && void 0 !== Gs ? Gs : [], ...null !== (Ys = fs.calls) && void 0 !== Ys ? Ys : []].flatMap((ss => {
+                               if (new RegExp(String.raw`\b(?:const|let|var)\s+(?:\[[^\]]*\b${FF}\b|\{[^}]*\b${FF}\b|${FF}\b)|\(([^()]*\b)?${FF}\b[^()]*\)\s*=>`).test(cF)) return !0;
+                               const bF = new Set(null !== (sF = IF.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== sF ? sF : []),
+                                 oF = [...null !== (AF = KF.messages) && void 0 !== AF ? AF : [], ...null !== (uF = KF.calls) && void 0 !== uF ? uF : []].flatMap((FF => {
```

#### 2196. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24138` → after: `L24138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24138) · [Before (L24138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24138)

```diff
-                               return [...fs.callbacks, ...null !== (Xs = fs.functions) && void 0 !== Xs ? Xs : []].some((ds => {
+                               return [...KF.callbacks, ...null !== (iF = KF.functions) && void 0 !== iF ? iF : []].some((cF => {
```

#### 2197. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24140` → after: `L24140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24140) · [Before (L24140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24140)

```diff
-                                 return (rs.has(ds.name) || Es.includes(ds.name)) && ((null !== (xs = ds.params) && void 0 !== xs ? xs : []).includes(ss) || (null !== (fs = null === (Bs = ds.body) || void 0 === Bs ? void 0 : Bs.locals) && void 0 !== fs ? fs : []).includes(ss))
+                                 return (bF.has(cF.name) || oF.includes(cF.name)) && ((null !== (IF = cF.params) && void 0 !== IF ? IF : []).includes(FF) || (null !== (KF = null === (sF = cF.body) || void 0 === sF ? void 0 : sF.locals) && void 0 !== KF ? KF : []).includes(FF))
```

#### 2198. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24168` → after: `L24168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24168) · [Before (L24168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24168)

```diff
-                                 const xs = [...ss.matchAll(new RegExp(String.raw`\b${nC}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "gi"))].flatMap((ss => {
+                                 const IF = [...FF.matchAll(new RegExp(String.raw`\b${Wy}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "gi"))].flatMap((FF => {
```

#### 2199. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24196` → after: `L24196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24196) · [Before (L24196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24196)

```diff
-                               for (const is of null !== (Ls = null === Bs || void 0 === Bs ? void 0 : Bs.codeLines) && void 0 !== Ls ? Ls : []) {
+                               for (const JF of null !== (YF = null === sF || void 0 === sF ? void 0 : sF.codeLines) && void 0 !== YF ? YF : []) {
```

#### 2200. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24217-L24220` → after: `L24217-L24220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24217-L24220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24217-L24220) · [Before (L24217-L24220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24217-L24220)

```diff
-                               const Bs = new RegExp(String.raw`\bthe\s+(?:${fs.join("|")})\b`, "gi");
-                               return ss.replace(ds ? Fl : Vl, (ss => ss.replace(Bs, (ss => {
-                                 const ds = `the ${xs}`;
-                                 return ss === ss.toUpperCase() ? ds.toUpperCase() : /^The/.test(ss) ? `T${ds.slice(1)}` : ds
+                               const sF = new RegExp(String.raw`\bthe\s+(?:${KF.join("|")})\b`, "gi");
+                               return FF.replace(cF ? RU : tU, (FF => FF.replace(sF, (FF => {
+                                 const cF = `the ${IF}`;
+                                 return FF === FF.toUpperCase() ? cF.toUpperCase() : /^The/.test(FF) ? `T${cF.slice(1)}` : cF
```

#### 2201. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24254` → after: `L24254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24254) · [Before (L24254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24254)

```diff
-                                 Vs = Rl(Ks.code, null !== (Bs = Ks.where) && void 0 !== Bs ? Bs : "", ws, ds, xs, fs, Gs);
+                                 zF = CU(kF.code, null !== (sF = kF.where) && void 0 !== sF ? sF : "", QF, cF, IF, KF, AF);
```

#### 2202. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24260` → after: `L24260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24260) · [Before (L24260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24260)

```diff
-                                   return `${arguments.length<=1?void 0:arguments[1]}${null!==(ds=arguments.length<=2?void 0:arguments[2])&&void 0!==ds?ds:""}${xs}${arguments.length<=4?void 0:arguments[4]}${fs}${arguments.length<=6?void 0:arguments[6]}${Bs}${arguments.length<=8?vo … [truncated]
+                                   return `${arguments.length<=1?void 0:arguments[1]}${null!==(cF=arguments.length<=2?void 0:arguments[2])&&void 0!==cF?cF:""}${IF}${arguments.length<=4?void 0:arguments[4]}${KF}${arguments.length<=6?void 0:arguments[6]}${sF}${arguments.length<=8?vo … [truncated]
```

#### 2203. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24281` → after: `L24281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24281) · [Before (L24281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24281)

```diff
-                                 const ss = [...ds.playerText, ...(null !== (is = ds.messages) && void 0 !== is ? is : []).map((ss => {
+                                 const FF = [...cF.playerText, ...(null !== (JF = cF.messages) && void 0 !== JF ? JF : []).map((FF => {
```

#### 2204. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24286-L24287` → after: `L24286-L24287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24286-L24287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24286-L24287) · [Before (L24286-L24287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24286-L24287)

```diff
-                                   })), null !== (Os = null === xs || void 0 === xs ? void 0 : xs.gameText) && void 0 !== Os ? Os : ""].join("\n"),
-                                   fs = ["exit", "finish line", "finish"].filter((ds => !new RegExp(`\\b${ds.split(" ")[0]}`, "i").test(ss)));
+                                   })), null !== (SF = null === IF || void 0 === IF ? void 0 : IF.gameText) && void 0 !== SF ? SF : ""].join("\n"),
+                                   KF = ["exit", "finish line", "finish"].filter((cF => !new RegExp(`\\b${cF.split(" ")[0]}`, "i").test(FF)));
```

#### 2205. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24297` → after: `L24297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24297) · [Before (L24297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24297)

```diff
-                               return 0 === Ls.length ? Ys : {
+                               return 0 === YF.length ? uF : {
```

#### 2206. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24302` → after: `L24302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24302) · [Before (L24302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24302)

```diff
-                             const Wl = (0, QJ.j)("\\w");
+                             const qU = (0, UA.k)("\\w");
```

#### 2207. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24318` → after: `L24318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24318) · [Before (L24318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24318)

```diff
-                                 Xs = null !== Ys && Ys.length >= 3 && !/^-?\d+$/.test(Ys) ? Ys : null,
+                                 iF = null !== uF && uF.length >= 3 && !/^-?\d+$/.test(uF) ? uF : null,
```

#### 2208. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24320-L24322` → after: `L24320-L24322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24320-L24322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24320-L24322) · [Before (L24320-L24322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24320-L24322)

```diff
-                                 Es = null !== (ds = null === (xs = /(?:^|\s|:)(-?\d+)$/.exec(ss)) || void 0 === xs ? void 0 : xs[1]) && void 0 !== ds ? ds : null,
-                                 qs = null === Es ? "" : `|([A-Za-z][\\w-]*)\\s+${nJ(Es)}(?![\\w]|\\.\\d)`,
-                                 Ns = `(${rs.join("|")})(?![\\w])${qs}`,
+                                 oF = null !== (cF = null === (IF = /(?:^|\s|:)(-?\d+)$/.exec(FF)) || void 0 === IF ? void 0 : IF[1]) && void 0 !== cF ? cF : null,
+                                 rF = null === oF ? "" : `|([A-Za-z][\\w-]*)\\s+${nA(oF)}(?![\\w]|\\.\\d)`,
+                                 GF = `(${bF.join("|")})(?![\\w])${rF}`,
```

#### 2209. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24328-L24329` → after: `L24328-L24329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24328-L24329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24328-L24329) · [Before (L24328-L24329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24328-L24329)

```diff
-                                   atStart: new RegExp(`^(?:${Ns})`, "i"),
-                                   anywhere: new RegExp(`(?:${Ns})`, "gi")
+                                   atStart: new RegExp(`^(?:${GF})`, "i"),
+                                   anywhere: new RegExp(`(?:${GF})`, "gi")
```

#### 2210. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24392` → after: `L24392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24392) · [Before (L24392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24392)

```diff
-                               for (const xs of (0, QJ.g)(ss, ll, (0, QJ.j)("\\w.,"))) {
+                               for (const IF of (0, UA.g)(FF, nU, (0, UA.k)("\\w.,"))) {
```

#### 2211. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24429` → after: `L24429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24429) · [Before (L24429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24429)

```diff
-                               }(ds, ss)))))) && void 0 !== Bs ? Bs : null : 1 === xs.length && nl.test(ds) ? xs[0] : null
+                               }(cF, FF)))))) && void 0 !== sF ? sF : null : 1 === IF.length && WU.test(cF) ? IF[0] : null
```

#### 2212. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24462` → after: `L24462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24462) · [Before (L24462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24462)

```diff
-                               return null !== ds.word && null !== ss.number && yl(ds.word, ss) ? `${ds.word} ${ss.number}` : ds.isValue && null !== ss.value ? ss.value : ss.plain
+                               return null !== cF.word && null !== FF.number && lU(cF.word, FF) ? `${cF.word} ${FF.number}` : cF.isValue && null !== FF.value ? FF.value : FF.plain
```

#### 2213. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24475` → after: `L24475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24475) · [Before (L24475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24475)

```diff
-                               const Ys = null === ds.to.number ? null : new RegExp(`^${nJ(ds.to.number)}(?![\\w]|\\.\\d)`).exec(Bs);
+                               const uF = null === cF.to.number ? null : new RegExp(`^${nA(cF.to.number)}(?![\\w]|\\.\\d)`).exec(sF);
```

#### 2214. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24529` → after: `L24529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24529) · [Before (L24529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24529)

```diff
-                                   Ts = null !== (rs = null !== (Es = Ml(Us, us, vs)) && void 0 !== Es ? Es : Ml(Us, us, Eo(vs, Ws))) && void 0 !== rs ? rs : cs && 1 === vs.length && 0 === Ql(Us).length ? vs[0] : null;
+                                   qF = null !== (bF = null !== (oF = vU(aF, tF, xF)) && void 0 !== oF ? oF : vU(aF, tF, Qh(xF, DF))) && void 0 !== bF ? bF : LF && 1 === xF.length && 0 === wU(aF).length ? xF[0] : null;
```

#### 2215. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24539-L24541` → after: `L24539-L24541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24539-L24541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24539-L24541) · [Before (L24539-L24541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24539-L24541)

```diff
-                                 })), Cs = Go(Bo(null === Ls || void 0 === Ls ? void 0 : Ls.toLowerCase(), Vs, Fs), fs), As = Os + ws.indexOf(Fs) - (null !== (qs = null === es || void 0 === es || null === (Ns = es[1]) || void 0 === Ns ? void 0 : Ns.length) && void 0 !== qs ? qs :  … [truncated]
-                                 let zs = `${Cs} `,
-                                   as = ps + Ss.length,
+                                 })), dF = oh(bh(null === YF || void 0 === YF ? void 0 : YF.toLowerCase(), zF, BF), KF), XF = SF + QF.indexOf(BF) - (null !== (rF = null === pF || void 0 === pF || null === (GF = pF[1]) || void 0 === GF ? void 0 : GF.length) && void 0 !== rF ? rF :  … [truncated]
+                                 let yF = `${dF} `,
+                                   lF = VF + MF.length,
```

#### 2216. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24543` → after: `L24543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24543) · [Before (L24543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24543)

```diff
-                                 if (null !== Zs) zs = `${Cs} ${Zs.text} after ${bs.slice(0,ys.length)}`, as = ps + Ss.length + ys.length + Zs.length, ls = as;
+                                 if (null !== TF) yF = `${dF} ${TF.text} after ${eF.slice(0,PF.length)}`, lF = VF + MF.length + PF.length + TF.length, HF = lF;
```

#### 2217. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24550` → after: `L24550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24550) · [Before (L24550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24550)

```diff
-                                     zs = `${Cs} ${ds.slice(xs[0].length,xs[0].length+fs.length)} after ${ss}`, as = ps + ss.length + xs[0].length + fs.length, ls = as
+                                     yF = `${dF} ${cF.slice(IF[0].length,IF[0].length+KF.length)} after ${FF}`, lF = VF + FF.length + IF[0].length + KF.length, HF = lF
```

#### 2218. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24553` → after: `L24553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24553) · [Before (L24553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24553)

```diff
-                                     zs = `${Cs} ${/^[a-z][a-z_]*$/.test(ss)&&new RegExp(`\\bthe\\s+${nJ(ss)}\\b`,"i").test(Us)?"the ":""}${ss} after `, as = ps
+                                     yF = `${dF} ${/^[a-z][a-z_]*$/.test(FF)&&new RegExp(`\\bthe\\s+${nA(FF)}\\b`,"i").test(aF)?"the ":""}${FF} after `, lF = VF
```

#### 2219. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24558` → after: `L24558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24558) · [Before (L24558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24558)

```diff
-                                   from: ss.slice(As, as),
+                                   from: FF.slice(XF, lF),
```

#### 2220. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24560` → after: `L24560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24560) · [Before (L24560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24560)

```diff
-                                 }), Ys += ss.slice(Xs, As) + zs, Xs = as)
+                                 }), uF += FF.slice(iF, XF) + yF, iF = lF)
```

#### 2221. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24579` → after: `L24579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24579) · [Before (L24579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24579)

```diff
-                                     es = null === ps ? Ml(Fs, Os, us) : null !== (rs = ds.find((ss => gs.some((ds => Pl(ds, ss)))))) && void 0 !== rs ? rs : null;
+                                     pF = null === VF ? vU(BF, SF, tF) : null !== (bF = cF.find((FF => RF.some((cF => gU(cF, FF)))))) && void 0 !== bF ? bF : null;
```

#### 2222. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24582-L24584` → after: `L24582-L24584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24582-L24584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24582-L24584) · [Before (L24582-L24584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24582-L24584)

```diff
-                                     Ss = /[_:]/.test(es.to.plain) ? `\`${es.step.to}\`` : es.to.plain,
-                                     bs = `${Go(Bo(void 0,void 0,ws),fs)} ${null===Rs?Ss:Yo(es.to,Rs)}`,
-                                     Ws = Ls - (null !== (Es = null === ps || void 0 === ps || null === (qs = ps[1]) || void 0 === qs ? void 0 : qs.length) && void 0 !== Es ? Es : 0);
+                                     MF = /[_:]/.test(pF.to.plain) ? `\`${pF.step.to}\`` : pF.to.plain,
+                                     eF = `${oh(bh(void 0,void 0,QF),KF)} ${null===fF?MF:rh(pF.to,fF)}`,
+                                     DF = YF - (null !== (oF = null === VF || void 0 === VF || null === (rF = VF[1]) || void 0 === rF ? void 0 : rF.length) && void 0 !== oF ? oF : 0);
```

#### 2223. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24621` → after: `L24621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24621) · [Before (L24621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24621)

```diff
-                                     Ns = wo.test((0, QJ.r)((0, QJ.r)(rs, Bs.to.anywhere, Wl, cl), Bs.from.anywhere, Wl, cl));
+                                     GF = Jh.test((0, UA.t)((0, UA.t)(bF, sF.to.anywhere, qU, PU), sF.from.anywhere, qU, PU));
```

#### 2224. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24648` → after: `L24648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24648) · [Before (L24648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24648)

```diff
-                               return `${(xs>io/2?ds.slice(0,xs):ds).replace(/[\s,.;:!?-]+$/,"")}\u2026`
+                               return `${(IF>Rh/2?cF.slice(0,IF):cF).replace(/[\s,.;:!?-]+$/,"")}\u2026`
```

#### 2225. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24672` → after: `L24672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24672) · [Before (L24672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24672)

```diff
-                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:(?:at|on|for|in|during)\s+(?:the\s+(?:start|beginning)\s+of\s+)?|(?:when|as)\s+)wave(?:_start)?\s*:?\s*(\d{1,3})${uo}(?:\s+(?:starts|begins|start|begin))?|(?:when|as)\s+(?:a|each|every|the)\s+(?:ne … [truncated]
+                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:(?:at|on|for|in|during)\s+(?:the\s+(?:start|beginning)\s+of\s+)?|(?:when|as)\s+)wave(?:_start)?\s*:?\s*(\d{1,3})${Mh}(?:\s+(?:starts|begins|start|begin))?|(?:when|as)\s+(?:a|each|every|the)\s+(?:ne … [truncated]
```

#### 2226. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24684` → after: `L24684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24684) · [Before (L24684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24684)

```diff
-                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:at|on|after|upon)\s+(?:reaching\s+|saving\s+)?|when\s+${po}?(?:reach(?:es)?|saves?|gets?\s+to)\s+)(?:the\s+)?checkpoint\s*:?\s*(\d{1,3})${uo}(?!\w)\s*`, "i"),
+                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:at|on|after|upon)\s+(?:reaching\s+|saving\s+)?|when\s+${fh}?(?:reach(?:es)?|saves?|gets?\s+to)\s+)(?:the\s+)?checkpoint\s*:?\s*(\d{1,3})${Mh}(?!\w)\s*`, "i"),
```

#### 2227. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24696` → after: `L24696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24696) · [Before (L24696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24696)

```diff
-                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${po}(?:dies|die)|(?:on|after|upon)\s+(?:each\s+|every\s+|a\s+|their\s+)?death|after\s+(?:they\s+)?(?:die|dying)|each\s+time\s+${po}dies?)(?!\w)\s*`, "i"),
+                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${fh}(?:dies|die)|(?:on|after|upon)\s+(?:each\s+|every\s+|a\s+|their\s+)?death|after\s+(?:they\s+)?(?:die|dying)|each\s+time\s+${fh}dies?)(?!\w)\s*`, "i"),
```

#### 2228. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24709` → after: `L24709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24709) · [Before (L24709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24709)

```diff
-                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:on|after|for)\s+(?:each|every|a)\s+kill|when\s+${po}(?:gets?\s+a\s+kill|kills?\s+(?:someone|another\s+player|a\s+player)))(?!\w)\s*`, "i"),
+                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:on|after|for)\s+(?:each|every|a)\s+kill|when\s+${fh}(?:gets?\s+a\s+kill|kills?\s+(?:someone|another\s+player|a\s+player)))(?!\w)\s*`, "i"),
```

#### 2229. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24721` → after: `L24721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24721) · [Before (L24721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24721)

```diff
-                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${po}(?:wins?|finish(?:es)?|escapes?)|(?:on|after|at)\s+(?:the\s+)?(?:win|finish(?:\s+line)?|victory))(?!\w)\s*`, "i"),
+                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${fh}(?:wins?|finish(?:es)?|escapes?)|(?:on|after|at)\s+(?:the\s+)?(?:win|finish(?:\s+line)?|victory))(?!\w)\s*`, "i"),
```

#### 2230. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24733` → after: `L24733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24733) · [Before (L24733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24733)

```diff
-                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${po}(?:buys?|purchases?)\s+(?:something|anything|an\s+item)|(?:on|after)\s+(?:each\s+|every\s+|a\s+)?(?:purchase|buying))(?!\w)\s*`, "i"),
+                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${fh}(?:buys?|purchases?)\s+(?:something|anything|an\s+item)|(?:on|after)\s+(?:each\s+|every\s+|a\s+)?(?:purchase|buying))(?!\w)\s*`, "i"),
```

#### 2231. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24743` → after: `L24743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24743) · [Before (L24743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24743)

```diff
-                               return /[|&?=<>!,]/.test(ds) ? `(${ds})` : ds
+                               return /[|&?=<>!,]/.test(cF) ? `(${cF})` : cF
```

#### 2232. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24749` → after: `L24749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24749) · [Before (L24749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24749)

```diff
-                               return null !== (ds = null !== (xs = null === (fs = /^(.+)\.toString\(\)$/.exec(Gs)) || void 0 === fs ? void 0 : fs[1]) && void 0 !== xs ? xs : null === (Bs = /^String\((.+)\)$/.exec(Gs)) || void 0 === Bs ? void 0 : Bs[1]) && void 0 !== ds ? ds : ss
+                               return null !== (cF = null !== (IF = null === (KF = /^(.+)\.toString\(\)$/.exec(AF)) || void 0 === KF ? void 0 : KF[1]) && void 0 !== IF ? IF : null === (sF = /^String\((.+)\)$/.exec(AF)) || void 0 === sF ? void 0 : sF[1]) && void 0 !== cF ? cF : FF
```

#### 2233. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24759` → after: `L24759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24759) · [Before (L24759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24759)

```diff
-                                 return "literal" in xs && new RegExp(String.raw`\b${ds}\s*[:#]?\s*$`, "i").test(xs.literal) && void 0 !== Bs && "code" in Bs
+                                 return "literal" in IF && new RegExp(String.raw`\b${cF}\s*[:#]?\s*$`, "i").test(IF.literal) && void 0 !== sF && "code" in sF
```

#### 2234. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24784` → after: `L24784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24784) · [Before (L24784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24784)

```diff
-                               if (UA(Bs) && /\p{L}{2}/u.test(Bs)) return `"${go(Bs)}"`;
+                               if (Xl(sF) && /\p{L}{2}/u.test(sF)) return `"${eh(sF)}"`;
```

#### 2235. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24788` → after: `L24788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24788) · [Before (L24788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24788)

```diff
-                               }(Gs) ? `\`${Gs}\`` : null
+                               }(AF) ? `\`${AF}\`` : null
```

#### 2236. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24793` → after: `L24793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24793) · [Before (L24793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24793)

```diff
-                               const Bs = (null !== (fs = ss.messages) && void 0 !== fs ? fs : []).filter((ss => ds.isMessage(ss) && (null === xs || eo(ss.where).includes(xs)))),
+                               const sF = (null !== (KF = FF.messages) && void 0 !== KF ? KF : []).filter((FF => cF.isMessage(FF) && (null === IF || Dh(FF.where).includes(IF)))),
```

#### 2237. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24815` → after: `L24815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24815) · [Before (L24815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24815)

```diff
-                                               '"' === Ys || "'" === Ys ? fs = Ys : "([{".includes(Ys) ? xs++ : ")]}".includes(Ys) ? xs-- : "+" === Ys && 0 === xs && (ds.push(ss.slice(Bs, Gs).trim()), Bs = Gs + 1)
+                                               '"' === uF || "'" === uF ? KF = uF : "([{".includes(uF) ? IF++ : ")]}".includes(uF) ? IF-- : "+" === uF && 0 === IF && (cF.push(FF.slice(sF, AF).trim()), sF = AF + 1)
```

#### 2238. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24818` → after: `L24818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24818) · [Before (L24818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24818)

```diff
-                                           return ds.push(ss.slice(Bs).trim()), ds.every((ss => "" !== ss)) ? ds : null
+                                           return cF.push(FF.slice(sF).trim()), cF.every((FF => "" !== FF)) ? cF : null
```

#### 2239. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24826-L24827` → after: `L24826-L24827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24826-L24827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24826-L24827) · [Before (L24826-L24827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24826-L24827)

```diff
-                                         }))) && void 0 !== ds ? ds : null
-                                       }(null !== (xs = null === fs || void 0 === fs ? void 0 : fs[1]) && void 0 !== xs ? xs : ds);
+                                         }))) && void 0 !== cF ? cF : null
+                                       }(null !== (IF = null === KF || void 0 === KF ? void 0 : KF[1]) && void 0 !== IF ? IF : cF);
```

#### 2240. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24839` → after: `L24839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24839) · [Before (L24839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24839)

```diff
-                                   } = Ys[0], qs = fs.indexOf(Xs, Bs[0].length), Ns = null !== (ds = null === (xs = /["']/.exec(Xs)) || void 0 === xs ? void 0 : xs[0]) && void 0 !== ds ? ds : '"';
+                                   } = uF[0], rF = KF.indexOf(iF, sF[0].length), GF = null !== (cF = null === (IF = /["']/.exec(iF)) || void 0 === IF ? void 0 : IF[0]) && void 0 !== cF ? cF : '"';
```

#### 2241. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24858` → after: `L24858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24858) · [Before (L24858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24858)

```diff
-                               return new Set([...ss.callbacks, ...null !== (ds = ss.functions) && void 0 !== ds ? ds : []].map((ss => {
+                               return new Set([...FF.callbacks, ...null !== (cF = FF.functions) && void 0 !== cF ? cF : []].map((FF => {
```

#### 2242. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24873` → after: `L24873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24873) · [Before (L24873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24873)

```diff
-                               if (null === fs || null === Bs || uz.test(null !== (xs = Bs[1]) && void 0 !== xs ? xs : "") || Ao.test(fs.text)) return null;
+                               if (null === KF || null === sF || eH.test(null !== (IF = sF[1]) && void 0 !== IF ? IF : "") || Oh.test(KF.text)) return null;
```

#### 2243. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24888` → after: `L24888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24888) · [Before (L24888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24888)

```diff
-                                   const Bs = null !== (ds = null === (xs = ss.ideaPlace) || void 0 === xs ? void 0 : xs.exec(Ys)) && void 0 !== ds ? ds : null;
+                                   const sF = null !== (cF = null === (IF = FF.ideaPlace) || void 0 === IF ? void 0 : IF.exec(uF)) && void 0 !== cF ? cF : null;
```

#### 2244. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24891` → after: `L24891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24891) · [Before (L24891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24891)

```diff
-                                     number: null !== (fs = Bs[1]) && void 0 !== fs ? fs : null,
+                                     number: null !== (KF = sF[1]) && void 0 !== KF ? KF : null,
```

#### 2245. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24909-L24911` → after: `L24909-L24911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24909-L24911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24909-L24911) · [Before (L24909-L24911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24909-L24911)

```diff
-                               const Vs = null === Ks ? "" : `at ${Ns.numberWord} ${Ks} `,
-                                 Fs = `hange your ${Ns.noun} message (${Ls}) so ${Vs}it also ${Es.verb} ${Es.after}`;
-                               return `${fs.head}${/^[A-Z]/.test(fs.text)?"C":"c"}${Fs}`
+                               const zF = null === kF ? "" : `at ${GF.numberWord} ${kF} `,
+                                 BF = `hange your ${GF.noun} message (${YF}) so ${zF}it also ${oF.verb} ${oF.after}`;
+                               return `${KF.head}${/^[A-Z]/.test(KF.text)?"C":"c"}${BF}`
```

#### 2246. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24971` → after: `L24971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24971) · [Before (L24971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24971)

```diff
-                                     player: "broadcastMessage" === Gs[3] ? null : null !== (ds = Ys[0]) && void 0 !== ds ? ds : null,
+                                     player: "broadcastMessage" === AF[3] ? null : null !== (cF = uF[0]) && void 0 !== cF ? cF : null,
```

#### 2247. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24973` → after: `L24973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24973) · [Before (L24973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24973)

```diff
-                                     condition: null !== (xs = Gs[2]) && void 0 !== xs ? xs : null,
+                                     condition: null !== (IF = AF[2]) && void 0 !== IF ? IF : null,
```

#### 2248. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24982-L24983` → after: `L24982-L24983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR24982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L24982-L24983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L24982-L24983) · [Before (L24982-L24983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L24982-L24983)

```diff
-                                   const fs = null === ss.mention ? "join" === ss.kind && "onPlayerJoin" === Vs : ss.mention.test(Fs),
-                                     Bs = (null !== (xs = ds.messages) && void 0 !== xs ? xs : []).filter((ds => ss.isMessage(ds) && eo(ds.where).includes(Vs)));
+                                   const KF = null === FF.mention ? "join" === FF.kind && "onPlayerJoin" === zF : FF.mention.test(BF),
+                                     sF = (null !== (IF = cF.messages) && void 0 !== IF ? IF : []).filter((cF => FF.isMessage(cF) && Dh(cF.where).includes(zF)));
```

#### 2249. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25007-L25008` → after: `L25007-L25008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25007-L25008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25007-L25008) · [Before (L25007-L25008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25007-L25008)

```diff
-                                 bs = null !== ps.numberWord && new RegExp(String.raw`\b(?:each|every|all)\s+(?:new\s+)?${ps.numberWord}s?\b`, "i").test(Fs),
-                                 Ws = null === ps.numberWord || bs ? new Set : new Set(DJ(Fs).filter((ss => !/\d\s*%/.test(ss))).flatMap((ss => [...ss.matchAll(new RegExp(String.raw`\b${ps.numberWord}\s*:?\s*(\d{1,3})\b${uo}`, "gi"))].map((ss => ss[1])))));
+                                 eF = null !== VF.numberWord && new RegExp(String.raw`\b(?:each|every|all)\s+(?:new\s+)?${VF.numberWord}s?\b`, "i").test(BF),
+                                 DF = null === VF.numberWord || eF ? new Set : new Set(wA(BF).filter((FF => !/\d\s*%/.test(FF))).flatMap((FF => [...FF.matchAll(new RegExp(String.raw`\b${VF.numberWord}\s*:?\s*(\d{1,3})\b${Mh}`, "gi"))].map((FF => FF[1])))));
```

#### 2250. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25010` → after: `L25010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25010) · [Before (L25010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25010)

```diff
-                               const cs = null !== (xs = null === Ss || void 0 === Ss ? void 0 : Ss[2]) && void 0 !== xs ? xs : 1 === Ws.size ? [...Ws][0] : null;
+                               const LF = null !== (IF = null === MF || void 0 === MF ? void 0 : MF[2]) && void 0 !== IF ? IF : 1 === DF.size ? [...DF][0] : null;
```

#### 2251. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25019` → after: `L25019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25019) · [Before (L25019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25019)

```diff
-                               })) && Io.test(ss), ys = null !== (fs = ps.mention) && void 0 !== fs ? fs : /\bjoin(?:s|ed|ing)?\b|\bonPlayerJoin\b/i;
+                               })) && Zh.test(FF), PF = null !== (KF = VF.mention) && void 0 !== KF ? KF : /\bjoin(?:s|ed|ing)?\b|\bonPlayerJoin\b/i;
```

#### 2252. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25023-L25025` → after: `L25023-L25025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25023-L25025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25023-L25025) · [Before (L25023-L25025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25023-L25025)

```diff
-                                     xs = null === ds ? ss : ss.slice(ds[0].length),
-                                     fs = (null === ds ? (0, QJ.t)(xs, /\s+(?=[A-Z`"])/g, (0, QJ.p)(".!?")) : [xs]).some((ss => {
-                                       const ds = /^(?:at|in|inside)\s+(?:that|this|the\s+same)\b/i.test(ss) ? `${Zs} ${ss}` : ss;
+                                     IF = null === cF ? FF : FF.slice(cF[0].length),
+                                     KF = (null === cF ? (0, UA.u)(IF, /\s+(?=[A-Z`"])/g, (0, UA.r)(".!?")) : [IF]).some((FF => {
+                                       const cF = /^(?:at|in|inside)\s+(?:that|this|the\s+same)\b/i.test(FF) ? `${TF} ${FF}` : FF;
```

#### 2253. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25039` → after: `L25039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25039) · [Before (L25039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25039)

```diff
-                                       literal: `${fs}${/[.!?]$/.test(fs)||""===fs?" ":". "}${ds}`
+                                       literal: `${KF}${/[.!?]$/.test(KF)||""===KF?" ":". "}${cF}`
```

#### 2254. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25043` → after: `L25043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25043) · [Before (L25043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25043)

```diff
-                                     literal: `. ${ds}`
+                                     literal: `. ${cF}`
```

#### 2255. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25046` → after: `L25046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25046) · [Before (L25046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25046)

```diff
-                                 as = function(ss, ds) {
+                                 lF = function(FF, cF) {
```

#### 2256. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25056-L25057` → after: `L25056-L25057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25056-L25057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25056-L25057) · [Before (L25056-L25057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25056-L25057)

```diff
-                                 ls = `${vs.line.slice(0,vs.start)}${vs.isList?`[${as}]`:as}${vs.line.slice(vs.end)}`,
-                                 os = null === cs ? ws.map((ss => ss === Ls.line ? `${Ls.indent}${ls}` : ss)) : [`${Ls.indent}if (${null!==(Bs=null===(Gs=Ls.condition)||void 0===Gs?void 0:Gs.trim())&&void 0!==Bs?Bs:`${bo(Wo(Rs))} === ${cs}`}) ${ls}`, `${Ls.indent}else ${vs.line}`] … [truncated]
+                                 HF = `${xF.line.slice(0,xF.start)}${xF.isList?`[${lF}]`:lF}${xF.line.slice(xF.end)}`,
+                                 OF = null === LF ? QF.map((FF => FF === YF.line ? `${YF.indent}${HF}` : FF)) : [`${YF.indent}if (${null!==(sF=null===(AF=YF.condition)||void 0===AF?void 0:AF.trim())&&void 0!==sF?sF:`${xh(ah(fF))} === ${LF}`}) ${HF}`, `${YF.indent}else ${xF.line}`] … [truncated]
```

#### 2257. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25059` → after: `L25059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25059) · [Before (L25059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25059)

```diff
-                                 Is = Cs ? `Change your ${ps.noun} message (${Hs}) to "${Ls.words}"${ms}` : `Change your ${ps.noun} message (${Hs}) so ${null===cs?"":`at ${ps.numberWord} ${cs} `}it also says "${Ls.words}"${ms}`,
+                                 hF = dF ? `Change your ${VF.noun} message (${CF}) to "${YF.words}"${UF}` : `Change your ${VF.noun} message (${CF}) so ${null===LF?"":`at ${VF.numberWord} ${LF} `}it also says "${YF.words}"${UF}`,
```

#### 2258. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25078` → after: `L25078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25078) · [Before (L25078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25078)

```diff
-                               const fs = null !== (xs = null === ds || void 0 === ds ? void 0 : ds.messages) && void 0 !== xs ? xs : [];
+                               const KF = null !== (IF = null === cF || void 0 === cF ? void 0 : cF.messages) && void 0 !== IF ? IF : [];
```

#### 2259. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25103` → after: `L25103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25103) · [Before (L25103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25103)

```diff
-                                 return to(null !== Bs && void 0 !== Bs ? Bs : Gs, void 0 === Ys ? rs ? "players coming back" : "keeping players" : rs ? "how many players come back" : "how many players stay")
+                                 return Wh(null !== sF && void 0 !== sF ? sF : AF, void 0 === uF ? bF ? "players coming back" : "keeping players" : bF ? "how many players come back" : "how many players stay")
```

#### 2260. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25117-L25118` → after: `L25117-L25118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25117-L25118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25117-L25118) · [Before (L25117-L25118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25117-L25118)

```diff
-                                   const Bs = null !== (xs = ss.match(jm)) && void 0 !== xs ? xs : [],
-                                     Gs = null !== (fs = ds.match(jm)) && void 0 !== fs ? fs : [],
+                                   const sF = null !== (IF = FF.match(Im)) && void 0 !== IF ? IF : [],
+                                     AF = null !== (KF = cF.match(Im)) && void 0 !== KF ? KF : [],
```

#### 2261. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25131` → after: `L25131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25131) · [Before (L25131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25131)

```diff
-                                   return "" === rs ? Xs : [...Xs, rs]
+                                   return "" === bF ? iF : [...iF, bF]
```

#### 2262. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25156` → after: `L25156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25156) · [Before (L25156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25156)

```diff
-                                   Bs.set(qs.name, (null !== (Gs = Bs.get(qs.name)) && void 0 !== Gs ? Gs : 0) + 1)
+                                   sF.set(rF.name, (null !== (AF = sF.get(rF.name)) && void 0 !== AF ? AF : 0) + 1)
```

#### 2263. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25164-L25165` → after: `L25164-L25165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25164-L25165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25164-L25165) · [Before (L25164-L25165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25164-L25165)

```diff
-                                     Ks = null !== (Ys = qs.usedIn) && void 0 !== Ys ? Ys : "",
-                                     ws = void 0 === Gs ? null : null !== (Xs = yq(Gs)) && void 0 !== Xs ? Xs : null;
+                                     kF = null !== (uF = rF.usedIn) && void 0 !== uF ? uF : "",
+                                     QF = void 0 === AF ? null : null !== (iF = Xk(AF)) && void 0 !== iF ? iF : null;
```

#### 2264. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25172` → after: `L25172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25172) · [Before (L25172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25172)

```diff
-                                     value: null !== (rs = null === Gs || void 0 === Gs ? void 0 : Gs.value) && void 0 !== rs ? rs : ss,
+                                     value: null !== (bF = null === AF || void 0 === AF ? void 0 : AF.value) && void 0 !== bF ? bF : FF,
```

#### 2265. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25174` → after: `L25174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25174) · [Before (L25174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25174)

```diff
-                                     codeKind: null === Vs ? ws : null,
+                                     codeKind: null === zF ? QF : null,
```

#### 2266. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25176` → after: `L25176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25176) · [Before (L25176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25176)

```diff
-                                     hazard: null !== (Es = null === Vs || void 0 === Vs ? void 0 : Vs.hazard) && void 0 !== Es ? Es : null,
+                                     hazard: null !== (oF = null === zF || void 0 === zF ? void 0 : zF.hazard) && void 0 !== oF ? oF : null,
```

#### 2267. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25184` → after: `L25184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25184) · [Before (L25184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25184)

```diff
-                               }(Gs), Vs), Os = qN(fW(Gs), Vs), ps = null !== (xs = null === Ys || void 0 === Ys ? void 0 : Ys.places) && void 0 !== xs ? xs : sm, us = null !== (fs = null === rs || void 0 === rs ? void 0 : rs.grounds) && void 0 !== fs ? fs : null, gs = (() => {
+                               }(AF), zF), SF = QQ(AC(AF), zF), VF = null !== (IF = null === uF || void 0 === uF ? void 0 : uF.places) && void 0 !== IF ? IF : cm, tF = null !== (KF = null === bF || void 0 === bF ? void 0 : bF.grounds) && void 0 !== KF ? KF : null, RF = (() => {
```

#### 2268. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25205` → after: `L25205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25205) · [Before (L25205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25205)

```diff
-                                         const ds = (null !== (Bs = fs.get(ss.name)) && void 0 !== Bs ? Bs : []).filter((ss => JSON.stringify(ss.selection) !== JSON.stringify(Fs.selection)));
+                                         const cF = (null !== (sF = KF.get(FF.name)) && void 0 !== sF ? sF : []).filter((FF => JSON.stringify(FF.selection) !== JSON.stringify(BF.selection)));
```

#### 2269. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25217` → after: `L25217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25217) · [Before (L25217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25217)

```diff
-                                     const [Ys, [Xs]] = Gs[0], rs = new RegExp(`${nJ(Ys)}(?![\\w$])`);
+                                     const [uF, [iF]] = AF[0], bF = new RegExp(`${nA(uF)}(?![\\w$])`);
```

#### 2270. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25231` → after: `L25231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25231) · [Before (L25231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25231)

```diff
-                                       if (Es || !qs || /^\s*[#|]/.test(is) || lF.test(is) || 0 === (0, QJ.g)(is.replace(/\[\[[^\]\n]+\]\]/g, " "), rs, QJ.k).length) continue;
+                                       if (oF || !rF || /^\s*[#|]/.test(JF) || US.test(JF) || 0 === (0, UA.g)(JF.replace(/\[\[[^\]\n]+\]\]/g, " "), bF, UA.l).length) continue;
```

#### 2271. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25236` → after: `L25236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25236) · [Before (L25236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25236)

```diff
-                                       const ds = null !== (Ks = null === (ws = aF.exec(is)) || void 0 === ws ? void 0 : ws[0].length) && void 0 !== Ks ? Ks : 0,
+                                       const cF = null !== (kF = null === (QF = OS.exec(JF)) || void 0 === QF ? void 0 : QF[0].length) && void 0 !== kF ? kF : 0,
```

#### 2272. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25244` → after: `L25244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25244) · [Before (L25244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25244)

```diff
-                                         Gs = Bs + (null !== (Ls = null === (Vs = Ob.exec(is.slice(Bs))) || void 0 === Vs ? void 0 : Vs[0].length) && void 0 !== Ls ? Ls : 0),
+                                         AF = sF + (null !== (YF = null === (zF = RL.exec(JF.slice(sF))) || void 0 === zF ? void 0 : zF[0].length) && void 0 !== YF ? YF : 0),
```

#### 2273. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25246-L25247` → after: `L25246-L25247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25246-L25247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25246-L25247) · [Before (L25246-L25247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25246-L25247)

```diff
-                                         Os = `${pb(Xs)} [[Heatmap]].`;
-                                       return Ns[Fs] = `${is.slice(0,Gs)}${Ys} ${Os}${is.slice(Gs)}`, {
+                                         SF = `${pL(iF)} [[Heatmap]].`;
+                                       return GF[BF] = `${JF.slice(0,AF)}${uF} ${SF}${JF.slice(AF)}`, {
```

#### 2274. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25263` → after: `L25263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25263) · [Before (L25263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25263)

```diff
-                                   }(rs.markdown, [...null !== Ks && void 0 !== Ks ? Ks : [], ...null !== ws && void 0 !== ws ? ws : []], Gs);
+                                   }(bF.markdown, [...null !== kF && void 0 !== kF ? kF : [], ...null !== QF && void 0 !== QF ? QF : []], AF);
```

#### 2275. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25271-L25273` → after: `L25271-L25273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25271-L25273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25271-L25273) · [Before (L25271-L25273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25271-L25273)

```diff
-                                 const ss = [...(null !== Ns && void 0 !== Ns ? Ns : []).flatMap((ss => [ss.reason, ss.typical])), ...gs.repairs.map((ss => ss.to))];
-                                 return BF(Es, null === qs ? ss : [qs.change, ...ss])
-                               })(), Rs = new Set((null !== Ns && void 0 !== Ns ? Ns : []).flatMap((ss => "good" === ss.verdict ? [ss.key] : []))), Ss = zL(Xs), bs = function(ss, ds) {
+                                 const FF = [...(null !== GF && void 0 !== GF ? GF : []).flatMap((FF => [FF.reason, FF.typical])), ...RF.repairs.map((FF => FF.to))];
+                                 return uS(oF, null === rF ? FF : [rF.change, ...FF])
+                               })(), fF = new Set((null !== GF && void 0 !== GF ? GF : []).flatMap((FF => "good" === FF.verdict ? [FF.key] : []))), MF = HB(iF), eF = function(FF, cF) {
```

#### 2276. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25281-L25282` → after: `L25281-L25282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25281-L25282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25281-L25282) · [Before (L25281-L25282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25281-L25282)

```diff
-                                     return `${ds} ${xs}`
-                                   })), ...(null !== (xs = ds.calls) && void 0 !== xs ? xs : []).flatMap((ss => {
+                                     return `${cF} ${IF}`
+                                   })), ...(null !== (IF = cF.calls) && void 0 !== IF ? IF : []).flatMap((FF => {
```

#### 2277. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25287` → after: `L25287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25287) · [Before (L25287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25287)

```diff
-                                   })), ...(null !== (fs = ds.messages) && void 0 !== fs ? fs : []).map((ss => {
+                                   })), ...(null !== (KF = cF.messages) && void 0 !== KF ? KF : []).map((FF => {
```

#### 2278. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25298-L25299` → after: `L25298-L25299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25298-L25299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25298-L25299) · [Before (L25298-L25299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25298-L25299)

```diff
-                                     return [ds, ...xs, null !== fs && void 0 !== fs ? fs : ""]
-                                   })), ...(null !== (Bs = ds.functions) && void 0 !== Bs ? Bs : []).map((ss => {
+                                     return [cF, ...IF, null !== KF && void 0 !== KF ? KF : ""]
+                                   })), ...(null !== (sF = cF.functions) && void 0 !== sF ? sF : []).map((FF => {
```

#### 2279. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25307` → after: `L25307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25307) · [Before (L25307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25307)

```diff
-                                   text: `${ss.gameText}\n${Gs.toLowerCase()}${Ys===Gs?"":`\n${Ys.toLowerCase()}`}`.replace(/([a-z\d])[\u2019'](?=[a-z])/g, "$1"),
+                                   text: `${FF.gameText}\n${AF.toLowerCase()}${uF===AF?"":`\n${uF.toLowerCase()}`}`.replace(/([a-z\d])[\u2019'](?=[a-z])/g, "$1"),
```

#### 2280. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25310` → after: `L25310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25310) · [Before (L25310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25310)

```diff
-                               }(us, Gs), Ws = gs.markdown, cs = null === rs ? Ws : RZ(Ws, rs, Rs, "young" === Xs, es).markdown, Hs = Ss ? QS(cs, (vs = Ys, null === vs ? [] : [...vs.flowSteps, ...vs.progressSteps].flatMap((ss => {
+                               }(tF, AF), DF = RF.markdown, LF = null === bF ? DF : CX(DF, bF, fF, "young" === iF, pF).markdown, CF = MF ? jD(LF, (xF = uF, null === xF ? [] : [...xF.flowSteps, ...xF.progressSteps].flatMap((FF => {
```

#### 2281. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25329` → after: `L25329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25329) · [Before (L25329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25329)

```diff
-                                     markdown: 0 === Bs.length ? ss : Gs,
+                                     markdown: 0 === sF.length ? FF : AF,
```

#### 2282. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25358` → after: `L25358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25358) · [Before (L25358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25358)

```diff
-                                     return `${ss.slice(0,Bs.end)}${Ys}${ss.slice(Gs)}`
+                                     return `${FF.slice(0,sF.end)}${uF}${FF.slice(AF)}`
```

#### 2283. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25396` → after: `L25396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25396) · [Before (L25396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25396)

```diff
-                                     markdown: 0 === ds.length ? ss : xs,
+                                     markdown: 0 === cF.length ? FF : IF,
```

#### 2284. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25413` → after: `L25413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25413) · [Before (L25413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25413)

```diff
-                                       const ds = `the ${ss}`;
+                                       const cF = `the ${FF}`;
```

#### 2285. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25424` → after: `L25424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25424) · [Before (L25424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25424)

```diff
-                                     of xs) Bs = (0, QJ.r)(Bs, new RegExp(`(${nJ(Gs)})(?![\\w-])`, "gi"), (0, QJ.j)("\\w-"), (ss => {
+                                     of IF) sF = (0, UA.t)(sF, new RegExp(`(${nA(AF)})(?![\\w-])`, "gi"), (0, UA.k)("\\w-"), (FF => {
```

#### 2286. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25426` → after: `L25426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25426) · [Before (L25426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25426)

```diff
-                                     return /^T/.test(ds) ? `T${Ys.slice(1)}` : Ys
+                                     return /^T/.test(cF) ? `T${uF.slice(1)}` : uF
```

#### 2287. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25433` → after: `L25433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25433) · [Before (L25433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25433)

```diff
-                                 As = [...null !== Ks && void 0 !== Ks ? Ks : [], ...null !== ws && void 0 !== ws ? ws : []].flatMap((ss => "deaths" === ss.kind ? [ss.square] : [])),
+                                 XF = [...null !== kF && void 0 !== kF ? kF : [], ...null !== QF && void 0 !== QF ? QF : []].flatMap((FF => "deaths" === FF.kind ? [FF.square] : [])),
```

#### 2288. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25435` → after: `L25435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25435) · [Before (L25435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25435)

```diff
-                                 as = function(ss, ds) {
+                                 lF = function(FF, cF) {
```

#### 2289. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25438` → after: `L25438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25438) · [Before (L25438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25438)

```diff
-                                     KE: []
+                                     SG: []
```

#### 2290. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25464` → after: `L25464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25464) · [Before (L25464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25464)

```diff
-                                     KE: []
+                                     SG: []
```

#### 2291. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25467` → after: `L25467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25467) · [Before (L25467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25467)

```diff
-                                     KE: fs
+                                     SG: KF
```

#### 2292. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25478` → after: `L25478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25478) · [Before (L25478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25478)

```diff
-                                 }(as, Ys, qs),
+                                 }(lF, uF, rF),
```

#### 2293. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25491` → after: `L25491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25491) · [Before (L25491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25491)

```diff
-                                     Xs = `${null!==xs&&void 0!==xs?xs:""}\n${Ys}\n${Ys.replace(/([a-z])([A-Z])/g,"$1 $2")}`,
+                                     iF = `${null!==IF&&void 0!==IF?IF:""}\n${uF}\n${uF.replace(/([a-z])([A-Z])/g,"$1 $2")}`,
```

#### 2294. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25500` → after: `L25500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25500) · [Before (L25500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25500)

```diff
-                                 }(as, Gs, null !== (Bs = null === bs || void 0 === bs ? void 0 : bs.text) && void 0 !== Bs ? Bs : null, ls).markdown,
+                                 }(lF, AF, null !== (sF = null === eF || void 0 === eF ? void 0 : eF.text) && void 0 !== sF ? sF : null, HF).markdown,
```

#### 2295. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25504` → after: `L25504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25504) · [Before (L25504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25504)

```diff
-                                       if (null === ds || void 0 === ds || ss.length > PJ || 0 === (null !== (xs = ds.messages) && void 0 !== xs ? xs : []).length) return {
+                                       if (null === cF || void 0 === cF || FF.length > mA || 0 === (null !== (IF = cF.messages) && void 0 !== IF ? IF : []).length) return {
```

#### 2296. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25554` → after: `L25554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25554) · [Before (L25554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25554)

```diff
-                                         if (null !== ss && uY(ss.text)) Bs = null !== (rs = xs.get("fixFirst")) && void 0 !== rs ? rs : [], xs.set("fixFirst", Bs), Bs.push(Ns);
+                                         if (null !== FF && tb(FF.text)) sF = null !== (bF = IF.get("fixFirst")) && void 0 !== bF ? bF : [], IF.set("fixFirst", sF), sF.push(GF);
```

#### 2297. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25557` → after: `L25557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25557) · [Before (L25557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25557)

```diff
-                                           Gs ??= ss.style, HY(ss.text) === gY(ws, !0).toLowerCase() && fs.add(ws), Bs = null !== (Es = xs.get(ws)) && void 0 !== Es ? Es : [], xs.set(ws, Bs), Bs.length > 0 && Bs.push(TY)
+                                           AF ??= FF.style, Cb(FF.text) === Rb(QF, !0).toLowerCase() && KF.add(QF), sF = null !== (oF = IF.get(QF)) && void 0 !== oF ? oF : [], IF.set(QF, sF), sF.length > 0 && sF.push(qb)
```

#### 2298. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25576` → after: `L25576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25576) · [Before (L25576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25576)

```diff
-                                     Bs = null === fs || null === Gs ? fs : {
+                                     sF = null === KF || null === AF ? KF : {
```

#### 2299. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25639` → after: `L25639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25639) · [Before (L25639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25639)

```diff
-                                       return null === ss || 0 === xs.length ? ss : {
+                                       return null === FF || 0 === IF.length ? FF : {
```

#### 2300. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25643` → after: `L25643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25643) · [Before (L25643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25643)

```diff
-                                     }(null !== (ss = null === rs || void 0 === rs ? void 0 : rs.grounds) && void 0 !== ss ? ss : null, gs.repairs),
+                                     }(null !== (FF = null === bF || void 0 === bF ? void 0 : bF.grounds) && void 0 !== FF ? FF : null, RF.repairs),
```

#### 2301. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25677` → after: `L25677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25677) · [Before (L25677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25677)

```diff
-                                         xs = null === Ys ? ds : Ri(ds, Ys, es).markdown;
+                                         IF = null === uF ? cF : MV(cF, uF, pF).markdown;
```

#### 2302. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25734` → after: `L25734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25734) · [Before (L25734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25734)

```diff
-                                         markdown: 0 === fs.length ? ss : Bs.join("\n"),
+                                         markdown: 0 === KF.length ? FF : sF.join("\n"),
```

#### 2303. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25744` → after: `L25744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25744) · [Before (L25744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25744)

```diff
-                                     layout: 0 === ds ? ms : {
+                                     layout: 0 === cF ? UF : {
```

#### 2304. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25779` → after: `L25779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25779) · [Before (L25779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25779)

```diff
-                                 sj = null === es || null === Ps || null === hs || hs === Ps ? es : BF(es, dm(Ps, hs));
+                                 WF = null === pF || null === ZF || null === EF || EF === ZF ? pF : uS(pF, Km(ZF, EF));
```

#### 2305. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25823` → after: `L25823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25823) · [Before (L25823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25823)

```diff
-                               return new RegExp(`(?:^|[^\\w$])${nJ(ds)}(?![\\w$])`, "i").test(ss)
+                               return new RegExp(`(?:^|[^\\w$])${nA(cF)}(?![\\w$])`, "i").test(FF)
```

#### 2306. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25831` → after: `L25831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25831) · [Before (L25831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25831)

```diff
-                               return (0, QJ.g)(ss, /[A-Za-z_$][\w$]*(?![\w$])/g, QJ.k).map((ss => {
+                               return (0, UA.g)(FF, /[A-Za-z_$][\w$]*(?![\w$])/g, UA.l).map((FF => {
```

#### 2307. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25840` → after: `L25840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25840) · [Before (L25840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25840)

```diff
-                                 fs = null !== (ds = new RegExp(String.raw`^\s*${xs}\s*===?\s*(-?\d+)\s*$`).exec(ss)) && void 0 !== ds ? ds : new RegExp(String.raw`^\s*(-?\d+)\s*===?\s*${xs}\s*$`).exec(ss);
+                                 KF = null !== (cF = new RegExp(String.raw`^\s*${IF}\s*===?\s*(-?\d+)\s*$`).exec(FF)) && void 0 !== cF ? cF : new RegExp(String.raw`^\s*(-?\d+)\s*===?\s*${IF}\s*$`).exec(FF);
```

#### 2308. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25851` → after: `L25851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25851) · [Before (L25851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25851)

```diff
-                               const fs = new Set([...ds.callbacks, ...null !== (xs = ds.functions) && void 0 !== xs ? xs : []].map((ss => {
+                               const KF = new Set([...cF.callbacks, ...null !== (IF = cF.functions) && void 0 !== IF ? IF : []].map((FF => {
```

#### 2309. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25869` → after: `L25869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25869) · [Before (L25869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25869)

```diff
-                                     const Gs = new RegExp(`^${nJ(ds)} (\\d{1,4})$`).exec(ss);
+                                     const AF = new RegExp(`^${nA(cF)} (\\d{1,4})$`).exec(FF);
```

#### 2310. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25876` → after: `L25876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25876) · [Before (L25876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25876)

```diff
-                                     else if (ss.startsWith(`${ds}: `) && ss.length > ds.length + 2) {
+                                     else if (FF.startsWith(`${cF}: `) && FF.length > cF.length + 2) {
```

#### 2311. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25908` → after: `L25908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25908) · [Before (L25908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25908)

```diff
-                               const Ys = Rm(Bs, `${xs}\n${ds}`, fs)[0],
+                               const uF = Dm(sF, `${IF}\n${cF}`, KF)[0],
```

#### 2312. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25916` → after: `L25916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25916) · [Before (L25916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25916)

```diff
-                                   const fs = [...ds.callbacks, ...null !== (xs = ds.functions) && void 0 !== xs ? xs : []].filter((ds => ds.name === ss));
+                                   const KF = [...cF.callbacks, ...null !== (IF = cF.functions) && void 0 !== IF ? IF : []].filter((cF => cF.name === FF));
```

#### 2313. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25944` → after: `L25944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25944) · [Before (L25944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25944)

```diff
-                                   const Es = null !== (fs = null === (Bs = ss.valueExpression) || void 0 === Bs ? void 0 : Bs.trim()) && void 0 !== fs ? fs : null;
+                                   const oF = null !== (KF = null === (sF = FF.valueExpression) || void 0 === sF ? void 0 : sF.trim()) && void 0 !== KF ? KF : null;
```

#### 2314. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25950` → after: `L25950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25950) · [Before (L25950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25950)

```diff
-                                         Bs = Fs === Em[0] || Fs === Em[3] || fs !== xs || /^[A-Za-z_$][\w$.]*$/.test(null !== xs && void 0 !== xs ? xs : "");
+                                         sF = BF === km[0] || BF === km[3] || KF !== IF || /^[A-Za-z_$][\w$.]*$/.test(null !== IF && void 0 !== IF ? IF : "");
```

#### 2315. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25952` → after: `L25952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25952) · [Before (L25952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25952)

```diff
-                                         rs = `${fs} === ${Number(ds)}`;
+                                         bF = `${KF} === ${Number(cF)}`;
```

#### 2316. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25957-L25958` → after: `L25957-L25958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25957-L25958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25957-L25958) · [Before (L25957-L25958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25957-L25958)

```diff
-                                     Ns = null === qs ? null : null !== (Gs = null !== (Ys = null !== (Xs = qs[1]) && void 0 !== Xs ? Xs : qs[2]) && void 0 !== Ys ? Ys : qs[3]) && void 0 !== Gs ? Gs : null,
-                                     Ks = null !== Ns && void 0 !== Ns ? Ns : ss.numberExpression,
+                                     GF = null === rF ? null : null !== (AF = null !== (uF = null !== (iF = rF[1]) && void 0 !== iF ? iF : rF[2]) && void 0 !== uF ? uF : rF[3]) && void 0 !== AF ? AF : null,
+                                     kF = null !== GF && void 0 !== GF ? GF : FF.numberExpression,
```

#### 2317. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25965-L25966` → after: `L25965-L25966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25965-L25966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25965-L25966) · [Before (L25965-L25966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25965-L25966)

```diff
-                                       fs = new RegExp(`\\[(?:[^\\]]*[^\\]\\w$.])?${nJ(ss)}(?![\\w$])`).test(Es);
-                                     um(Es).includes(ss) && xs >= 0 && (null !== Ns || !fs) && (rs = `${ss} === ${xs}`)
+                                       KF = new RegExp(`\\[(?:[^\\]]*[^\\]\\w$.])?${nA(FF)}(?![\\w$])`).test(oF);
+                                     fm(oF).includes(FF) && IF >= 0 && (null !== GF || !KF) && (bF = `${FF} === ${IF}`)
```

#### 2318. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25969` → after: `L25969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25969) · [Before (L25969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25969)

```diff
-                                   return null !== rs && um(rs).every((ss => Vs.has(ss))) ? rs : null
+                                   return null !== bF && fm(bF).every((FF => zF.has(FF))) ? bF : null
```

#### 2319. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25984` → after: `L25984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25984) · [Before (L25984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25984)

```diff
-                               const Rs = (null !== (Gs = fs.messages) && void 0 !== Gs ? Gs : []).filter((ss => {
+                               const fF = (null !== (AF = KF.messages) && void 0 !== AF ? AF : []).filter((FF => {
```

#### 2320. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25988` → after: `L25988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR25988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L25988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L25988) · [Before (L25988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L25988)

```diff
-                                 Ss = 1 !== Rs.length || Jm.test(`${xs}\n${ds}`) ? Xs : Rs[0].at;
+                                 MF = 1 !== fF.length || um.test(`${IF}\n${cF}`) ? iF : fF[0].at;
```

#### 2321. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26020` → after: `L26020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26020) · [Before (L26020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26020)

```diff
-                                 for (const Xs of (0, QJ.g)(ss, CV, QJ.k)) mV(Xs[0], ds, xs, fs) || (Xs.index > Ys && Gs.push({
+                                 for (const iF of (0, UA.g)(FF, yJ, UA.l)) mJ(iF[0], cF, IF, KF) || (iF.index > uF && AF.push({
```

#### 2322. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26030` → after: `L26030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26030) · [Before (L26030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26030)

```diff
-                                 title: !0 === ss.isApiCall ? Xs : Ys("Not found in your code"),
+                                 title: !0 === FF.isApiCall ? iF : uF("Not found in your code"),
```

#### 2323. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26032` → after: `L26032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26032) · [Before (L26032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26032)

```diff
-                               }, `${ds}-name-${xs}`) : ss.text))
+                               }, `${cF}-name-${IF}`) : FF.text))
```

#### 2324. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26059` → after: `L26059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26059) · [Before (L26059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26059)

```diff
-                               }, `${xs}-number-${ds}`)] : cm(ss.text, `${xs}-${ds}`, fs)))
+                               }, `${IF}-number-${cF}`)] : am(FF.text, `${IF}-${cF}`, KF)))
```

#### 2325. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26063` → after: `L26063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26063) · [Before (L26063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26063)

```diff
-                               return null === ss.suggestion ? ds("Not a Bloxd item") : `${ds("Not a Bloxd item")}: ${ds("Bloxd writes it")} "${ss.suggestion}"`
+                               return null === FF.suggestion ? cF("Not a Bloxd item") : `${cF("Not a Bloxd item")}: ${cF("Bloxd writes it")} "${FF.suggestion}"`
```

#### 2326. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26074` → after: `L26074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26074) · [Before (L26074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26074)

```diff
-                               for (const Es of Ys) Xs.push(...cm(ss.slice(rs, Es.start), `${ds}-${rs}`, xs, fs)), Xs.push((0, vs.jsx)("span", {
+                               for (const oF of uF) iF.push(...am(FF.slice(bF, oF.start), `${cF}-${bF}`, IF, KF)), iF.push((0, xF.jsx)("span", {
```

#### 2327. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26078-L26079` → after: `L26078-L26079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26078-L26079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26078-L26079) · [Before (L26078-L26079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26078-L26079)

```diff
-                               }, `${ds}-item-${Es.start}`)), rs = Es.end;
-                               return Xs.push(...cm(ss.slice(rs), `${ds}-${rs}`, xs, fs)), Xs
+                               }, `${cF}-item-${oF.start}`)), bF = oF.end;
+                               return iF.push(...am(FF.slice(bF), `${cF}-${bF}`, IF, KF)), iF
```

#### 2328. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26094` → after: `L26094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26094) · [Before (L26094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26094)

```diff
-                                 Ks <= Gs || (Gs > Xs && Ys.push(...Hm(ss.slice(Xs, Gs), ds + ss.slice(0, Xs), `${fs}-${Xs}`, Bs)), Ys.push((0, vs.jsx)("span", {
+                                 kF <= AF || (AF > iF && uF.push(...qm(FF.slice(iF, AF), cF + FF.slice(0, iF), `${KF}-${iF}`, sF)), uF.push((0, xF.jsx)("span", {
```

#### 2329. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26098` → after: `L26098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26098) · [Before (L26098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26098)

```diff
-                                 }, `${fs}-marked-${Gs}`)), Xs = Ks)
+                                 }, `${KF}-marked-${AF}`)), iF = kF)
```

#### 2330. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26100` → after: `L26100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26100) · [Before (L26100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26100)

```diff
-                               return 0 === Xs ? Hm(ss, ds, fs, Bs) : (Xs < ss.length && Ys.push(...Hm(ss.slice(Xs), ds + ss.slice(0, Xs), `${fs}-${Xs}`, Bs)), Ys)
+                               return 0 === iF ? qm(FF, cF, KF, sF) : (iF < FF.length && uF.push(...qm(FF.slice(iF), cF + FF.slice(0, iF), `${KF}-${iF}`, sF)), uF)
```

#### 2331. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26111` → after: `L26111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26111) · [Before (L26111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26111)

```diff
-                                 title: `${xs("What your code says")}: ${ds.hint}`,
+                                 title: `${IF("What your code says")}: ${cF.hint}`,
```

#### 2332. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26125` → after: `L26125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26125) · [Before (L26125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26125)

```diff
-                                 title: `${xs("Worked out by Studio from your code")}:\n${ds.hint}`,
+                                 title: `${IF("Worked out by Studio from your code")}:\n${cF.hint}`,
```

#### 2333. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26165` → after: `L26165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26165) · [Before (L26165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26165)

```diff
-                                   }, `${ds}-note-${Ys}`))
+                                   }, `${cF}-note-${uF}`))
```

#### 2334. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26171-L26172` → after: `L26171-L26172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26171-L26172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26171-L26172) · [Before (L26171-L26172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26171-L26172)

```diff
-                                     const rs = Math.min(Es, Math.max(qs, null !== (Ns = null === (Ks = Gs[Ys]) || void 0 === Ks ? void 0 : Ks.end) && void 0 !== Ns ? Ns : Es));
-                                     rs > qs && fs.push(...ym(ss.slice(qs, rs), ss.slice(0, qs), qs, `${ds}-${qs}`, xs, Bs)), qs = rs, Xs(qs)
+                                     const bF = Math.min(oF, Math.max(rF, null !== (GF = null === (kF = AF[uF]) || void 0 === kF ? void 0 : kF.end) && void 0 !== GF ? GF : oF));
+                                     bF > rF && KF.push(...dm(FF.slice(rF, bF), FF.slice(0, rF), rF, `${cF}-${rF}`, IF, sF)), rF = bF, iF(rF)
```

#### 2335. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26176` → after: `L26176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26176) · [Before (L26176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26176)

```diff
-                               for (const ws of ss.matchAll(rU.f)) {
+                               for (const QF of FF.matchAll(GP.i)) {
```

#### 2336. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26178-L26179` → after: `L26178-L26179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26178-L26179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26178-L26179) · [Before (L26178-L26179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26178-L26179)

```diff
-                                 const [, Gs, Ys, Ls, Vs, Fs, is] = ws, Os = `${ds}-${ws.index}`, ps = ss.slice(0, ws.index);
-                                 if (void 0 !== Gs) fs.push((0, rU.j)(Gs, Ys));
+                                 const [, AF, uF, YF, zF, BF, JF] = QF, SF = `${cF}-${QF.index}`, VF = FF.slice(0, QF.index);
+                                 if (void 0 !== AF) KF.push((0, GP.k)(AF, uF));
```

#### 2337. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26183` → after: `L26183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26183) · [Before (L26183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26183)

```diff
-                                     children: ym(null !== (qs = null !== Ls && void 0 !== Ls ? Ls : Vs) && void 0 !== qs ? qs : "", ps, ws.index + 2, Os, xs, Bs)
+                                     children: dm(null !== (rF = null !== YF && void 0 !== YF ? YF : zF) && void 0 !== rF ? rF : "", VF, QF.index + 2, SF, IF, sF)
```

#### 2338. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26197` → after: `L26197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26197) · [Before (L26197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26197)

```diff
-                                       children: Tm(null !== is && void 0 !== is ? is : "", Os, xs, "code")
+                                       children: Tm(null !== JF && void 0 !== JF ? JF : "", SF, IF, "code")
```

#### 2339. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26199` → after: `L26199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26199) · [Before (L26199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26199)

```diff
-                                     Gs = void 0 === ss ? DN(null !== is && void 0 !== is ? is : "") : null;
+                                     AF = void 0 === FF ? FY(null !== JF && void 0 !== JF ? JF : "") : null;
```

#### 2340. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26202` → after: `L26202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26202) · [Before (L26202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26202)

```diff
-                                     title: (Ns = Gs, Ks = xs.t, `${Ks("World Code has no")} ${Ns}, ${Ks("so this code won't run")}`),
+                                     title: (GF = AF, kF = IF.t, `${kF("World Code has no")} ${GF}, ${kF("so this code won't run")}`),
```

#### 2341. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26204` → after: `L26204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26204) · [Before (L26204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26204)

```diff
-                                   }, Os) : void 0 === ss ? ds : (0, vs.jsx)("span", {
+                                   }, SF) : void 0 === FF ? cF : (0, xF.jsx)("span", {
```

#### 2342. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26229` → after: `L26229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26229) · [Before (L26229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26229)

```diff
-                                 children: [(0, vs.jsx)(us.e, {
+                                 children: [(0, xF.jsx)(tF.b, {
```

#### 2343. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26232` → after: `L26232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26232) · [Before (L26232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26232)

```diff
-                                 }), void 0 === rs ? Xs : (0, vs.jsxs)(vs.Fragment, {
+                                 }), void 0 === bF ? iF : (0, xF.jsxs)(xF.Fragment, {
```

#### 2344. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26255` → after: `L26255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26255) · [Before (L26255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26255)

```diff
-                               Im = new RegExp(`${om}([${String.fromCharCode(mm)}-${String.fromCharCode(63743)}])`, "g");
+                               nm = new RegExp(`${hm}([${String.fromCharCode(mm)}-${String.fromCharCode(63743)}])`, "g");
```

#### 2345. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26259` → after: `L26259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26259) · [Before (L26259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26259)

```diff
-                                 fs = ss.replace(am, ((ss, ds) => lm.test(ds) ? ss : ds.startsWith("[[") && ds.endsWith("]]") && null !== cd(ds.slice(2, -2)) ? ds : (xs.push(ss), om + String.fromCharCode(mm + xs.length - 1)))),
+                                 KF = FF.replace(Om, ((FF, cF) => Um.test(cF) ? FF : cF.startsWith("[[") && cF.endsWith("]]") && null !== DI(cF.slice(2, -2)) ? cF : (IF.push(FF), hm + String.fromCharCode(mm + IF.length - 1)))),
```

#### 2346. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26266` → after: `L26266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26266) · [Before (L26266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26266)

```diff
-                                     "" !== ss && ("text" === (null === xs || void 0 === xs ? void 0 : xs.kind) ? xs.text += ss : ds.push({
+                                     "" !== FF && ("text" === (null === IF || void 0 === IF ? void 0 : IF.kind) ? IF.text += FF : cF.push({
```

#### 2347. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26284` → after: `L26284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26284) · [Before (L26284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26284)

```diff
-                                     const Ks = null !== (Gs = null === (Ys = vd.exec(ss.slice(fs))) || void 0 === Ys ? void 0 : Ys[0]) && void 0 !== Gs ? Gs : "";
+                                     const kF = null !== (AF = null === (uF = CI.exec(FF.slice(KF))) || void 0 === uF ? void 0 : uF[0]) && void 0 !== AF ? AF : "";
```

#### 2348. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26308` → after: `L26308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26308) · [Before (L26308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26308)

```diff
-                                   const ws = dq(Number((null !== (Ks = null !== Bs && void 0 !== Bs ? Bs : Ys) && void 0 !== Ks ? Ks : "").replace(/,/g, "")), null !== Gs && void 0 !== Gs ? Gs : Xs, Number(rs.replace(/,/g, "")), Es);
+                                   const QF = Ik(Number((null !== (kF = null !== sF && void 0 !== sF ? sF : uF) && void 0 !== kF ? kF : "").replace(/,/g, "")), null !== AF && void 0 !== AF ? AF : iF, Number(bF.replace(/,/g, "")), oF);
```

#### 2349. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26313` → after: `L26313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26313) · [Before (L26313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26313)

```diff
-                                   return void 0 === is ? ss : `${fq(is,ds)}${ss.slice(ds.length)}`
+                                   return void 0 === JF ? FF : `${sk(JF,cF)}${FF.slice(cF.length)}`
```

#### 2350. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26342` → after: `L26342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26342) · [Before (L26342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26342)

```diff
-                                 return (0, QJ.r)(ss, Pm, nm, (ss => {
+                                 return (0, UA.t)(FF, Nm, wm, (FF => {
```

#### 2351. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26348-L26349` → after: `L26348-L26349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26348-L26349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26348-L26349) · [Before (L26348-L26349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26348-L26349)

```diff
-                                   const Ys = null !== fs && void 0 !== fs ? fs : "*";
-                                   return (null !== Bs && void 0 !== Bs ? Bs : Gs).split(/(\[\[[^\]\n]+\]\])/).map(((ss, ds) => {
+                                   const uF = null !== KF && void 0 !== KF ? KF : "*";
+                                   return (null !== sF && void 0 !== sF ? sF : AF).split(/(\[\[[^\]\n]+\]\])/).map(((FF, cF) => {
```

#### 2352. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26353` → after: `L26353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26353) · [Before (L26353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26353)

```diff
-                                     return `${xs}${Ys}${ss.trim()}${Ys}${fs}`
+                                     return `${IF}${uF}${FF.trim()}${uF}${KF}`
```

#### 2353. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26366-L26367` → after: `L26366-L26367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26366-L26367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26366-L26367) · [Before (L26366-L26367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26366-L26367)

```diff
-                                     ws = null === Ks || "heatmap" !== ss.link.key ? Ks : OB(gB(Ks, null === (Es = xs.checkData) || void 0 === Es ? void 0 : Es.heatmapEvents), Ns),
-                                     Ls = null !== ws || "heatmap" !== ss.link.key ? ws : Wv(RB(Xs(fs), Ys(fs + 1, Gs.length) + Bs), {
+                                     QF = null === kF || "heatmap" !== FF.link.key ? kF : Bu(Vu(kF, null === (oF = IF.checkData) || void 0 === oF ? void 0 : oF.heatmapEvents), GF),
+                                     YF = null !== QF || "heatmap" !== FF.link.key ? QF : xq(Ru(iF(KF), uF(KF + 1, AF.length) + sF), {
```

#### 2354. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26375` → after: `L26375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26375) · [Before (L26375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26375)

```diff
-                                   }, `${ds}stat-${fs}`)]
+                                   }, `${cF}stat-${KF}`)]
```

#### 2355. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26377` → after: `L26377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26377) · [Before (L26377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26377)

```diff
-                                 return Am(ss.text, `${ds}${fs}`, xs)
+                                 return lm(FF.text, `${cF}${KF}`, IF)
```

#### 2356. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26389` → after: `L26389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26389) · [Before (L26389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26389)

```diff
-                                 children: [(0, vs.jsx)(us.e, {
+                                 children: [(0, xF.jsx)(tF.b, {
```

#### 2357. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26392` → after: `L26392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26392) · [Before (L26392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26392)

```diff
-                                 }), null === ds ? xs("Studio has no data on this: a guess") : `${xs("Only")} ${ds} ${xs("players so far: a guess")}`]
+                                 }), null === cF ? IF("Studio has no data on this: a guess") : `${IF("Only")} ${cF} ${IF("players so far: a guess")}`]
```

#### 2358. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26405-L26406` → after: `L26405-L26406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26405-L26406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26405-L26406) · [Before (L26405-L26406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26405-L26406)

```diff
-                                 title: `${xs("What your code says")}: ${ds.hint}`,
-                                 children: [(0, vs.jsx)(us.e, {
+                                 title: `${IF("What your code says")}: ${cF.hint}`,
+                                 children: [(0, xF.jsx)(tF.b, {
```

#### 2359. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26434` → after: `L26434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26434) · [Before (L26434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26434)

```diff
-                                     }), " ", xs("events"), "" === ss.category ? "" : ` ${xs("in")} ${ss.category}`, " ", xs("are at"), " ", ss.text]
+                                     }), " ", IF("events"), "" === FF.category ? "" : ` ${IF("in")} ${FF.category}`, " ", IF("are at"), " ", FF.text]
```

#### 2360. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26441` → after: `L26441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26441) · [Before (L26441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26441)

```diff
-                                 children: [(0, vs.jsx)(us.e, {
+                                 children: [(0, xF.jsx)(tF.b, {
```

#### 2361. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26463` → after: `L26463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26463) · [Before (L26463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26463)

```diff
-                                 children: [(0, vs.jsx)(us.e, {
+                                 children: [(0, xF.jsx)(tF.b, {
```

#### 2362. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26466` → after: `L26466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26466) · [Before (L26466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26466)

```diff
-                                 }), xs ? `${ds.from} ${fs("also leads to")} ${ds.other}, ${fs("so players who didn't get to")} ${ds.to} ${fs("may have gone there instead")}.` : `${ds.from} ${fs("also leads on to")} ${ds.other} (${ds.otherShare}% ${fs("of its players")}), ${fs("so … [truncated]
+                                 }), IF ? `${cF.from} ${KF("also leads to")} ${cF.other}, ${KF("so players who didn't get to")} ${cF.to} ${KF("may have gone there instead")}.` : `${cF.from} ${KF("also leads on to")} ${cF.other} (${cF.otherShare}% ${KF("of its players")}), ${KF("so … [truncated]
```

#### 2363. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26492-L26493` → after: `L26492-L26493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26492-L26493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26492-L26493) · [Before (L26492-L26493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26492-L26493)

```diff
-                                       text: "turned" === Es ? `Studio turned this round: in your code ${qs}.` : `${fs?"Careful":"Check the direction"}: in your code ${qs}.`,
-                                       hint: "" === ds.usedIn ? `its name, ${ds.name}` : ds.usedIn
+                                       text: "turned" === oF ? `Studio turned this round: in your code ${rF}.` : `${KF?"Careful":"Check the direction"}: in your code ${rF}.`,
+                                       hint: "" === cF.usedIn ? `its name, ${cF.name}` : cF.usedIn
```

#### 2364. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26512` → after: `L26512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26512) · [Before (L26512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26512)

```diff
-                                     }, `bump-${Bs}`)
+                                     }, `bump-${sF}`)
```

#### 2365. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26519` → after: `L26519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26519) · [Before (L26519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26519)

```diff
-                                   }, `guess-${xs}`)
+                                   }, `guess-${IF}`)
```

#### 2366. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26525` → after: `L26525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26525) · [Before (L26525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26525)

```diff
-                                   }, `place-${xs}`)
+                                   }, `place-${IF}`)
```

#### 2367. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26532` → after: `L26532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26532) · [Before (L26532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26532)

```diff
-                                   }, `branch-${xs}`)
+                                   }, `branch-${IF}`)
```

#### 2368. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26538` → after: `L26538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26538) · [Before (L26538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26538)

```diff
-                                   }, `constant-${xs}`)
+                                   }, `constant-${IF}`)
```

#### 2369. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26544` → after: `L26544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26544) · [Before (L26544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26544)

```diff
-                                   }, `goal-${xs}`)
+                                   }, `goal-${IF}`)
```

#### 2370. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26547` → after: `L26547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26547) · [Before (L26547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26547)

```diff
-                               for (const fs of ss.matchAll(rU.f)) {
+                               for (const KF of FF.matchAll(GP.i)) {
```

#### 2371. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26562` → after: `L26562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26562) · [Before (L26562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26562)

```diff
-                                 const Gs = Mm(rs(Es, fs), `g${xs}-`, ds, km(rs(0, Es)), km(rs(fs)));
+                                 const AF = Em(bF(oF, KF), `g${IF}-`, cF, jm(bF(0, oF)), jm(bF(KF)));
```

#### 2372. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26564` → after: `L26564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26564) · [Before (L26564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26564)

```diff
-                               })), ...Mm(rs(Es), `g${Xs.length}-`, ds, km(rs(0, Es)))]
+                               })), ...Em(bF(oF), `g${iF.length}-`, cF, jm(bF(0, oF)))]
```

#### 2373. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26592` → after: `L26592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26592) · [Before (L26592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26592)

```diff
-                                     const Ns = (null !== (Gs = ds.calls) && void 0 !== Gs ? Gs : []).find((ss => {
+                                     const GF = (null !== (AF = cF.calls) && void 0 !== AF ? AF : []).find((FF => {
```

#### 2374. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26599` → after: `L26599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26599) · [Before (L26599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26599)

```diff
-                                       line: null !== (Ys = Ns.line) && void 0 !== Ys ? Ys : null,
+                                       line: null !== (uF = GF.line) && void 0 !== uF ? uF : null,
```

#### 2375. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26636` → after: `L26636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26636) · [Before (L26636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26636)

```diff
-                                   children: [(0, vs.jsx)(us.e, {
+                                   children: [(0, xF.jsx)(tF.b, {
```

#### 2376. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26669` → after: `L26669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26669) · [Before (L26669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26669)

```diff
-                                 children: [(0, vs.jsx)(us.e, {
+                                 children: [(0, xF.jsx)(tF.b, {
```

#### 2377. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26687-L26688` → after: `L26687-L26688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26687-L26688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26687-L26688) · [Before (L26687-L26688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26687-L26688)

```diff
-                                 title: null !== (ds = xs.line) && void 0 !== ds ? ds : `"${xs.text}"`,
-                                 children: [(0, vs.jsx)(us.e, {
+                                 title: null !== (cF = IF.line) && void 0 !== cF ? cF : `"${IF.text}"`,
+                                 children: [(0, xF.jsx)(tF.b, {
```

#### 2378. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26707` → after: `L26707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26707) · [Before (L26707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26707)

```diff
-                                   return `"${ds}"`
+                                   return `"${cF}"`
```

#### 2379. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26718` → after: `L26718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26718) · [Before (L26718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26718)

```diff
-                                 children: [(0, vs.jsx)(us.e, {
+                                 children: [(0, xF.jsx)(tF.b, {
```

#### 2380. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26721` → after: `L26721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26721) · [Before (L26721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26721)

```diff
-                                 }), " ", xs ? `${fs("Studio can't find")} ${Bs} ${fs("in your game")}: ${fs(Gs?"use your own place's name":"use one your game has")}.` : `${fs("Is")} ${Bs} ${fs("in your game? If not, use one that is.")}`]
+                                 }), " ", IF ? `${KF("Studio can't find")} ${sF} ${KF("in your game")}: ${KF(AF?"use your own place's name":"use one your game has")}.` : `${KF("Is")} ${sF} ${KF("in your game? If not, use one that is.")}`]
```

#### 2381. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26731` → after: `L26731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26731) · [Before (L26731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26731)

```diff
-                               const Bs = xs ? "badge" === ds.kind ? `${fs("Your game already has the")} "${ds.name}" ${fs("badge")}` : `${fs("Your game already sends")} "${ds.name}"` : "badge" === ds.kind ? fs("You already have this badge.") : fs("You already have this message.") … [truncated]
+                               const sF = IF ? "badge" === cF.kind ? `${KF("Your game already has the")} "${cF.name}" ${KF("badge")}` : `${KF("Your game already sends")} "${cF.name}"` : "badge" === cF.kind ? KF("You already have this badge.") : KF("You already have this message.") … [truncated]
```

#### 2382. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26734` → after: `L26734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26734) · [Before (L26734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26734)

```diff
-                                 children: [(0, vs.jsx)(us.e, {
+                                 children: [(0, xF.jsx)(tF.b, {
```

#### 2383. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26831` → after: `L26831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26831) · [Before (L26831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26831)

```diff
-                               return qI((0, NF.E)(ss), ds)
+                               return zn((0, QS.y)(FF), cF)
```

#### 2384. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26842` → after: `L26842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26842) · [Before (L26842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26842)

```diff
-                                 children: [xs.includes(ds.counts) ? "" : `${ds.counts}. `, fs("Why this number"), ": ", ds.basis]
+                                 children: [IF.includes(cF.counts) ? "" : `${cF.counts}. `, KF("Why this number"), ": ", cF.basis]
```

#### 2385. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26847` → after: `L26847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26847) · [Before (L26847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26847)

```diff
-                               return `${ds("Target")}: ${ss.change} ${ss.counts}`
+                               return `${cF("Target")}: ${FF.change} ${FF.counts}`
```

#### 2386. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26879` → after: `L26879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26879) · [Before (L26879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26879)

```diff
-                                   children: [(0, vs.jsx)(us.e, {
+                                   children: [(0, xF.jsx)(tF.b, {
```

#### 2387. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26910` → after: `L26910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26910) · [Before (L26910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26910)

```diff
-                                   Es = ss => `${ss}%`,
+                                   oF = FF => `${FF}%`,
```

#### 2388. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26916` → after: `L26916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26916) · [Before (L26916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26916)

```diff
-                                     Ks = [`${Es(Gs)} ${xs("of sessions")} ${Ep(Bs.minutes,xs)}`], ws = Es;
+                                     kF = [`${oF(AF)} ${IF("of sessions")} ${rR(sF.minutes,IF)}`], QF = oF;
```

#### 2389. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26919` → after: `L26919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26919) · [Before (L26919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26919)

```diff
-                                     Ks = [`${Es(Gs)} ${xs("of players at")} `, {
+                                     kF = [`${oF(AF)} ${IF("of players at")} `, {
```

#### 2390. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26921` → after: `L26921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26921) · [Before (L26921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26921)

```diff
-                                     }, ` ${xs("reach")} `, {
+                                     }, ` ${IF("reach")} `, {
```

#### 2391. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26923` → after: `L26923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26923) · [Before (L26923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26923)

```diff
-                                     }, Bs.isOrLater ? ` ${xs("or a later one")}` : ""], ws = Es;
+                                     }, sF.isOrLater ? ` ${IF("or a later one")}` : ""], QF = oF;
```

#### 2392. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26926` → after: `L26926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26926) · [Before (L26926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26926)

```diff
-                                     Ks = [`${rp(Bs.toPlayers)} ${xs("of the")} ${rp(Bs.fromPlayers)} ${xs("players who reached")} ${Bs.from} ${xs("also reached")} ${Bs.to} (${Es(Gs)})`], ws = Es;
+                                     kF = [`${oR(sF.toPlayers)} ${IF("of the")} ${oR(sF.fromPlayers)} ${IF("players who reached")} ${sF.from} ${IF("also reached")} ${sF.to} (${oF(AF)})`], QF = oF;
```

#### 2393. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26929` → after: `L26929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26929) · [Before (L26929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26929)

```diff
-                                     Ks = [`${rp(Gs)} ${xs("plays a day")}`], ws = ss => `${rp(ss)} ${xs("plays a day")}`;
+                                     kF = [`${oR(AF)} ${IF("plays a day")}`], QF = FF => `${oR(FF)} ${IF("plays a day")}`;
```

#### 2394. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26932` → after: `L26932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26932) · [Before (L26932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26932)

```diff
-                                     Ks = [`${xs("an average session lasts")} ${rp(Gs)} ${xs("minutes")}`], ws = ss => `${rp(ss)} ${xs("minutes")}`;
+                                     kF = [`${IF("an average session lasts")} ${oR(AF)} ${IF("minutes")}`], QF = FF => `${oR(FF)} ${IF("minutes")}`;
```

#### 2395. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26935` → after: `L26935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26935) · [Before (L26935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26935)

```diff
-                                     Ks = [`${xs("each player plays")} ${rp(Gs)} ${xs("times in")} ${Bs.days} ${xs("days")}`], ws = ss => `${rp(ss)} ${xs("times")}`
+                                     kF = [`${IF("each player plays")} ${oR(AF)} ${IF("times in")} ${sF.days} ${IF("days")}`], QF = FF => `${oR(FF)} ${IF("times")}`
```

#### 2396. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26938` → after: `L26938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26938) · [Before (L26938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26938)

```diff
-                                   Vs = fs ? "" : `${xs("now")} ${ws(Gs)}`;
+                                   zF = KF ? "" : `${IF("now")} ${QF(AF)}`;
```

#### 2397. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26941-L26943` → after: `L26941-L26943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26941-L26943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26941-L26943) · [Before (L26941-L26943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26941-L26943)

```diff
-                                   const ss = fs ? "" : `, ${Vs}`,
-                                     ds = qs ? `, ${xs("the goal")}` : null === Xs ? "" : `; ${xs("the goal is")} ${Es(Xs)}`;
-                                   Fs = `${rs.helpedAt} ${xs("above")} ${rp(rs.helpedPlayers)} (${Es(Ys)} ${xs("of the new players")}${ss}${ds}) ${Ns}.`
+                                   const FF = KF ? "" : `, ${zF}`,
+                                     cF = rF ? `, ${IF("the goal")}` : null === iF ? "" : `; ${IF("the goal is")} ${oF(iF)}`;
+                                   BF = `${bF.helpedAt} ${IF("above")} ${oR(bF.helpedPlayers)} (${oF(uF)} ${IF("of the new players")}${FF}${cF}) ${GF}.`
```

#### 2398. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26945-L26946` → after: `L26945-L26946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26945-L26946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26945-L26946) · [Before (L26945-L26946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26945-L26946)

```diff
-                                   const ss = Ls ? ` ${xs("over those")} ${rs.days} ${xs("days")}` : "";
-                                   Fs = `${qs?`${xs(Ls?"an average of":"reaching")} ${ws(Ys)}${ss} (${xs("the goal")}${fs?"":`; ${Vs}`})`:`${xs(Ls?"an average above":"above")} ${ws(Ys)}${ss}${fs?"":` (${Vs})`}`} ${Ns}${qs||null===Xs?"":` (${xs("the goal is")} ${ws(Xs)})`}.`
+                                   const FF = YF ? ` ${IF("over those")} ${bF.days} ${IF("days")}` : "";
+                                   BF = `${rF?`${IF(YF?"an average of":"reaching")} ${QF(uF)}${FF} (${IF("the goal")}${KF?"":`; ${zF}`})`:`${IF(YF?"an average above":"above")} ${QF(uF)}${FF}${KF?"":` (${zF})`}`} ${GF}${rF||null===iF?"":` (${IF("the goal is")} ${QF(iF)})`}.`
```

#### 2399. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26949` → after: `L26949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26949) · [Before (L26949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26949)

```diff
-                                   Os = null !== is && is.high >= Ys ? ` ${xs("In the last")} ${vO} ${xs("days, single days went from")} ${rp(is.low)} ${xs("to")} ${ws(is.high)}, ${xs("so go by the average")}.` : "";
+                                   SF = null !== JF && JF.high >= uF ? ` ${IF("In the last")} ${xt} ${IF("days, single days went from")} ${oR(JF.low)} ${IF("to")} ${QF(JF.high)}, ${IF("so go by the average")}.` : "";
```

#### 2400. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26954` → after: `L26954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26954) · [Before (L26954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26954)

```diff
-                                     ps = [`${xs("In")} ${rs.days} ${xs("days")}, ${xs("check")} `, qp(ss), "days" !== rs.kind || Ls ? "" : ` ${xs("over those days")}`, `: ${xs("now")} `, ...Ks, `, ${xs("and")} ${Fs}`];
+                                     VF = [`${IF("In")} ${bF.days} ${IF("days")}, ${IF("check")} `, GR(FF), "days" !== bF.kind || YF ? "" : ` ${IF("over those days")}`, `: ${IF("now")} `, ...kF, `, ${IF("and")} ${BF}`];
```

#### 2401. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26957` → after: `L26957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26957) · [Before (L26957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26957)

```diff
-                                     ps = [`${xs("When")} ${rs.at} ${xs("has about")} ${rp(rs.players)} ${xs("players")}, ${xs("check")} `, qp(ss), `: ${Fs}`]
+                                     VF = [`${IF("When")} ${bF.at} ${IF("has about")} ${oR(bF.players)} ${IF("players")}, ${IF("check")} `, GR(FF), `: ${BF}`]
```

#### 2402. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26962` → after: `L26962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26962) · [Before (L26962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26962)

```diff
-                                       ds = [`${xs("After your change, wait")} ${rs.days} ${xs("days")} (${xs("about")} ${rp(rs.count)} `, "plays" === rs.counts ? xs("new plays") : xs("new players at that step"), `), ${xs("for the chart to count only those, then check")} `, qp(ss) … [truncated]
+                                       cF = [`${IF("After your change, wait")} ${bF.days} ${IF("days")} (${IF("about")} ${oR(bF.count)} `, "plays" === bF.counts ? IF("new plays") : IF("new players at that step"), `), ${IF("for the chart to count only those, then check")} `, GR(FF) … [truncated]
```

#### 2403. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26965` → after: `L26965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26965) · [Before (L26965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26965)

```diff
-                                       ds = [`${xs("After your change, wait")} ${rs.days} ${xs("days, then check")} `, qp(ss), Ls ? ": " : ` ${xs("over those days")}: `];
+                                       cF = [`${IF("After your change, wait")} ${bF.days} ${IF("days, then check")} `, GR(FF), YF ? ": " : ` ${IF("over those days")}: `];
```

#### 2404. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26968` → after: `L26968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26968) · [Before (L26968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26968)

```diff
-                                       ds = [`${xs("After your change, wait until")} ${rs.at} ${xs("has about")} ${rp(rs.players)} ${xs("players")} (${rp(rs.more)} ${xs("more")}), ${xs("then check")} `, qp(ss), ": "]
+                                       cF = [`${IF("After your change, wait until")} ${bF.at} ${IF("has about")} ${oR(bF.players)} ${IF("players")} (${oR(bF.more)} ${IF("more")}), ${IF("then check")} `, GR(FF), ": "]
```

#### 2405. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26970` → after: `L26970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26970) · [Before (L26970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26970)

```diff
-                                   ps = [`${"sessionsLasting"===Bs.kind&&void 0!==Bs.after?`${xs("Your change starts at")} ${Bs.after} ${xs("minutes, so this checks the")} ${Bs.minutes}${xs("-minute mark")}. `:""}${xs("Now")}: `, ...Ks, ". ", ...ds, Fs, Os]
+                                   VF = [`${"sessionsLasting"===sF.kind&&void 0!==sF.after?`${IF("Your change starts at")} ${sF.after} ${IF("minutes, so this checks the")} ${sF.minutes}${IF("-minute mark")}. `:""}${IF("Now")}: `, ...kF, ". ", ...cF, BF, SF]
```

#### 2406. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26975` → after: `L26975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26975) · [Before (L26975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26975)

```diff
-                                   undo: null === ss.undo ? null : [`${xs("If it got worse, put back")} `, {
+                                   undo: null === FF.undo ? null : [`${IF("If it got worse, put back")} `, {
```

#### 2407. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26977` → after: `L26977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26977) · [Before (L26977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26977)

```diff
-                                   }, ...null === ss.undo.inside ? [] : [` ${xs("inside")} `, {
+                                   }, ...null === FF.undo.inside ? [] : [` ${IF("inside")} `, {
```

#### 2408. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L26991` → after: `L26991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR26991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L26991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L26991) · [Before (L26991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L26991)

```diff
-                                   children: [(0, vs.jsx)(us.e, {
+                                   children: [(0, xF.jsx)(tF.b, {
```

#### 2409. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27026` → after: `L27026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27026) · [Before (L27026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27026)

```diff
-                               } = (0, Ls.I)(), ws = null === Xs ? null : Gp(xs, Xs, Gs, Ns.constantLines), Vs = function(ss, ds) {
+                               } = (0, YF.F)(), QF = null === iF ? null : uR(IF, iF, AF, GF.constantLines), zF = function(FF, cF) {
```

#### 2410. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27032` → after: `L27032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27032) · [Before (L27032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27032)

```diff
-                               }(ws, Xs).join("\n"), Fs = (0, fs.useMemo)((() => "" === Vs ? OI : Vs.split("\n")), [Vs]), is = null !== ws && null !== Xs && Ns.isOlder ? xH(ws, Xs, rs) : null, {
+                               }(QF, iF).join("\n"), BF = (0, KF.useMemo)((() => "" === zF ? fn : zF.split("\n")), [zF]), JF = null !== QF && null !== iF && GF.isOlder ? sa(QF, iF, bF) : null, {
```

#### 2411. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27097` → after: `L27097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27097) · [Before (L27097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27097)

```diff
-                               }(null !== (ds = null === es || void 0 === es ? void 0 : es.nextChange) && void 0 !== ds ? ds : gs) : {
+                               }(null !== (cF = null === pF || void 0 === pF ? void 0 : pF.nextChange) && void 0 !== cF ? cF : RF) : {
```

#### 2412. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27102-L27103` → after: `L27102-L27103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27102-L27103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27102-L27103) · [Before (L27102-L27103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27102-L27103)

```diff
-                                 return xs.steps.indexOf(null !== (ds = Ss.get(ss)) && void 0 !== ds ? ds : ss)
-                               }, Hs = Rs.steps.length, Us = Rs.steps.filter((ss => bs.includes(cs(ss)))).length, Ts = null !== Gs && null !== Rs.target && AF(Rs.target, Gs.change), ys = null !== Gs && (null === ws ? gs : xs).blocks.some((ss => "list" === ss.kind ? ss.items.some(( … [truncated]
+                                 return IF.steps.indexOf(null !== (cF = MF.get(FF)) && void 0 !== cF ? cF : FF)
+                               }, CF = fF.steps.length, aF = fF.steps.filter((FF => eF.includes(LF(FF)))).length, qF = null !== AF && null !== fF.target && lS(fF.target, AF.change), PF = null !== AF && (null === QF ? RF : IF).blocks.some((FF => "list" === FF.kind ? FF.items.some(( … [truncated]
```

#### 2413. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27147` → after: `L27147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27147) · [Before (L27147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27147)

```diff
-                                   children: [(0, vs.jsx)(us.e, {
+                                   children: [(0, xF.jsx)(tF.b, {
```

#### 2414. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27152` → after: `L27152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27152) · [Before (L27152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27152)

```diff
-                                     children: [null === Rs.title ? Ks(pY) : `${Ks(pY)}:`, null !== Rs.title && (0, vs.jsxs)("span", {
+                                     children: [null === fF.title ? kF(Vb) : `${kF(Vb)}:`, null !== fF.title && (0, xF.jsxs)("span", {
```

#### 2415. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27160` → after: `L27160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27160) · [Before (L27160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27160)

```diff
-                                     children: `${Us}/${Hs}`
+                                     children: `${aF}/${CF}`
```

#### 2416. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27175` → after: `L27175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27175) · [Before (L27175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27175)

```diff
-                                   children: [(0, vs.jsx)(us.e, {
+                                   children: [(0, xF.jsx)(tF.b, {
```

#### 2417. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27194` → after: `L27194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27194) · [Before (L27194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27194)

```diff
-                                   children: [(0, vs.jsx)(us.e, {
+                                   children: [(0, xF.jsx)(tF.b, {
```

#### 2418. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27210` → after: `L27210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27210) · [Before (L27210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27210)

```diff
-                                   children: [(0, vs.jsx)(us.e, {
+                                   children: [(0, xF.jsx)(tF.b, {
```

#### 2419. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27229` → after: `L27229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27229) · [Before (L27229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27229)

```diff
-                                 Gs = 1 === Bs ? fs("in the first minute") : Bs < 1 ? fs("this early") : `${fs("in the first")} ${Bs} ${fs("minutes")}`,
+                                 AF = 1 === sF ? KF("in the first minute") : sF < 1 ? KF("this early") : `${KF("in the first")} ${sF} ${KF("minutes")}`,
```

#### 2420. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27234` → after: `L27234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27234) · [Before (L27234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27234)

```diff
-                                 children: xs ? `${fs("Nobody dies")} ${Gs} ${fs("in your game, so this may not help")}.` : `${fs("Studio sees no deaths")} ${Gs} (${fs("the earliest")}, ${ds.earliest.name}, ${fs("comes at")} ${Ys} ${fs("min on average")}), ${fs("so this may not be … [truncated]
+                                 children: IF ? `${KF("Nobody dies")} ${AF} ${KF("in your game, so this may not help")}.` : `${KF("Studio sees no deaths")} ${AF} (${KF("the earliest")}, ${cF.earliest.name}, ${KF("comes at")} ${uF} ${KF("min on average")}), ${KF("so this may not be … [truncated]
```

#### 2421. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27247` → after: `L27247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27247) · [Before (L27247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27247)

```diff
-                               } = (0, Ls.I)(), Es = Gs.blocks.flatMap((ss => {
+                               } = (0, YF.F)(), oF = AF.blocks.flatMap((FF => {
```

#### 2422. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27249-L27250` → after: `L27249-L27250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27249-L27250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27249-L27250) · [Before (L27249-L27250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27249-L27250)

```diff
-                                 return "list" === ss.kind ? [null !== (ds = null === (xs = ss.items[0]) || void 0 === xs ? void 0 : xs.text) && void 0 !== ds ? ds : ""] : "paragraph" === ss.kind ? [ss.text] : []
-                               }))[0], qs = null !== (ds = null !== (xs = null !== (fs = null !== (Bs = Gs.title) && void 0 !== Bs ? Bs : null === Ys ? null : wI(Ys, rs)) && void 0 !== fs ? fs : Gs.target) && void 0 !== xs ? xs : Es) && void 0 !== ds ? ds : null;
+                                 return "list" === FF.kind ? [null !== (cF = null === (IF = FF.items[0]) || void 0 === IF ? void 0 : IF.text) && void 0 !== cF ? cF : ""] : "paragraph" === FF.kind ? [FF.text] : []
+                               }))[0], rF = null !== (cF = null !== (IF = null !== (KF = null !== (sF = AF.title) && void 0 !== sF ? sF : null === uF ? null : Sn(uF, bF)) && void 0 !== KF ? KF : AF.target) && void 0 !== IF ? IF : oF) && void 0 !== cF ? cF : null;
```

#### 2423. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27253` → after: `L27253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27253) · [Before (L27253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27253)

```diff
-                                 children: [(0, vs.jsx)(us.e, {
+                                 children: [(0, xF.jsx)(tF.b, {
```

#### 2424. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27290` → after: `L27290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27290) · [Before (L27290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27290)

```diff
-                                 children: [(0, vs.jsx)(us.e, {
+                                 children: [(0, xF.jsx)(tF.b, {
```

#### 2425. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27348` → after: `L27348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27348) · [Before (L27348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27348)

```diff
-                                 return null !== (ss = jS(Vs, Fs, Ws)) && void 0 !== ss ? ss : function(ss, ds, xs, fs) {
+                                 return null !== (FF = ID(zF, BF, DF)) && void 0 !== FF ? FF : function(FF, cF, IF, KF) {
```

#### 2426. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27352` → after: `L27352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27352) · [Before (L27352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27352)

```diff
-                                   const Xs = null !== (Bs = Lm[Ys[1].toLowerCase()]) && void 0 !== Bs ? Bs : Number(Ys[1]),
+                                   const iF = null !== (sF = Jm[uF[1].toLowerCase()]) && void 0 !== sF ? sF : Number(uF[1]),
```

#### 2427. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27358` → after: `L27358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27358) · [Before (L27358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27358)

```diff
-                                       return null !== (ds = null === (xs = Vm.exec(ss)) || void 0 === xs ? void 0 : xs[1]) && void 0 !== ds ? ds : null
+                                       return null !== (cF = null === (IF = Sm.exec(FF)) || void 0 === IF ? void 0 : IF[1]) && void 0 !== cF ? cF : null
```

#### 2428. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27362` → after: `L27362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27362) · [Before (L27362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27362)

```diff
-                                     ws = null !== (Gs = ds.match(/\b(?:on[A-Z]\w*|tick)\b/g)) && void 0 !== Gs ? Gs : [],
+                                     QF = null !== (AF = cF.match(/\b(?:on[A-Z]\w*|tick)\b/g)) && void 0 !== AF ? AF : [],
```

#### 2429. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27365` → after: `L27365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27365) · [Before (L27365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27365)

```diff
-                                   return null !== Ns && 0 !== Es.length && Ls && void 0 !== Vs ? jS([`if (Date.now() - ${Vs}[${Ns}] >= ${6e4*Xs}) {`, ...Es.map((ss => `  ${ss}`)), "}"].join("\n"), "onPlayerJoin", fs) : null
+                                   return null !== GF && 0 !== oF.length && YF && void 0 !== zF ? ID([`if (Date.now() - ${zF}[${GF}] >= ${6e4*iF}) {`, ...oF.map((FF => `  ${FF}`)), "}"].join("\n"), "onPlayerJoin", KF) : null
```

#### 2430. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27381` → after: `L27381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27381) · [Before (L27381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27381)

```diff
-                                     }))).size ? ds[0] : null !== (Ns = null === (Ks = Rm(fs, ss, xs)[0]) || void 0 === Ks ? void 0 : Ks.event) && void 0 !== Ns ? Ns : null,
+                                     }))).size ? cF[0] : null !== (GF = null === (kF = Dm(KF, FF, IF)[0]) || void 0 === kF ? void 0 : kF.event) && void 0 !== GF ? GF : null,
```

#### 2431. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27397` → after: `L27397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27397) · [Before (L27397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27397)

```diff
-                                   Fs = new Set([...null !== (Gs = Ls.params) && void 0 !== Gs ? Gs : [], ...null !== (Ys = Ls.idNames) && void 0 !== Ys ? Ys : [], ...null !== (Xs = null === (rs = Ls.body) || void 0 === rs ? void 0 : rs.locals) && void 0 !== Xs ? Xs : []]),
+                                   BF = new Set([...null !== (AF = YF.params) && void 0 !== AF ? AF : [], ...null !== (uF = YF.idNames) && void 0 !== uF ? uF : [], ...null !== (iF = null === (bF = YF.body) || void 0 === bF ? void 0 : bF.locals) && void 0 !== iF ? iF : []]),
```

#### 2432. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27401-L27402` → after: `L27401-L27402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27401-L27402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27401-L27402) · [Before (L27401-L27402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27401-L27402)

```diff
-                                       Ys = null !== (ds = null === (fs = ss.numberExpression) || void 0 === fs ? void 0 : fs.trim()) && void 0 !== ds ? ds : "",
-                                       Xs = null === Gs ? void 0 : (null !== (Bs = xs.functions) && void 0 !== Bs ? Bs : []).find((ss => ss.name === Gs[Gs.length - 1])),
+                                       uF = null !== (cF = null === (KF = FF.numberExpression) || void 0 === KF ? void 0 : KF.trim()) && void 0 !== cF ? cF : "",
+                                       iF = null === AF ? void 0 : (null !== (sF = IF.functions) && void 0 !== sF ? sF : []).find((FF => FF.name === AF[AF.length - 1])),
```

#### 2433. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27415` → after: `L27415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27415) · [Before (L27415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27415)

```diff
-                               }(Fs, Vs, Ws, ps) : null), [Us, Fs, Vs, Ws, ps]), ys = null !== (ds = null === Us || void 0 === Us ? void 0 : Us.code) && void 0 !== ds ? ds : Vs, Zs = null !== (xs = null !== (Bs = null === Us || void 0 === Us ? void 0 : Us.where) && void 0 !== Bs ? … [truncated]
+                               }(BF, zF, DF, VF) : null), [aF, BF, zF, DF, VF]), PF = null !== (cF = null === aF || void 0 === aF ? void 0 : aF.code) && void 0 !== cF ? cF : zF, TF = null !== (IF = null !== (sF = null === aF || void 0 === aF ? void 0 : aF.where) && void 0 !== sF ? … [truncated]
```

#### 2434. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27440` → after: `L27440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27440) · [Before (L27440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27440)

```diff
-                                 const ds = null === Cs ? ys : Cs.code;
+                                 const cF = null === dF ? PF : dF.code;
```

#### 2435. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27444` → after: `L27444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27444) · [Before (L27444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27444)

```diff
-                                   runnable: null === xs || null === fs ? xs : {
+                                   runnable: null === IF || null === KF ? IF : {
```

#### 2436. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27450` → after: `L27450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27450) · [Before (L27450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27450)

```diff
-                               }), [Cs, ys, Zs, Ws, cs, Hs]), as = null !== (Gs = null === As || void 0 === As ? void 0 : As.code) && void 0 !== Gs ? Gs : null, ls = (0, fs.useMemo)((() => null === (null === As || void 0 === As ? void 0 : As.once) || null === As ? [] : [As.once.na … [truncated]
+                               }), [dF, PF, TF, DF, LF, CF]), lF = null !== (AF = null === XF || void 0 === XF ? void 0 : XF.code) && void 0 !== AF ? AF : null, HF = (0, KF.useMemo)((() => null === (null === XF || void 0 === XF ? void 0 : XF.once) || null === XF ? [] : [XF.once.na … [truncated]
```

#### 2437. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27453` → after: `L27453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27453) · [Before (L27453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27453)

```diff
-                                 const Xs = (null !== (Gs = Bs.messages) && void 0 !== Gs ? Gs : []).filter((ss => !ss.text.includes("\u2026"))),
+                                 const iF = (null !== (AF = sF.messages) && void 0 !== AF ? AF : []).filter((FF => !FF.text.includes("\u2026"))),
```

#### 2438. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27473` → after: `L27473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27473) · [Before (L27473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27473)

```diff
-                                     line: null !== (Ks = xs.line) && void 0 !== Ks ? Ks : null,
+                                     line: null !== (kF = IF.line) && void 0 !== kF ? kF : null,
```

#### 2439. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27500` → after: `L27500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27500) · [Before (L27500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27500)

```diff
-                                     line: null !== (is = ss.line) && void 0 !== is ? is : null,
+                                     line: null !== (JF = FF.line) && void 0 !== JF ? JF : null,
```

#### 2440. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27505` → after: `L27505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27505) · [Before (L27505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27505)

```diff
-                                   ps = lX.test(`${null!==xs&&void 0!==xs?xs:""}\n${fs}`);
+                                   VF = Uo.test(`${null!==IF&&void 0!==IF?IF:""}\n${KF}`);
```

#### 2441. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27515` → after: `L27515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27515) · [Before (L27515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27515)

```diff
-                                   line: null !== (us = Os.line) && void 0 !== us ? us : null,
+                                   line: null !== (tF = SF.line) && void 0 !== tF ? tF : null,
```

#### 2442. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27518-L27519` → after: `L27518-L27519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27518-L27519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27518-L27519) · [Before (L27518-L27519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27518-L27519)

```diff
-                                 const gs = (null !== (Ys = Bs.calls) && void 0 !== Ys ? Ys : []).filter((ss => "giveItem" === ss.name && YX(ss.where) === Vs && void 0 !== ss.strings[0]));
-                                 return oX.test(null !== xs && void 0 !== xs ? xs : "") && ss.split("\n").some((ss => /\bapi\.giveItem\s*\(/.test(ss) && null !== FX(ss, ds, Bs, !0))) && gs.length > 0 ? {
+                                 const RF = (null !== (uF = sF.calls) && void 0 !== uF ? uF : []).filter((FF => "giveItem" === FF.name && uo(FF.where) === zF && void 0 !== FF.strings[0]));
+                                 return ho.test(null !== IF && void 0 !== IF ? IF : "") && FF.split("\n").some((FF => /\bapi\.giveItem\s*\(/.test(FF) && null !== Bo(FF, cF, sF, !0))) && RF.length > 0 ? {
```

#### 2443. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27526` → after: `L27526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27526) · [Before (L27526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27526)

```diff
-                                 const fs = new Set([...(null !== ds && void 0 !== ds ? ds : "").matchAll(BX)].map((ss => {
+                                 const KF = new Set([...(null !== cF && void 0 !== cF ? cF : "").matchAll(so)].map((FF => {
```

#### 2444. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27530-L27531` → after: `L27530-L27531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27530-L27531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27530-L27531) · [Before (L27530-L27531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27530-L27531)

```diff
-                                 return !!(null === ds || 0 === fs.size ? /\bonPlayerJoin\s*=/.test(ss) : 1 === fs.size && fs.has("onPlayerJoin")) && (GS(ss).split("\n").some((ss => dS.test(ss) && xS.test(ss))) || fS.test(null !== xs && void 0 !== xs ? xs : ""))
-                               }(as, Zs, is)), [as, Zs, is]), Qs = Is && function(ss) {
+                                 return !!(null === cF || 0 === KF.size ? /\bonPlayerJoin\s*=/.test(FF) : 1 === KF.size && KF.has("onPlayerJoin")) && (bD(FF).split("\n").some((FF => KD.test(FF) && sD.test(FF))) || AD.test(null !== IF && void 0 !== IF ? IF : ""))
+                               }(lF, TF, JF)), [lF, TF, JF]), mF = hF && function(FF) {
```

#### 2445. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27533` → after: `L27533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27533) · [Before (L27533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27533)

```diff
-                               }(as), ks = (0, fs.useMemo)((() => DN(as)), [as]), Ps = (0, fs.useMemo)((() => EK(as, Zs, Ws)), [as, Zs, Ws]), ns = (0, fs.useMemo)((() => function(ss, ds) {
+                               }(lF), nF = (0, KF.useMemo)((() => FY(lF)), [lF]), ZF = (0, KF.useMemo)((() => kY(lF, TF, DF)), [lF, TF, DF]), jF = (0, KF.useMemo)((() => function(FF, cF) {
```

#### 2446. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27539` → after: `L27539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27539) · [Before (L27539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27539)

```diff
-                                 for (const [, Gs] of(0, QJ.g)(fs, fe, QJ.k)) Je.has(Gs) || xs.has(Gs) || NK.has(Gs) || xe.has(Gs) || Ur.has(Gs) || /^(?:set|clear)(?:Timeout|Interval|Immediate)$|^(?:queueMicrotask|requestAnimationFrame|cancelAnimationFrame)$/.test(Gs) || Bs.includ … [truncated]
+                                 for (const [, AF] of(0, UA.g)(KF, AM, UA.l)) uM.has(AF) || IF.has(AF) || YY.has(AF) || sM.has(AF) || Pr.has(AF) || /^(?:set|clear)(?:Timeout|Interval|Immediate)$|^(?:queueMicrotask|requestAnimationFrame|cancelAnimationFrame)$/.test(AF) || sF.includ … [truncated]
```

#### 2447. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27541` → after: `L27541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27541) · [Before (L27541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27541)

```diff
-                               }(as, Ws)), [as, Ws]), Ms = (0, fs.useMemo)((() => he(as, gs.apiNames)), [as, gs.apiNames]), ts = (0, fs.useMemo)((() => re(as, Ws)), [as, Ws]), {
+                               }(lF, DF)), [lF, DF]), NF = (0, KF.useMemo)((() => vM(lF, RF.apiNames)), [lF, RF.apiNames]), wF = (0, KF.useMemo)((() => GM(lF, DF)), [lF, DF]), {
```

#### 2448. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27544` → after: `L27544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27544) · [Before (L27544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27544)

```diff
-                                 const ss = [...ae(null !== ys && void 0 !== ys ? ys : "", hs, !0), ...ae(Os, hs)];
+                                 const FF = [...UM(null !== PF && void 0 !== PF ? PF : "", EF, !0), ...UM(SF, EF)];
```

#### 2449. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27551` → after: `L27551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27551) · [Before (L27551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27551)

```diff
-                                 if (null === as) return {
+                                 if (null === lF) return {
```

#### 2450. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27566` → after: `L27566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27566) · [Before (L27566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27566)

```diff
-                                   const [, Ns, Ks, ws] = qs, Ls = PX(Ks), Vs = null !== (Bs = null === Ls || void 0 === Ls ? void 0 : Ls.key) && void 0 !== Bs ? Bs : Ks, Fs = `${Vs}: ${ws.trim()},`, is = null === ds || null === (Gs = Jr.exec(ds)) || void 0 === Gs ? void 0 : Gs[1] … [truncated]
+                                   const [, GF, kF, QF] = rF, YF = No(kF), zF = null !== (sF = null === YF || void 0 === YF ? void 0 : YF.key) && void 0 !== sF ? sF : kF, BF = `${zF}: ${QF.trim()},`, JF = null === cF || null === (AF = Ar.exec(cF)) || void 0 === AF ? void 0 : AF[1] … [truncated]
```

#### 2451. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27577` → after: `L27577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27577) · [Before (L27577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27577)

```diff
-                                     code: `${Os[1]} ${Ks} = ${ws.trim()}`,
+                                     code: `${SF[1]} ${kF} = ${QF.trim()}`,
```

#### 2452. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27593` → after: `L27593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27593) · [Before (L27593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27593)

```diff
-                                     gs = void 0 !== ps && ps.startsWith(`${Vs}:`) ? ps : null !== us && us[1] === Ks ? `${Vs}: ${us[2].trim()},` : null;
+                                     RF = void 0 !== VF && VF.startsWith(`${zF}:`) ? VF : null !== tF && tF[1] === kF ? `${zF}: ${tF[2].trim()},` : null;
```

#### 2453. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27596` → after: `L27596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27596) · [Before (L27596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27596)

```diff
-                                     where: `${fs("Replace the line")} \`${gs}\` ${fs("inside")} \`${Ls.object}\``
+                                     where: `${KF("Replace the line")} \`${RF}\` ${KF("inside")} \`${YF.object}\``
```

#### 2454. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27599` → after: `L27599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27599) · [Before (L27599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27599)

```diff
-                                     where: void 0 === is ? `${fs("Replace the line starting")} \`${Vs}:\` ${fs("inside")} \`${Ls.object}\`` : ds
+                                     where: void 0 === JF ? `${KF("Replace the line starting")} \`${zF}:\` ${KF("inside")} \`${YF.object}\`` : cF
```

#### 2455. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27601` → after: `L27601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27601) · [Before (L27601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27601)

```diff
-                                 }(as, Zs, Rs, es, Ss);
+                                 }(lF, TF, fF, pF, MF);
```

#### 2456. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27606` → after: `L27606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27606) · [Before (L27606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27606)

```diff
-                               }), [as, Zs, Rs, es, Ss]), xj = (0, fs.useMemo)((() => LS(sj, jj, Ws)), [sj, jj, Ws]), fj = (0, fs.useMemo)((() => null === sj || null === bs ? [] : function(ss, ds) {
+                               }), [lF, TF, fF, pF, MF]), cc = (0, KF.useMemo)((() => JD(WF, vF, DF)), [WF, vF, DF]), Ic = (0, KF.useMemo)((() => null === WF || null === eF ? [] : function(FF, cF) {
```

#### 2457. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27610` → after: `L27610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27610) · [Before (L27610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27610)

```diff
-                                     Ys = null === Gs ? void 0 : null !== (xs = ds.get(Gs[1])) && void 0 !== xs ? xs : ds.get(null !== (fs = null === (Bs = PX(Gs[1])) || void 0 === Bs ? void 0 : Bs.key) && void 0 !== fs ? fs : ""),
+                                     uF = null === AF ? void 0 : null !== (IF = cF.get(AF[1])) && void 0 !== IF ? IF : cF.get(null !== (KF = null === (sF = No(AF[1])) || void 0 === sF ? void 0 : sF.key) && void 0 !== KF ? KF : ""),
```

#### 2458. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27620` → after: `L27620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27620) · [Before (L27620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27620)

```diff
-                                 if (null !== zs) return null !== (ss = zs.added) && void 0 !== ss ? ss : {
+                                 if (null !== yF) return null !== (FF = yF.added) && void 0 !== FF ? FF : {
```

#### 2459. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27628` → after: `L27628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27628) · [Before (L27628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27628)

```diff
-                                 }], ...FK(as, Zs, Ws, ls)];
+                                 }], ...VY(lF, TF, DF, HF)];
```

#### 2460. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27643-L27646` → after: `L27643-L27646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27643-L27646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27643-L27646) · [Before (L27643-L27646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27643-L27646)

```diff
-                               }), [zs, As, as, Zs, Ws, ls]), Bj = null === xj ? jj : 0 === Jj.top.length ? es("Paste at the bottom of your World Code") : Jj.join.length > 0 ? es("Paste the lines above where they say, and this at the bottom of your World Code") : 1 === Jj.top.leng … [truncated]
-                                 const ss = null !== zs ? zs.unresolved : iK(as, Zs, Ws, ls);
-                                 return null === xj ? ss : ss.filter((ss => !xj.params.includes(ss)))
-                               }), [zs, as, Zs, Ws, ls, xj]), Yj = null === ks && null === Ps && 0 === Ms.length && 0 === ns.length && (null !== zs || 0 === Gj.length) && !Is, Xj = Yj && (null === (null === As || void 0 === As ? void 0 : As.once) || null !== (null === As || void 0 … [truncated]
+                               }), [yF, XF, lF, TF, DF, HF]), sc = null === cc ? vF : 0 === Kc.top.length ? pF("Paste at the bottom of your World Code") : Kc.join.length > 0 ? pF("Paste the lines above where they say, and this at the bottom of your World Code") : 1 === Kc.top.leng … [truncated]
+                                 const FF = null !== yF ? yF.unresolved : tY(lF, TF, DF, HF);
+                                 return null === cc ? FF : FF.filter((FF => !cc.params.includes(FF)))
+                               }), [yF, lF, TF, DF, HF, cc]), uc = null === nF && null === ZF && 0 === NF.length && 0 === jF.length && (null !== yF || 0 === Ac.length) && !hF, ic = uc && (null === (null === XF || void 0 === XF ? void 0 : XF.once) || null !== (null === XF || void 0 … [truncated]
```

#### 2461. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27653` → after: `L27653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27653) · [Before (L27653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27653)

```diff
-                                   return `${ss.slice(0,Gs)}${ds.test} && ${fs.cond}${ss.slice(Gs+fs.cond.length)}`
+                                   return `${FF.slice(0,AF)}${cF.test} && ${KF.cond}${FF.slice(AF+KF.cond.length)}`
```

#### 2462. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27657` → after: `L27657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27657) · [Before (L27657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27657)

```diff
-                                 return null === Gs || /^(?:const|let|var|class|function)\b/.test(Gs) || /;\s*\S/.test(KR(Gs)) ? [`if (${ds.test}) {`, ...Bs.map((ss => `  ${ss}`)), "}"].join("\n") : `if (${ds.test}) ${Gs}`
+                                 return null === AF || /^(?:const|let|var|class|function)\b/.test(AF) || /;\s*\S/.test(ze(AF)) ? [`if (${cF.test}) {`, ...sF.map((FF => `  ${FF}`)), "}"].join("\n") : `if (${cF.test}) ${AF}`
```

#### 2463. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27665` → after: `L27665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27665) · [Before (L27665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27665)

```diff
-                               }(rj.after, Ej) : qj ? null : Xj && null === xj ? bH(Xb(sj, jj, Ws, Os), Os, Ws) : null), [rj, Ej, qj, Xj, xj, sj, jj, Ws, Os]), Kj = null !== (Ys = null === zs || void 0 === zs ? void 0 : zs.added) && void 0 !== Ys ? Ys : null, wj = (0, fs.useMemo)( … [truncated]
+                               }(bc.after, oc) : rc ? null : ic && null === cc ? Ca(rL(WF, vF, DF, SF), SF, DF) : null), [bc, oc, rc, ic, cc, WF, vF, DF, SF]), kc = null !== (uF = null === yF || void 0 === yF ? void 0 : yF.added) && void 0 !== uF ? uF : null, Qc = (0, KF.useMemo)( … [truncated]
```

#### 2464. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27676` → after: `L27676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27676) · [Before (L27676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27676)

```diff
-                                 ["leftOut", (null !== (Xs = null === Cs || void 0 === Cs ? void 0 : Cs.leftOut.length) && void 0 !== Xs ? Xs : 0) > 0],
+                                 ["leftOut", (null !== (iF = null === dF || void 0 === dF ? void 0 : dF.leftOut.length) && void 0 !== iF ? iF : 0) > 0],
```

#### 2465. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27682` → after: `L27682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27682) · [Before (L27682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27682)

```diff
-                               }))) || void 0 === Es ? void 0 : Es[0]) && void 0 !== rs ? rs : null, Vj = ss => !cs || Lj === ss, Fj = Vj("leftOut") ? cI(null !== (qs = null === Cs || void 0 === Cs ? void 0 : Cs.leftOut) && void 0 !== qs ? qs : [], cs) : [], ij = (0, fs.useMemo)(( … [truncated]
+                               }))) || void 0 === oF ? void 0 : oF[0]) && void 0 !== bF ? bF : null, zc = FF => !LF || Yc === FF, Bc = zc("leftOut") ? Pn(null !== (rF = null === dF || void 0 === dF ? void 0 : dF.leftOut) && void 0 !== rF ? rF : [], LF) : [], Jc = (0, KF.useMemo)(( … [truncated]
```

#### 2466. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27689` → after: `L27689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27689) · [Before (L27689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27689)

```diff
-                                 if ((null !== (fs = ds.match(/\([^()]*\)/g)) && void 0 !== fs ? fs : []).some((ss => !av.test(ss))) || zv.test(ds) || Yb(ss)) return null;
+                                 if ((null !== (KF = cF.match(/\([^()]*\)/g)) && void 0 !== KF ? KF : []).some((FF => !Uq.test(FF))) || Oq.test(cF) || oL(FF)) return null;
```

#### 2467. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27694` → after: `L27694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27694) · [Before (L27694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27694)

```diff
-                                 return (0, QJ.g)(Ys, /return(?![\w$])/, QJ.k).length > 0 || Bs.body.locals.some((ss => rK(Ys, ss) && !XK(Ys, ss))) ? null : {
+                                 return (0, UA.g)(uF, /return(?![\w$])/, UA.l).length > 0 || sF.body.locals.some((FF => GY(uF, FF) && !rY(uF, FF))) ? null : {
```

#### 2468. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27700-L27701` → after: `L27700-L27701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27700-L27701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27700-L27701) · [Before (L27700-L27701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27700-L27701)

```diff
-                                 const ds = ss === jj ? ij : null,
-                                   xs = ss === jj && null !== Ts && jj === Ts.name ? Ts : null;
+                                 const cF = FF === vF ? Jc : null,
+                                   IF = FF === vF && null !== qF && vF === qF.name ? qF : null;
```

#### 2469. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27716` → after: `L27716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27716) · [Before (L27716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27716)

```diff
-                                       title: `${ds.after.source}, ${es("line")} ${ds.after.line}: ${ds.after.text}`,
+                                       title: `${cF.after.source}, ${pF("line")} ${cF.after.line}: ${cF.after.text}`,
```

#### 2470. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27742` → after: `L27742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27742) · [Before (L27742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27742)

```diff
-                                       children: [(0, vs.jsx)(us.e, {
+                                       children: [(0, xF.jsx)(tF.b, {
```

#### 2471. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27747` → after: `L27747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27747) · [Before (L27747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27747)

```diff
-                                       code: null !== (Ns = null !== (Ks = null === xj || void 0 === xj ? void 0 : xj.code) && void 0 !== Ks ? Ks : Ej) && void 0 !== Ns ? Ns : sj,
+                                       code: null !== (GF = null !== (kF = null === cc || void 0 === cc ? void 0 : cc.code) && void 0 !== kF ? kF : oc) && void 0 !== GF ? GF : WF,
```

#### 2472. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27752` → after: `L27752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27752) · [Before (L27752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27752)

```diff
-                                       children: Tm(null !== (ws = null !== (Ls = null === xj || void 0 === xj ? void 0 : xj.code) && void 0 !== Ls ? Ls : Ej) && void 0 !== ws ? ws : sj, "next-change-code", gs, "pasteCode")
+                                       children: Tm(null !== (QF = null !== (YF = null === cc || void 0 === cc ? void 0 : cc.code) && void 0 !== YF ? YF : oc) && void 0 !== QF ? QF : WF, "next-change-code", RF, "pasteCode")
```

#### 2473. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27791` → after: `L27791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27791) · [Before (L27791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27791)

```diff
-                                     }), "):", " ", null === os.line ? `"${os.text}"` : (0, vs.jsx)("code", {
+                                     }), "):", " ", null === OF.line ? `"${OF.text}"` : (0, xF.jsx)("code", {
```

#### 2474. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27874` → after: `L27874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27874) · [Before (L27874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27874)

```diff
-                                 children: [(0, vs.jsx)(us.e, {
+                                 children: [(0, xF.jsx)(tF.b, {
```

#### 2475. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27892` → after: `L27892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27892) · [Before (L27892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27892)

```diff
-                                   children: [Bs > 0 && (Bs === ds.length - 1 ? ` ${xs("and")} ` : ", "), (0, vs.jsx)("code", {
+                                   children: [sF > 0 && (sF === cF.length - 1 ? ` ${IF("and")} ` : ", "), (0, xF.jsx)("code", {
```

#### 2476. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27901` → after: `L27901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27901) · [Before (L27901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27901)

```diff
-                               return ss.length <= 1 ? null !== (xs = ss[0]) && void 0 !== xs ? xs : "" : `${ss.slice(0,-1).join(", ")} ${ds("and")} ${ss[ss.length-1]}`
+                               return FF.length <= 1 ? null !== (IF = FF[0]) && void 0 !== IF ? IF : "" : `${FF.slice(0,-1).join(", ")} ${cF("and")} ${FF[FF.length-1]}`
```

#### 2477. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27914` → after: `L27914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27914) · [Before (L27914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27914)

```diff
-                                   children: "gives" === ds.kind ? `${fs("You already give")} ${vI(ds.items,fs)}.` : fs(ss ? "You already have this welcome message." : "You already have this message.")
+                                   children: "gives" === cF.kind ? `${KF("You already give")} ${dn(cF.items,KF)}.` : KF(FF ? "You already have this welcome message." : "You already have this message.")
```

#### 2478. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27926` → after: `L27926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27926) · [Before (L27926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27926)

```diff
-                                   }), "): ", null === ds.line ? `"${ds.text}"` : (0, vs.jsx)("code", {
+                                   }), "): ", null === cF.line ? `"${cF.text}"` : (0, xF.jsx)("code", {
```

#### 2479. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27942` → after: `L27942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27942) · [Before (L27942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27942)

```diff
-                                   children: `api.${ds}`
+                                   children: `api.${cF}`
```

#### 2480. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27957` → after: `L27957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27957) · [Before (L27957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27957)

```diff
-                                   children: `const ${ds} = ${xs}`
+                                   children: `const ${cF} = ${IF}`
```

#### 2481. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27984` → after: `L27984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27984) · [Before (L27984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27984)

```diff
-                                 of null !== (Ns = null === xs || void 0 === xs ? void 0 : xs.renames) && void 0 !== Ns ? Ns : []) {
+                                 of null !== (GF = null === IF || void 0 === IF ? void 0 : IF.renames) && void 0 !== GF ? GF : []) {
```

#### 2482. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L27990` → after: `L27990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR27990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L27990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L27990) · [Before (L27990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L27990)

```diff
-                                 }, `young-${Ks}`))
+                                 }, `young-${kF}`))
```

#### 2483. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28008` → after: `L28008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L28008) · [Before (L28008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L28008)

```diff
-                                 children: [(0, vs.jsx)(us.e, {
+                                 children: [(0, xF.jsx)(tF.b, {
```

#### 2484. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28019` → after: `L28019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L28019) · [Before (L28019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L28019)

```diff
-                               return 1 === xs.length ? `${ds("line")} ${xs[0]}` : `${ds("lines")} ${vI(xs.map(String),ds)}`
+                               return 1 === IF.length ? `${cF("line")} ${IF[0]}` : `${cF("lines")} ${dn(IF.map(String),cF)}`
```

#### 2485. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28035` → after: `L28035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L28035) · [Before (L28035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L28035)

```diff
-                                   children: [(0, vs.jsx)(us.e, {
+                                   children: [(0, xF.jsx)(tF.b, {
```

#### 2486. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28098` → after: `L28098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L28098) · [Before (L28098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L28098)

```diff
-                                 }), " ", fs ? Ys : Xs]
+                                 }), " ", KF ? uF : iF]
```

#### 2487. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28131` → after: `L28131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L28131) · [Before (L28131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L28131)

```diff
-                                     children: [(0, vs.jsx)(us.e, {
+                                     children: [(0, xF.jsx)(tF.b, {
```

#### 2488. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28177` → after: `L28177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L28177) · [Before (L28177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L28177)

```diff
-                                   children: [(0, vs.jsx)(us.e, {
+                                   children: [(0, xF.jsx)(tF.b, {
```

#### 2489. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28221` → after: `L28221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L28221) · [Before (L28221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L28221)

```diff
-                                     children: "insert" === ds.kind ? `  ${ss}` : ss
+                                     children: "insert" === cF.kind ? `  ${FF}` : FF
```

#### 2490. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28223` → after: `L28223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L28223) · [Before (L28223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L28223)

```diff
-                                 }, `added-${xs}`))), "insert" === ds.kind && ds.next.map(((ss, ds) => (0, vs.jsxs)("span", {
+                                 }, `added-${IF}`))), "insert" === cF.kind && cF.next.map(((FF, cF) => (0, xF.jsxs)("span", {
```

#### 2491. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28229` → after: `L28229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L28229) · [Before (L28229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L28229)

```diff
-                                     children: `  ${ss}`
+                                     children: `  ${FF}`
```

#### 2492. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28231` → after: `L28231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L28231) · [Before (L28231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L28231)

```diff
-                                 }, `next-${ds}`))), "insert" === ds.kind && ds.next.length >= oI && (0, vs.jsxs)("span", {
+                                 }, `next-${cF}`))), "insert" === cF.kind && cF.next.length >= jn && (0, xF.jsxs)("span", {
```

#### 2493. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28263` → after: `L28263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L28263) · [Before (L28263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L28263)

```diff
-                                   children: [(0, vs.jsx)(us.e, {
+                                   children: [(0, xF.jsx)(tF.b, {
```

#### 2494. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28323` → after: `L28323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L28323) · [Before (L28323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L28323)

```diff
-                               return [ss, ...ds.map((ss => "string" === typeof ss ? ss : "code" in ss ? ss.code : ""))].join(" ")
+                               return [FF, ...cF.map((FF => "string" === typeof FF ? FF : "code" in FF ? FF.code : ""))].join(" ")
```

#### 2495. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28336` → after: `L28336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L28336) · [Before (L28336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L28336)

```diff
-                                 children: [(0, vs.jsx)(us.e, {
+                                 children: [(0, xF.jsx)(tF.b, {
```

#### 2496. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L28339` → after: `L28339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR28339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L28339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/110.js#L28339) · [Before (L28339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/110.js#L28339)

```diff
-                                 }), Bs("Your events"), (0, vs.jsx)(us.e, {
+                                 }), sF("Your events"), (0, xF.jsx)(tF.b, {
```
