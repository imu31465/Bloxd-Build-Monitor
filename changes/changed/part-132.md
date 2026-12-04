# Changed — Bundle Modifications Report (Part 132 / 175)

- **Updated at**: `2026-12-05T00:12 JST`
- **Part**: `132 / 175` (**402** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 131](part-131.md) · [Part 133 →](part-133.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (0vgmun.d6cc5321 → d74n7s.47e0d8cb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (139 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce)

#### 129. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1725-L1728` → after: `L1774-L1776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1774-L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1774-L1776) · [Before (L1725-L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1725-L1728)

```diff
-       s: () => gI,
-       t: () => wI,
-       u: () => MI,
-       y: () => cI
+       p: () => is,
+       q: () => rs,
+       u: () => Ks
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1730-L1733` → after: `L1778-L1781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1778-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1778-L1781) · [Before (L1730-L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1730-L1733)

```diff
-     var WI = sI(11388),
-       QI = sI(11309);
-     const TI = WI.k.map((II => {
-         const RI = (0, WI.h)(II.source, II.reach).map((II => QI.l[II].id)),
+     var fs = xs(11432),
+       Bs = xs(11351);
+     const Gs = fs.j.map((ss => {
+         const ds = (0, fs.i)(ss.source, ss.reach).map((ss => Bs.f[ss].id)),
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1741-L1742` → after: `L1789-L1790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1789-L1790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1789-L1790) · [Before (L1741-L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1741-L1742)

```diff
-           sourceId: QI.l[II.source].id,
-           fallingId: QI.l[(0, WI.e)(II.source)].id,
+           sourceId: Bs.f[ss.source].id,
+           fallingId: Bs.f[(0, fs.f)(ss.source)].id,
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1745` → after: `L1793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1793) · [Before (L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1745)

```diff
-           stillId: QI.l[II.still].id
+           stillId: Bs.f[ss.still].id
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1779` → after: `L1827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1827) · [Before (L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1779)

```diff
-       return null !== (RI = null === (sI = MI(II)) || void 0 === sI ? void 0 : sI.kind.family) && void 0 !== RI ? RI : cI(II)
+       return null !== (ds = null === (xs = rs(ss)) || void 0 === xs ? void 0 : xs.kind.family) && void 0 !== ds ? ds : Ks(ss)
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1784` → after: `L1832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1832) · [Before (L1784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1784)

```diff
-       return null === II ? null : null !== (RI = lI.get(II)) && void 0 !== RI ? RI : null
+       return null === ss ? null : null !== (ds = qs.get(ss)) && void 0 !== ds ? ds : null
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1786` → after: `L1834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1834) · [Before (L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1786)

```diff
-     QI.l.Obsidian.id, QI.l["Messy Stone"].id;
+     Bs.f.Obsidian.id, Bs.f["Messy Stone"].id;
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1816` → after: `L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1864) · [Before (L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1816)

```diff
-   6500: (II, RI, sI) => {
+   6657: (ss, ds, xs) => {
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1818` → after: `L1866-L1867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1866-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1866-L1867) · [Before (L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1818)

```diff
-       e: () => QI,
+       b: () => Bs,
+       d: () => fs,
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1820-L1822` → after: `L1869-L1870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1869-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1869-L1870) · [Before (L1820-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1820-L1822)

```diff
-       k: () => TI,
-       o: () => MI,
-       q: () => eI
+       i: () => rs,
+       m: () => Ys
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1966` → after: `L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR2014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L2014) · [Before (L1966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1966)

```diff
-       return "string" !== typeof II ? II : Object.hasOwn(TI, II) ? TI[II] : null
+       return "string" !== typeof ss ? ss : Object.hasOwn(Gs, ss) ? Gs[ss] : null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/controller.js` (0vgmun.d6cc5321 → d74n7s.47e0d8cb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/controller.js` (969 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4)

```diff
-   10233: (II, RI, sI) => {
+   10264: (ss, ds, xs) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6-L81` → after: `L6-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L6-L81) · [Before (L6-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L6-L81)

```diff
-       "./nintendo/A.svg": 10239,
-       "./nintendo/B.svg": 10245,
-       "./nintendo/Down.svg": 10253,
-       "./nintendo/Home.svg": 10259,
-       "./nintendo/LB.svg": 10264,
-       "./nintendo/LS.svg": 10267,
-       "./nintendo/LT.svg": 10274,
-       "./nintendo/Left.svg": 10277,
-       "./nintendo/LeftStick.svg": 10279,
-       "./nintendo/Menu.svg": 10283,
-       "./nintendo/RB.svg": 10286,
-       "./nintendo/RS.svg": 10288,
-       "./nintendo/RT.svg": 10296,
-       "./nintendo/Right.svg": 10299,
-       "./nintendo/RightStick.svg": 10305,
-       "./nintendo/Up.svg": 10307,
- ... (60 more removed lines; see GitHub link above)
+       "./nintendo/A.svg": 10269,
+       "./nintendo/B.svg": 10278,
+       "./nintendo/Down.svg": 10287,
+       "./nintendo/Home.svg": 10295,
+       "./nintendo/LB.svg": 10303,
+       "./nintendo/LS.svg": 10310,
+       "./nintendo/LT.svg": 10314,
+       "./nintendo/Left.svg": 10316,
+       "./nintendo/LeftStick.svg": 10318,
+       "./nintendo/Menu.svg": 10324,
+       "./nintendo/RB.svg": 10333,
+       "./nintendo/RS.svg": 10337,
+       "./nintendo/RT.svg": 10344,
+       "./nintendo/Right.svg": 10350,
+       "./nintendo/RightStick.svg": 10355,
+       "./nintendo/Up.svg": 10359,
+ ... (60 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L98` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L98) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L98)

```diff
-     }, QI.resolve = TI, II.exports = QI, QI.id = 10233
+     }, Bs.resolve = Gs, ss.exports = Bs, Bs.id = 10264
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L100` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L100) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L100)

```diff
-   10811: (II, RI, sI) => {
+   10854: (ss, ds, xs) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L102` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L102) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L102)

```diff
-       c: () => ZI,
+       e: () => Ts,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L104) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L104)

```diff
-       j: () => dI
+       i: () => Hs
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L106-L120` → after: `L106-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L106-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L106-L120) · [Before (L106-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L106-L120)

```diff
-     var WI = sI(73),
-       QI = sI(6036),
-       TI = sI(1388),
-       eI = sI(1825),
-       gI = sI(35),
-       MI = sI(5363),
-       OI = sI(3515),
-       lI = sI(1511),
-       AI = sI(4055),
-       cI = sI(2452),
-       zI = sI(2488),
-       JI = sI(1468),
-       qI = sI(30),
-       XI = sI(2068),
-       wI = sI(1368),
+     var fs = xs(66),
+       Bs = xs(5948),
+       Gs = xs(1331),
+       Ys = xs(1765),
+       Xs = xs(19),
+       rs = xs(5297),
+       Es = xs(3505),
+       qs = xs(776),
+       Ns = xs(4029),
+       Ks = xs(2367),
+       ws = xs(2421),
+       Ls = xs(1418),
+       Vs = xs(16),
+       Fs = xs(1956),
+       is = xs(1311),
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L122-L128` → after: `L122-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L122-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L122-L128) · [Before (L122-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L122-L128)

```diff
-       kI = sI(10815),
-       bI = sI(10821),
-       xI = sI(10824),
-       SI = sI(10707),
-       HI = sI(10826),
-       pI = sI(4395),
-       vI = (sI(10829), sI(1575));
+       ps = xs(10860),
+       us = xs(10862),
+       gs = xs(10865),
+       es = xs(10782),
+       Rs = xs(10872),
+       Ss = xs(4387),
+       bs = (xs(10874), xs(1518));
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L140` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L140) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L140)

```diff
-       return "inGame" === qI.b.get("gameState") && !(0, XI.k)()
+       return "inGame" === Vs.c.get("gameState") && !(0, Fs.s)()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L144` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L144) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L144)

```diff
-       return (0, bI.s)(II, lI.j, bI.c, bI.e, bI.h)
+       return (0, us.q)(ss, qs.m, us.g, us.h, us.i)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L149` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L149) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L149)

```diff
-       } = (0, JI.H)(), {
+       } = (0, Ls.I)(), {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L151) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L151)

```diff
-       } = (0, TI.b)(), [sI, qI] = (0, WI.useState)(null), [wI, rI] = (0, WI.useState)(null), dI = (0, WI.useRef)(null), ZI = (0, WI.useCallback)((II => {
+       } = (0, Gs.d)(), [xs, Vs] = (0, fs.useState)(null), [is, cs] = (0, fs.useState)(null), Hs = (0, fs.useRef)(null), Ts = (0, fs.useCallback)((ss => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L156` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L156) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L156)

```diff
-       }), [iI, mI] = (0, WI.useState)(0), VI = (0, WI.useMemo)((() => function(II) {
+       }), [As, zs] = (0, fs.useState)(0), as = (0, fs.useMemo)((() => function(ss) {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L158) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L158)

```diff
-         for (let WI = 0; WI < lI.j; WI++) {
+         for (let fs = 0; fs < qs.m; fs++) {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L160` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L160) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L160)

```diff
-           RI.push(null !== (sI = II[WI]) && void 0 !== sI ? sI : null)
+           ds.push(null !== (xs = ss[fs]) && void 0 !== xs ? xs : null)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L163-L165` → after: `L163-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L163-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L163-L165) · [Before (L163-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L163-L165)

```diff
-       }((0, AI.k)(RI.getPlayerCosmetics().emote))), [RI, iI]);
-       (0, zI.b)("cosmeticsUpdated", (II => {
-         II.some((II => II.local && "emote" === II.vI)) && mI((II => II + 1))
+       }((0, Ns.e)(ds.getPlayerCosmetics().emote))), [ds, As]);
+       (0, ws.d)("cosmeticsUpdated", (ss => {
+         ss.some((ss => ss.local && "emote" === ss.pj)) && zs((ss => ss + 1))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L170` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L170) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L170)

```diff
-           "pad" === II && (0, xI.e)(), DI.current = RI, FI.current = {
+           "pad" === ss && (0, gs.c)(), ls.current = ds, Cs.current = {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L183` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L183) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L183)

```diff
-           const RI = (0, OI.h)(II),
+           const ds = (0, Es.l)(ss),
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L185` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L185) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L185)

```diff
-             WI = sI ? 600 : Math.ceil(1e3 * RI.animation.animation_length / OI.c) + 200;
+             fs = xs ? 600 : Math.ceil(1e3 * ds.animation.animation_length / Es.e) + 200;
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L190` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L190) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L190)

```diff
-       (0, eI.g)("requestToggleEmoteWheel", (() => {
+       (0, Ys.e)("requestToggleEmoteWheel", (() => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L192` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L192) · [Before (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L192)

```diff
-       })), (0, eI.g)("requestEmoteWheelHoldOpen", (() => {
+       })), (0, Ys.e)("requestEmoteWheelHoldOpen", (() => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L194-L197` → after: `L194-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L194-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L194-L197) · [Before (L194-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L194-L197)

```diff
-       })), (0, eI.g)("requestEmoteWheelPadOpen", (II => {
-         null !== sI || !jI() || (0, SI.e)() || (0, HI.p)() || BI("pad", II)
-       })), (0, eI.g)("requestEmoteRepeatLast", (() => {
-         if (null !== sI || !jI() || (0, SI.e)() || (0, HI.p)()) return;
+       })), (0, Ys.e)("requestEmoteWheelPadOpen", (ss => {
+         null !== xs || !vs() || (0, es.d)() || (0, Rs.t)() || os("pad", ss)
+       })), (0, Ys.e)("requestEmoteRepeatLast", (() => {
+         if (null !== xs || !vs() || (0, es.d)() || (0, Rs.t)()) return;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L199) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L199)

```diff
-         null !== II && VI.includes(II) ? fI(II) : BI("pad", !0)
+         null !== ss && as.includes(ss) ? Is(ss) : os("pad", !0)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L203` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L203) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L203)

```diff
-           RI = null !== II ? VI[II] : null;
+           ds = null !== ss ? as[ss] : null;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L206` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L206) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L206)

```diff
-       (0, eI.g)("emoteWheelPadAim", (II => {
+       (0, Ys.e)("emoteWheelPadAim", (ss => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L208-L210` → after: `L208-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L208-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L208-L210) · [Before (L208-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L208-L210)

```diff
-         const RI = (0, bI.B)(II, lI.j, dI.current);
-         ZI(null !== RI && null !== VI[RI] ? RI : null)
-       })), (0, eI.g)("requestEmoteWheelPadCommit", (II => {
+         const ds = (0, us.x)(ss, qs.m, Hs.current);
+         Ts(null !== ds && null !== as[ds] ? ds : null)
+       })), (0, Ys.e)("requestEmoteWheelPadCommit", (ss => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L212` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L212) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L212)

```diff
-       })), (0, eI.g)("appManagerUpdated|activeInputDevice", (II => {
+       })), (0, Ys.e)("appManagerUpdated|activeInputDevice", (ss => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L214-L216` → after: `L214-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L214-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L214-L216) · [Before (L214-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L214-L216)

```diff
-       })), (0, WI.useLayoutEffect)((() => (KI = sI, (0, MI.q)("emoteWheel", "pad" === sI), gI.m.QA(MI.i), () => {
-         KI = null, (0, MI.q)("emoteWheel", !1), gI.m.QA(MI.i)
-       })), [sI]), (0, eI.g)("requestEmoteWheelHoldRelease", (() => {
+       })), (0, fs.useLayoutEffect)((() => (Ws = xs, (0, rs.t)("emoteWheel", "pad" === xs), Xs.k.EE(rs.l), () => {
+         Ws = null, (0, rs.t)("emoteWheel", !1), Xs.k.EE(rs.l)
+       })), [xs]), (0, Ys.e)("requestEmoteWheelHoldRelease", (() => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L218` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L218) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L218)

```diff
-       })), (0, eI.g)("requestEmoteWheelClose", (() => {
+       })), (0, Ys.e)("requestEmoteWheelClose", (() => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L220` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L220) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L220)

```diff
-       })), (0, eI.g)("appManagerUpdated|gameState", (II => {
+       })), (0, Ys.e)("appManagerUpdated|gameState", (ss => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L224` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L224) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L224)

```diff
-         (0, XI.k)() && tI()
+         (0, Fs.s)() && ms()
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L226` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L226) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L226)

```diff
-       if ((0, eI.g)("appManagerUpdated|openEverythingMenuName", UI), (0, eI.g)("appManagerUpdated|openInGameMenuName", UI), (0, eI.g)("pointerLockUpdate", (II => {
+       if ((0, Ys.e)("appManagerUpdated|openEverythingMenuName", ks), (0, Ys.e)("appManagerUpdated|openInGameMenuName", ks), (0, Ys.e)("pointerLockUpdate", (ss => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L236` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L236) · [Before (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L236)

```diff
-         }), [sI, tI]), (0, QI.d)(!0, "click" === sI, "EmoteWheelOverlay"), (0, WI.useEffect)((() => {
+         }), [xs, ms]), (0, Bs.c)(!0, "click" === xs, "EmoteWheelOverlay"), (0, fs.useEffect)((() => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L243-L244` → after: `L243-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L243-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L243-L244) · [Before (L243-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L243-L244)

```diff
-             RI = bI.q * II,
-             WI = bI.o * II,
+             ds = us.n * ss,
+             fs = us.m * ss,
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L258)

```diff
-                 const QI = (0, bI.t)(II, RI, lI.j);
+                 const Bs = (0, us.r)(ss, ds, qs.m);
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L260` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L260) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L260)

```diff
-               }(sI, QI, WI, VI))
+               }(xs, Bs, fs, as))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L265) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L265)

```diff
-         }), [sI, VI, ZI]), null === sI) return null;
+         }), [xs, as, Ts]), null === xs) return null;
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L267-L268` → after: `L267-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L267-L268) · [Before (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L267-L268)

```diff
-         uI = null !== wI ? VI[wI] : null,
-         NI = null !== uI ? (0, OI.h)(uI).displayName : II("emotes:pickEmote");
+         ns = null !== is ? as[is] : null,
+         Ms = null !== ns ? (0, Es.l)(ns).displayName : ss("emotes:pickEmote");
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L279-L280` → after: `L279-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L279-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L279-L280) · [Before (L279-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L279-L280)

```diff
-             width: 2 * bI.q + "rem",
-             height: 2 * bI.q + "rem"
+             width: 2 * us.n + "rem",
+             height: 2 * us.n + "rem"
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L284-L285` → after: `L284-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L284-L285) · [Before (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L284-L285)

```diff
-             viewBox: `0 0 ${bI.l} ${bI.l}`,
-             children: [VI.map(((RI, sI) => {
+             viewBox: `0 0 ${us.k} ${us.k}`,
+             children: [as.map(((ds, xs) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L299` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L299) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L299)

```diff
-                 "aria-label": null !== RI ? (0, OI.h)(RI).displayName : II("emotes:emptySlot")
+                 "aria-label": null !== ds ? (0, Es.l)(ds).displayName : ss("emotes:emptySlot")
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L303-L305` → after: `L303-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L303-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L303-L305) · [Before (L303-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L303-L305)

```diff
-               cx: bI.c,
-               cy: bI.c,
-               r: bI.h
+               cx: us.g,
+               cy: us.g,
+               r: us.i
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L308-L310` → after: `L308-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L308-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L308-L310) · [Before (L308-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L308-L310)

```diff
-               cx: bI.c,
-               cy: bI.c,
-               r: bI.e
+               cx: us.g,
+               cy: us.g,
+               r: us.h
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L315` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L315) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L315)

```diff
-           }), VI.map(((II, RI) => {
+           }), as.map(((ss, ds) => {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L318-L320` → after: `L318-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L318-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L318-L320) · [Before (L318-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L318-L320)

```diff
-               QI = (0, bI.u)(RI, lI.j),
-               TI = bI.b * Math.cos(QI),
-               eI = bI.b * Math.sin(QI);
+               Bs = (0, us.v)(ds, qs.m),
+               Gs = us.e * Math.cos(Bs),
+               Ys = us.e * Math.sin(Bs);
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L327-L329` → after: `L327-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L327-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L327-L329) · [Before (L327-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L327-L329)

```diff
-                 left: `calc(50% + ${TI}rem)`,
-                 top: `calc(50% + ${eI}rem)`,
-                 backgroundImage: sI ? `url(${(0,pI.g)("emote",II)})` : void 0
+                 left: `calc(50% + ${Gs}rem)`,
+                 top: `calc(50% + ${Ys}rem)`,
+                 backgroundImage: xs ? `url(${(0,Ss.e)("emote",ss)})` : void 0
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L341` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L341) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L341)

```diff
-   6658: (II, RI, sI) => {
+   6799: (ss, ds, xs) => {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L344-L346` → after: `L344-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L344-L346) · [Before (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L344-L346)

```diff
-       g: () => bI,
-       j: () => qI,
-       m: () => kI
+       i: () => us,
+       l: () => Vs,
+       o: () => ps
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L348-L353` → after: `L348-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L348-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L348-L353) · [Before (L348-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L348-L353)

```diff
-     var WI = sI(73),
-       QI = sI(6661),
-       TI = sI(5778),
-       eI = sI(1714),
-       gI = sI(4885),
-       MI = sI(1368),
+     var fs = xs(66),
+       Bs = xs(6802),
+       Gs = xs(5695),
+       Ys = xs(1646),
+       Xs = xs(4846),
+       rs = xs(1311),
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L355-L358` → after: `L355-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L355-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L355-L358) · [Before (L355-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L355-L358)

```diff
-       lI = sI(1703),
-       AI = sI(2200),
-       cI = sI(6678),
-       zI = sI(1575);
+       qs = xs(1636),
+       Ns = xs(2102),
+       Ks = xs(6824),
+       ws = xs(1518);
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L384` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L384) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L384)

```diff
-             children: (0, zI.jsx)(TI.b, {
+             children: (0, ws.jsx)(Gs.e, {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L394` → after: `L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L394) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L394)

```diff
-               children: (0, zI.jsx)(eI.d, {
+               children: (0, ws.jsx)(Ys.b, {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L434` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L434) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L434)

```diff
-         rI = vI && wI ? wI : kI,
+         cs = bs && is ? is : ps,
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L437` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L437) · [Before (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L437)

```diff
-           children: [`${RI}: ${AI?AI(SI):SI}`, lI && (0, zI.jsx)(eI.d, {
+           children: [`${ds}: ${Ns?Ns(es):es}`, qs && (0, ws.jsx)(Ys.b, {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L481` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L481) · [Before (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L481)

```diff
-       return (null !== (RI = String(II).split(".")[1]) && void 0 !== RI ? RI : "").length
+       return (null !== (ds = String(ss).split(".")[1]) && void 0 !== ds ? ds : "").length
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L507` → after: `L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L507) · [Before (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L507)

```diff
-         const WI = null !== (II = null === (RI = HI.current) || void 0 === RI ? void 0 : RI.querySelector(".rangeslider")) && void 0 !== II ? II : null;
+         const fs = null !== (ss = null === (ds = Rs.current) || void 0 === ds ? void 0 : ds.querySelector(".rangeslider")) && void 0 !== ss ? ss : null;
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L557` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L557) · [Before (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L557)

```diff
-       return (0, cI.e)(pI, {
+       return (0, Ks.f)(Ss, {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L560` → after: `L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L560) · [Before (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L560)

```diff
-           const WI = null !== xI && void 0 !== xI ? xI : Math.max(eI, Math.round((TI - sI) / 20 / eI) * eI),
+           const fs = null !== gs && void 0 !== gs ? gs : Math.max(Ys, Math.round((Gs - xs) / 20 / Ys) * Ys),
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L566) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L566)

```diff
-           const WI = KI(sI + (OI ? 1 - II : II) * (TI - sI));
+           const fs = Ws(xs + (Es ? 1 - ss : ss) * (Gs - xs));
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L577` → after: `L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L577) · [Before (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L577)

```diff
-         children: (0, zI.jsx)(QI.c, {
+         children: (0, ws.jsx)(Bs.b, {
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L629` → after: `L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L629) · [Before (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L629)

```diff
-           children: [RI, TI && (0, zI.jsx)(eI.d, {
+           children: [ds, Gs && (0, ws.jsx)(Ys.b, {
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L633` → after: `L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L633) · [Before (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L633)

```diff
-         }), (0, zI.jsx)(gI.c, {
+         }), (0, ws.jsx)(Xs.d, {
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L642` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L642) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L642)

```diff
-   10752: (II, RI, sI) => {
+   10800: (ss, ds, xs) => {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L644-L645` → after: `L644-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L644-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L644-L645) · [Before (L644-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L644-L645)

```diff
-       c: () => eI,
-       g: () => TI
+       e: () => Ys,
+       h: () => Gs
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L647` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L647) · [Before (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L647)

```diff
-     var WI = sI(2432);
+     var fs = xs(2342);
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L650` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L650) · [Before (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L650)

```diff
-       eI = II => "Space" === II ? "_" : WI.i[II]
+       Ys = ss => "Space" === ss ? "_" : fs.j[ss]
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L652` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L652) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L652)

```diff
-   10815: (II, RI, sI) => {
+   10860: (ss, ds, xs) => {
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L656` → after: `L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L656) · [Before (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L656)

```diff
-     var WI = sI(30);
+     var fs = xs(16);
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L659` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L659) · [Before (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L659)

```diff
-       return !WI.b.get("isTouchScreen") && null !== document.pointerLockElement
+       return !fs.c.get("isTouchScreen") && null !== document.pointerLockElement
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L662` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L662) · [Before (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L662)

```diff
-   10821: (II, RI, sI) => {
+   10862: (ss, ds, xs) => {
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L669-L670` → after: `L667-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L667-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L667-L670) · [Before (L669-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L669-L670)

```diff
-       l: () => eI,
-       o: () => QI,
+       i: () => rs,
+       k: () => Ys,
+       m: () => Bs,
+       n: () => fs,
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L672-L674` → after: `L672-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L672-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L672-L674) · [Before (L672-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L672-L674)

```diff
-       s: () => JI,
-       t: () => AI,
-       u: () => lI,
+       r: () => Ns,
+       v: () => qs,
+       w: () => Ks,
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L690` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L690) · [Before (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L690)

```diff
-       zI = (II, RI, sI) => Math.hypot(II.x, II.y) < cI ? sI : AI(II.x, II.y, RI),
+       ws = (ss, ds, xs) => Math.hypot(ss.x, ss.y) < Ks ? xs : Ns(ss.x, ss.y, ds),
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L696-L697` → after: `L696-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L696-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L696-L697) · [Before (L696-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L696-L697)

```diff
-           OI = (II, RI) => `${sI+II*Math.cos(RI)} ${sI+II*Math.sin(RI)}`;
-         return [`M ${OI(WI,gI)}`, `L ${OI(QI,gI)}`, `A ${QI} ${QI} 0 0 1 ${OI(QI,MI)}`, `L ${OI(WI,MI)}`, `A ${WI} ${WI} 0 0 0 ${OI(WI,gI)}`, "Z"].join(" ")
+           Es = (ss, ds) => `${xs+ss*Math.cos(ds)} ${xs+ss*Math.sin(ds)}`;
+         return [`M ${Es(fs,Xs)}`, `L ${Es(Bs,Xs)}`, `A ${Bs} ${Bs} 0 0 1 ${Es(Bs,rs)}`, `L ${Es(fs,rs)}`, `A ${fs} ${fs} 0 0 0 ${Es(fs,Xs)}`, "Z"].join(" ")
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L700` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L700) · [Before (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L700)

```diff
-   10841: (II, RI, sI) => {
+   10886: (ss, ds, xs) => {
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L702` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L702) · [Before (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L702)

```diff
-       c: () => eI
+       d: () => Ys
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L704-L706` → after: `L704-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L704-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L704-L706) · [Before (L704-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L704-L706)

```diff
-     var WI = sI(73),
-       QI = sI(10789),
-       TI = sI(3850);
+     var fs = xs(66),
+       Bs = xs(10831),
+       Gs = xs(3847);
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L709-L713` → after: `L709-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L709-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L709-L713) · [Before (L709-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L709-L713)

```diff
-       const II = (0, TI.f)("shopInfo"),
-         [, RI] = (0, WI.useState)((() => (0, QI.d)(II)));
-       return (0, TI.e)("shopInfo", (II => {
-         RI((0, QI.d)(II))
-       })), !(0, QI.d)(II)
+       const ss = (0, Gs.g)("shopInfo"),
+         [, ds] = (0, fs.useState)((() => (0, Bs.b)(ss)));
+       return (0, Gs.d)("shopInfo", (ss => {
+         ds((0, Bs.b)(ss))
+       })), !(0, Bs.b)(ss)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L716` → after: `L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L716) · [Before (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L716)

```diff
-   10189: (II, RI, sI) => {
+   10213: (ss, ds, xs) => {
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L718-L719` → after: `L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L718) · [Before (L718-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L718-L719)

```diff
-       B: () => JI,
-       d: () => eI,
+       c: () => Ys,
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L722-L724` → after: `L722-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L722-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L722-L724) · [Before (L722-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L722-L724)

```diff
-       o: () => cI,
-       q: () => AI,
-       r: () => OI,
+       m: () => Ns,
+       n: () => Es,
+       p: () => Xs,
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L727` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L727) · [Before (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L727)

```diff
-       x: () => zI
+       v: () => Ls
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L795` → after: `L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L795) · [Before (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L795)

```diff
-         return null !== (RI = eI.find((RI => RI.includes(II)))) && void 0 !== RI ? RI : [II]
+         return null !== (ds = Ys.find((ds => ds.includes(ss)))) && void 0 !== ds ? ds : [ss]
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L814` → after: `L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L814) · [Before (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L814)

```diff
-         return [OI(II), ...null !== (RI = lI[II]) && void 0 !== RI ? RI : []]
+         return [Es(ss), ...null !== (ds = qs[ss]) && void 0 !== ds ? ds : []]
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L838` → after: `L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L838) · [Before (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L838)

```diff
-   10186: (II, RI, sI) => {
+   10209: (ss, ds, xs) => {
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L841` → after: `L841-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L841-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L841-L843) · [Before (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L841)

```diff
-       E: () => KI,
+       F: () => ps,
+       G: () => Ws,
+       H: () => qs,
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L843-L844` → after: `L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L845) · [Before (L843-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L843-L844)

```diff
-       L: () => vI,
-       O: () => jI,
+       M: () => vs,
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L846` → after: `L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L847) · [Before (L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L846)

```diff
-       f: () => xI,
+       d: () => gs,
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L848-L850` → after: `L849-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L849-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L849-L851) · [Before (L848-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L848-L850)

```diff
-       l: () => zI,
-       p: () => ZI,
-       s: () => dI,
+       k: () => ws,
+       o: () => Ts,
+       r: () => Hs,
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L852-L854` → after: `L853-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L853-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L853-L854) · [Before (L852-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L852-L854)

```diff
-       w: () => bI,
-       y: () => nI,
-       z: () => pI
+       v: () => us,
+       y: () => Us
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L856-L859` → after: `L856-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L856-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L856-L859) · [Before (L856-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L856-L859)

```diff
-     var WI = sI(10189),
-       QI = sI(10198),
-       TI = sI(10173),
-       eI = sI(10213);
+     var fs = xs(10213),
+       Bs = xs(10216),
+       Gs = xs(10197),
+       Ys = xs(10237);
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L862` → after: `L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L862) · [Before (L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L862)

```diff
-         return null !== (RI = null === (sI = WI.d.find((RI => {
+         return null !== (ds = null === (xs = fs.c.find((ds => {
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L865` → after: `L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L865) · [Before (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L865)

```diff
-         }))) || void 0 === sI ? void 0 : sI[1]) && void 0 !== RI ? RI : II
+         }))) || void 0 === xs ? void 0 : xs[1]) && void 0 !== ds ? ds : ss
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L870` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L870) · [Before (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L870)

```diff
-         return null !== (sI = II[QI]) && void 0 !== sI ? sI : WI.k[QI]
+         return null !== (xs = ss[Bs]) && void 0 !== xs ? xs : fs.i[Bs]
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L883-L888` → after: `L883-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L883-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L883-L888) · [Before (L883-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L883-L888)

```diff
-       lI = (II, RI) => null !== II && void 0 !== II ? II : "nintendo" === RI,
-       AI = II => lI((0, QI.g)().swapConfirmBack, (0, QI.j)()) && OI.get(II) || II,
-       cI = II => MI((0, QI.g)().bindings, AI(II)),
-       zI = II => WI.k[gI(AI(II))],
-       JI = Object.keys(WI.k),
-       qI = II => "gameplay" === (0, WI.r)(II) ? ["gameplay"] : (0, WI.q)(II),
+       qs = (ss, ds) => null !== ss && void 0 !== ss ? ss : "nintendo" === ds,
+       Ns = ss => qs((0, Bs.l)().swapConfirmBack, (0, Bs.m)()) && Es.get(ss) || ss,
+       Ks = ss => rs((0, Bs.l)().bindings, Ns(ss)),
+       ws = ss => fs.i[Xs(Ns(ss))],
+       Ls = Object.keys(fs.i),
+       Vs = ss => "gameplay" === (0, fs.n)(ss) ? ["gameplay"] : (0, fs.m)(ss),
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L895` → after: `L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L895) · [Before (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L895)

```diff
-           eI = new Set((0, WI.t)(RI)),
+           Ys = new Set((0, fs.p)(ds)),
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L906-L908` → after: `L906-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L906-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L906-L908) · [Before (L906-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L906-L908)

```diff
-           const RI = MI(II, AI) === QI ? sI : QI,
-             eI = (0, WI.q)(AI).some((II => WI.o.has(II)));
-           if ((0, TI.I)(RI) && eI) return null;
+           const ds = rs(ss, Ns) === Bs ? xs : Bs,
+             Ys = (0, fs.m)(Ns).some((ss => fs.k.has(ss)));
+           if ((0, Gs.F)(ds) && Ys) return null;
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L911` → after: `L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L911) · [Before (L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L911)

```diff
-         for (const TI of Object.keys(lI)) lI[TI] === WI.k[TI] && delete lI[TI];
+         for (const Gs of Object.keys(qs)) qs[Gs] === fs.i[Gs] && delete qs[Gs];
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L914` → after: `L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L914) · [Before (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L914)

```diff
-       EI = (II, RI) => null !== wI((0, QI.g)().bindings, AI(II), RI),
+       Os = (ss, ds) => null !== is((0, Bs.l)().bindings, Ns(ss), ds),
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L917-L918` → after: `L917-L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L917-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L917-L918) · [Before (L917-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L917-L918)

```diff
-         const sI = wI((0, QI.g)().bindings, AI(II), RI);
-         return !!sI && ((0, QI.n)({
+         const xs = is((0, Bs.l)().bindings, Ns(ss), ds);
+         return !!xs && ((0, Bs.o)({
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L923` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L923) · [Before (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L923)

```diff
-         const sI = (0, WI.t)(RI);
+         const xs = (0, fs.p)(ds);
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L940` → after: `L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L940) · [Before (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L940)

```diff
-         const sI = (0, QI.g)();
+         const xs = (0, Bs.l)();
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L943` → after: `L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L943) · [Before (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L943)

```diff
-           const sI = RI ? SI[II][QI] : WI.k[QI];
+           const xs = ds ? es[ss][Bs] : fs.i[Bs];
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L946-L947` → after: `L946-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L946-L947) · [Before (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L946-L947)

```diff
-         return (0, QI.n)({
-           swapSticks: "southpaw" === II ? RI : sI.swapSticks,
+         return (0, Bs.o)({
+           swapSticks: "southpaw" === ss ? ds : xs.swapSticks,
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L952` → after: `L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L952) · [Before (L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L952)

```diff
-         (0, QI.n)({
+         (0, Bs.o)({
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L957-L959` → after: `L957-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L957-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L957-L959) · [Before (L957-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L957-L959)

```diff
-       rI = () => (0, QI.g)().swapSticks ? "RightStick" : "LeftStick",
-       dI = () => (0, QI.g)().swapSticks ? "LeftStick" : "RightStick",
-       jI = II => (0, QI.g)().swapSticks && (0, TI.I)(II),
+       cs = () => (0, Bs.l)().swapSticks ? "RightStick" : "LeftStick",
+       Hs = () => (0, Bs.l)().swapSticks ? "LeftStick" : "RightStick",
+       vs = ss => (0, Bs.l)().swapSticks && (0, Gs.F)(ss),
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L962-L964` → after: `L962-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L962-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L962-L964) · [Before (L962-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L962-L964)

```diff
-         if (WI.B.has(II)) return rI();
-         const RI = WI.x[II];
-         return RI && ("leaderboard" !== RI || (0, eI.c)(II, (0, eI.b)())) ? cI(RI) : null
+         if (fs.v.has(ss)) return cs();
+         const ds = fs.u[ss];
+         return ds && ("leaderboard" !== ds || (0, Ys.f)(ss, (0, Ys.d)())) ? Ks(ds) : null
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L967` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L967) · [Before (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L967)

```diff
-   10156: (II, RI, sI) => {
+   10187: (ss, ds, xs) => {
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L977-L978` → after: `L977-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L977-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L977-L978) · [Before (L977-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L977-L978)

```diff
-       getControllerSettings: () => cI.g,
-       getGlyphForNoaAction: () => lI.p,
+       getControllerSettings: () => Ks.l,
+       getGlyphForNoaAction: () => qs.o,
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L983` → after: `L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L983) · [Before (L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L983)

```diff
-       getPadRepeatTiming: () => qI.d,
+       getPadRepeatTiming: () => Vs.g,
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L989-L1002` → after: `L989-L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L989-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L989-L1002) · [Before (L989-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L989-L1002)

```diff
-     var QI = sI(1468),
-       TI = sI(1779),
-       eI = sI(10165),
-       gI = sI(95),
-       MI = sI(30),
-       OI = sI(35),
-       lI = sI(10186),
-       AI = sI(10215),
-       cI = sI(10198),
-       zI = sI(10217),
-       JI = sI(10173),
-       qI = sI(10656),
-       XI = sI(10659),
-       wI = sI(2113);
+     var Bs = xs(1418),
+       Gs = xs(1725),
+       Ys = xs(10192),
+       Xs = xs(88),
+       rs = xs(16),
+       Es = xs(19),
+       qs = xs(10209),
+       Ns = xs(10243),
+       Ks = xs(10216),
+       ws = xs(10250),
+       Ls = xs(10197),
+       Vs = xs(10716),
+       Fs = xs(10722),
+       is = xs(2017);
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1022` → after: `L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1022) · [Before (L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1022)

```diff
-           TI = (0, JI.o)(RI.stick, bI(RI.moveDeadzone)),
+           Gs = (0, Ls.i)(ds.stick, us(ds.moveDeadzone)),
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1081` → after: `L1081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1081) · [Before (L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1081)

```diff
-         const RI = (0, JI.o)(II, .2);
+         const ds = (0, Ls.i)(ss, .2);
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1085` → after: `L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1085) · [Before (L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1085)

```diff
-         const sI = (0, JI.o)(II, .2),
+         const xs = (0, Ls.i)(ss, .2),
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1106` → after: `L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1106) · [Before (L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1106)

```diff
-         for (let TI = II instanceof HTMLElement ? II : null !== (WI = null === II || void 0 === II ? void 0 : II.parentElement) && void 0 !== WI ? WI : null; TI; TI = TI.parentElement) {
+         for (let Gs = ss instanceof HTMLElement ? ss : null !== (fs = null === ss || void 0 === ss ? void 0 : ss.parentElement) && void 0 !== fs ? fs : null; Gs; Gs = Gs.parentElement) {
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1113` → after: `L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1113) · [Before (L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1113)

```diff
-         return QI instanceof HTMLElement && vI(QI, RI) ? QI : null
+         return Bs instanceof HTMLElement && bs(Bs, ds) ? Bs : null
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1128` → after: `L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1128) · [Before (L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1128)

```diff
-         let sI = KI(II, RI) ? II : null,
+         let xs = Ws(ss, ds) ? ss : null,
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1154-L1157` → after: `L1154-L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1154-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1154-L1157) · [Before (L1154-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1154-L1157)

```diff
-     var iI = sI(73),
-       mI = sI(1368),
-       VI = sI.n(mI),
-       DI = sI(1575);
+     var As = xs(66),
+       zs = xs(1311),
+       as = xs.n(zs),
+       ls = xs(1518);
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1171` → after: `L1171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1171) · [Before (L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1171)

```diff
-           WI = sI ? `${sI.left},${sI.top},${sI.width},${sI.height}` : "";
+           fs = xs ? `${xs.left},${xs.top},${xs.width},${xs.height}` : "";
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1174` → after: `L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1174) · [Before (L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1174)

```diff
-         this.shownKey = WI, RI.classList.toggle("Visible", null !== sI), sI && (RI.classList.toggle("Snap", QI), RI.style.width = `${sI.width}px`, RI.style.height = `${sI.height}px`, RI.style.transform = `translate(${sI.left}px, ${sI.top}px)`, QI && (RI.offsetWidth, RI.classList. … [truncated]
+         this.shownKey = fs, ds.classList.toggle("Visible", null !== xs), xs && (ds.classList.toggle("Snap", Bs), ds.style.width = `${xs.width}px`, ds.style.height = `${xs.height}px`, ds.style.transform = `translate(${xs.left}px, ${xs.top}px)`, Bs && (ds.offsetWidth, ds.classList. … [truncated]
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1181` → after: `L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1181) · [Before (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1181)

```diff
-         const WI = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!tI){tI=!0;const II=document.createElement("div");II.setAttribute("aria-hidden","true"),II.style.cssText="po … [truncated]
+         const fs = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!ms){ms=!0;const ss=document.createElement("div");ss.setAttribute("aria-hidden","true"),ss.style.cssText="po … [truncated]
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1191` → after: `L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1191) · [Before (L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1191)

```diff
-         return gI <= TI || MI <= eI ? RI : {
+         return Xs <= Gs || rs <= Ys ? ds : {
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1209` → after: `L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1209) · [Before (L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1209)

```diff
-         className: VI()("PadReticle", sI),
+         className: as()("PadReticle", xs),
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1213` → after: `L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1213) · [Before (L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1213)

```diff
-     var UI = sI(10665);
+     var ks = xs(10728);
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1243` → after: `L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1243) · [Before (L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1243)

```diff
-     var NI = sI(10679);
+     var Ms = xs(10739);
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1347-L1348` → after: `L1347-L1348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1347-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1347-L1348) · [Before (L1347-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1347-L1348)

```diff
-     var PI = sI(10681),
-       yI = sI(3766);
+     var Ds = xs(10746),
+       sj = xs(3773);
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1445` → after: `L1445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1445) · [Before (L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1445)

```diff
-         return null !== QI && void 0 !== QI ? QI : WI
+         return null !== Bs && void 0 !== Bs ? Bs : fs
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1520` → after: `L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1520) · [Before (L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1520)

```diff
-       KR = II => II.hasAttribute("data-inven-idx") ? "slot" : II.hasAttribute("data-recipe-key") ? "recipe" : II.hasAttribute("data-craft-ingredient") || (0, yI.z)(II) ? "info" : (0, UI.R)(II) ? "textField" : "button",
+       Wj = ss => ss.hasAttribute("data-inven-idx") ? "slot" : ss.hasAttribute("data-recipe-key") ? "recipe" : ss.hasAttribute("data-craft-ingredient") || (0, sj.w)(ss) ? "info" : (0, ks.P)(ss) ? "textField" : "button",
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1527` → after: `L1527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1527) · [Before (L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1527)

```diff
-           recipe: null !== (RI = II && (null === (sI = dR(II)) || void 0 === sI ? void 0 : sI.getAttribute("data-recipe-key"))) && void 0 !== RI ? RI : null
+           recipe: null !== (ds = ss && (null === (xs = Hj(ss)) || void 0 === xs ? void 0 : xs.getAttribute("data-recipe-key"))) && void 0 !== ds ? ds : null
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1583` → after: `L1583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1583) · [Before (L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1583)

```diff
-           wI = null !== (EI = gI.get(II)) && void 0 !== EI ? EI : null, wI || (wI = {
+           is = null !== (Os = Xs.get(ss)) && void 0 !== Os ? Os : null, is || (is = {
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1604` → after: `L1604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1604) · [Before (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1604)

```diff
-             scrollGroup: null !== (bI = null === XI || void 0 === XI ? void 0 : XI.group) && void 0 !== bI ? bI : null,
+             scrollGroup: null !== (us = null === Fs || void 0 === Fs ? void 0 : Fs.group) && void 0 !== us ? us : null,
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1606` → after: `L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1606) · [Before (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1606)

```diff
-             clip: null !== (xI = null === XI || void 0 === XI ? void 0 : XI.box) && void 0 !== xI ? xI : null,
+             clip: null !== (gs = null === Fs || void 0 === Fs ? void 0 : Fs.box) && void 0 !== gs ? gs : null,
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1610` → after: `L1610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1610) · [Before (L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1610)

```diff
-             scrollContainer: null !== (SI = null === XI || void 0 === XI ? void 0 : XI.container) && void 0 !== SI ? SI : null
+             scrollContainer: null !== (es = null === Fs || void 0 === Fs ? void 0 : Fs.container) && void 0 !== es ? es : null
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1638` → after: `L1638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1638) · [Before (L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1638)

```diff
-         return null !== (II = null === (RI = this.latched) || void 0 === RI ? void 0 : RI.hold) && void 0 !== II ? II : null
+         return null !== (ss = null === (ds = this.latched) || void 0 === ds ? void 0 : ds.hold) && void 0 !== ss ? ss : null
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1644` → after: `L1644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1644) · [Before (L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1644)

```diff
-     var VR = sI(10684);
+     var aj = xs(10750);
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1668` → after: `L1668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1668) · [Before (L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1668)

```diff
-           eI = `${QI}|${Math.round(WI.clientX)},${Math.round(WI.clientY)}`,
+           Ys = `${Bs}|${Math.round(fs.clientX)},${Math.round(fs.clientY)}`,
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1676` → after: `L1676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1676) · [Before (L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1676)

```diff
-         if (gI) return void("element" === TI.kind ? (0, UI.r)(TI.element, TI.element, BR(WI)) : II.hover(null, WI));
+         if (Xs) return void("element" === Gs.kind ? (0, ks.q)(Gs.element, Gs.element, oj(fs)) : ss.hover(null, fs));
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1679` → after: `L1679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1679) · [Before (L1679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1679)

```diff
-         "element" === AI.kind ? (0, UI.r)(AI.element, cI, BR(WI)) : cI && (0, UI.r)(null, cI, BR(WI))
+         "element" === Ns.kind ? (0, ks.q)(Ns.element, Ks, oj(fs)) : Ks && (0, ks.q)(null, Ks, oj(fs))
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1689` → after: `L1689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1689) · [Before (L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1689)

```diff
-         "element" === II.kind && (0, UI.r)(II.element, RI, BR(sI))
+         "element" === ss.kind && (0, ks.q)(ss.element, ds, oj(xs))
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1708` → after: `L1708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1708) · [Before (L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1708)

```diff
-         return 0 !== (0, JI.o)(II, .2).y
+         return 0 !== (0, Ls.i)(ss, .2).y
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1728` → after: `L1728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1728) · [Before (L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1728)

```diff
-     var GR = sI(10692);
+     var Pj = xs(10759);
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1761` → after: `L1761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1761) · [Before (L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1761)

```diff
-         return II = (0, lI.h)("inventory"), !hR.map(lI.h).includes(II) && !(0, JI.I)(II);
+         return ss = (0, qs.h)("inventory"), !jd.map(qs.h).includes(ss) && !(0, Ls.F)(ss);
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1808` → after: `L1808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1808) · [Before (L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1808)

```diff
-               for (const sI of AI.querySelectorAll(`${SR}:first-child`)) {
+               for (const xs of Ns.querySelectorAll(`${ej}:first-child`)) {
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1826` → after: `L1826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1826) · [Before (L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1826)

```diff
-                   wI = XI && !QI.has(XI.container) ? XI : null;
+                   is = Fs && !Bs.has(Fs.container) ? Fs : null;
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1831` → after: `L1831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1831) · [Before (L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1831)

```diff
-                   scrollGroup: null !== (gI = null === wI || void 0 === wI ? void 0 : wI.group) && void 0 !== gI ? gI : null,
+                   scrollGroup: null !== (Xs = null === is || void 0 === is ? void 0 : is.group) && void 0 !== Xs ? Xs : null,
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1833` → after: `L1833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1833) · [Before (L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1833)

```diff
-                   clip: null !== (MI = null === wI || void 0 === wI ? void 0 : wI.box) && void 0 !== MI ? MI : null,
+                   clip: null !== (rs = null === is || void 0 === is ? void 0 : is.box) && void 0 !== rs ? rs : null,
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1837` → after: `L1837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1837) · [Before (L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1837)

```diff
-                   scrollContainer: null !== (OI = null === wI || void 0 === wI ? void 0 : wI.container) && void 0 !== OI ? OI : null
+                   scrollContainer: null !== (Es = null === is || void 0 === is ? void 0 : is.container) && void 0 !== Es ? Es : null
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1885-L1886` → after: `L1885-L1886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1885-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1885-L1886) · [Before (L1885-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1885-L1886)

```diff
-           this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(JI.G.map((II => [II, (0, qI.b)(JI.H)]))), this.stickRepeat = new JI.e((0, qI.b)(JI.hb)), this.pageUpTimer = (0, qI.b)(JI. … [truncated]
-             this.endInteraction((0, PI.d)()), (0, PI.e)() || this.forgetSurface()
+           this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(Ls.A.map((ss => [ss, (0, Vs.d)(Ls.B)]))), this.stickRepeat = new Ls.c((0, Vs.d)(Ls.ab)), this.pageUpTimer = (0, Vs.d)(Ls. … [truncated]
+             this.endInteraction((0, Ds.h)()), (0, Ds.i)() || this.forgetSurface()
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1889` → after: `L1889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1889) · [Before (L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1889)

```diff
-             this.reopenSlotIdx = null !== (II = this.focused ? nR(this.focused).idx : null) && void 0 !== II ? II : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, PI.r)(), this.panelMemory.clear(), this. … [truncated]
+             this.reopenSlotIdx = null !== (ss = this.focused ? Uj(this.focused).idx : null) && void 0 !== ss ? ss : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, Ds.p)(), this.panelMemory.clear(), this. … [truncated]
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1901` → after: `L1901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1901) · [Before (L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1901)

```diff
-             return II === (0, lI.h)("inventoryClose") ? !(null !== (RI = (0, PI.d)()) && void 0 !== RI && RI.isHolding()) : !(II !== (0, lI.h)("inventory") || !Is()) || ((0, JI.I)(II) ? this.isNavButton(II) : yR.some((RI => (0, lI.h)(RI) === II)))
+             return ss === (0, qs.h)("inventoryClose") ? !(null !== (ds = (0, Ds.h)()) && void 0 !== ds && ds.isHolding()) : !(ss !== (0, qs.h)("inventory") || !dd()) || ((0, Ls.F)(ss) ? this.isNavButton(ss) : sd.some((ds => (0, qs.h)(ds) === ss)))
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1906-L1908` → after: `L1906-L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1906-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1906-L1908) · [Before (L1906-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1906-L1908)

```diff
-           const eI = (0, PI.d)();
-           if (!(0, zI.k)()) return void(this.wasShowing && (this.endInteraction(eI), this.rehoverRealPointer()));
-           this.wasShowing = !0, this.applyFocusRequest(), II.wokeDevice && this.focusWakePointer(!(null === eI || void 0 === eI || !eI.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, cI.g)().inventoryNavigation || this.pointer || this.engagePointer( … [truncated]
+           const Ys = (0, Ds.h)();
+           if (!(0, ws.m)()) return void(this.wasShowing && (this.endInteraction(Ys), this.rehoverRealPointer()));
+           this.wasShowing = !0, this.applyFocusRequest(), ss.wokeDevice && this.focusWakePointer(!(null === Ys || void 0 === Ys || !Ys.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, Ks.l)().inventoryNavigation || this.pointer || this.engagePointer( … [truncated]
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1915` → after: `L1915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1915) · [Before (L1915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1915)

```diff
-             JI = null !== (RI = null === (sI = OI.actionElement) || void 0 === sI ? void 0 : sI.querySelector(".DoCraftItem")) && void 0 !== RI ? RI : OI.actionElement;
+             Ls = null !== (ds = null === (xs = Es.actionElement) || void 0 === xs ? void 0 : xs.querySelector(".DoCraftItem")) && void 0 !== ds ? ds : Es.actionElement;
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1942` → after: `L1942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1942) · [Before (L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1942)

```diff
-             pressHints: null !== (WI = null === (QI = OI.press) || void 0 === QI ? void 0 : QI.hints) && void 0 !== WI ? WI : null,
+             pressHints: null !== (fs = null === (Bs = Es.press) || void 0 === Bs ? void 0 : Bs.hints) && void 0 !== fs ? fs : null,
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1954` → after: `L1954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1954) · [Before (L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1954)

```diff
-           const sI = (0, zI.b)();
+           const xs = (0, ws.e)();
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1958` → after: `L1958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1958) · [Before (L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1958)

```diff
-           this.setFocus(null !== (RI = ER(sI, WI)) && void 0 !== RI ? RI : II ? qR(sI, WI, (II => {
+           this.setFocus(null !== (ds = Oj(xs, fs)) && void 0 !== ds ? ds : ss ? Vj(xs, fs, (ss => {
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1965` → after: `L1965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1965) · [Before (L1965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1965)

```diff
-           })) : null, !1), "cursor" === (0, cI.g)().inventoryNavigation && (this.pointer = {
+           })) : null, !1), "cursor" === (0, Ks.l)().inventoryNavigation && (this.pointer = {
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1973` → after: `L1973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1973) · [Before (L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1973)

```diff
-           if (!II || "keyboardMouse" !== MI.b.get("activeInputDevice")) return;
+           if (!ss || "keyboardMouse" !== rs.c.get("activeInputDevice")) return;
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1975` → after: `L1975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1975) · [Before (L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1975)

```diff
-           RI && (0, UI.r)(null, RI, II)
+           ds && (0, ks.q)(null, ds, ss)
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1980` → after: `L1980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1980) · [Before (L1980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1980)

```diff
-           this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(II), this.ring.hide(), this.releasePointer(), this.publishState(VR.b)
+           this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(ss), this.ring.hide(), this.releasePointer(), this.publishState(aj.d)
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1988` → after: `L1988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L1988) · [Before (L1988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1988)

```diff
-           return this.focused && null !== (II = this.getTargets().byElement.get(this.focused)) && void 0 !== II ? II : null
+           return this.focused && null !== (ss = this.getTargets().byElement.get(this.focused)) && void 0 !== ss ? ss : null
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2016` → after: `L2016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2016) · [Before (L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2016)

```diff
-               })(RI, (0, PI.d)()),
+               })(ds, (0, Ds.h)()),
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2019` → after: `L2019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2019) · [Before (L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2019)

```diff
-             QI = null !== II || void 0 !== gI, WI = null !== (TI = null !== (eI = null !== II && void 0 !== II ? II : gI) && void 0 !== eI ? eI : MI && sI.get(MI)) && void 0 !== TI ? TI : kR(RI)
+             Bs = null !== ss || void 0 !== Xs, fs = null !== (Gs = null !== (Ys = null !== ss && void 0 !== ss ? ss : Xs) && void 0 !== Ys ? Ys : rs && xs.get(rs)) && void 0 !== Gs ? Gs : pj(ds)
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2034` → after: `L2034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2034) · [Before (L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2034)

```diff
-             if ("cursor" === (0, cI.g)().inventoryNavigation) {
+             if ("cursor" === (0, Ks.l)().inventoryNavigation) {
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2062` → after: `L2062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2062) · [Before (L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2062)

```diff
-           this.focusTarget = RI, (null === RI || void 0 === RI ? void 0 : RI.element) !== this.focused && (this.focused = null !== (II = null === RI || void 0 === RI ? void 0 : RI.element) && void 0 !== II ? II : null, RI && (this.panelMemory.set(RI.panel, RI.element), this.lastR … [truncated]
+           this.focusTarget = ds, (null === ds || void 0 === ds ? void 0 : ds.element) !== this.focused && (this.focused = null !== (ss = null === ds || void 0 === ds ? void 0 : ds.element) && void 0 !== ss ? ss : null, ds && (this.panelMemory.set(ds.panel, ds.element), this.lastR … [truncated]
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2066` → after: `L2066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2066) · [Before (L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2066)

```diff
-             WI = sI && (0, cI.g)().cursorMagnetism ? gR(XR(sI)) : null;
+             fs = xs && (0, Ks.l)().cursorMagnetism ? Xj(Fj(xs)) : null;
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2069` → after: `L2069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2069) · [Before (L2069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2069)

```diff
-             moveDeadzone: (0, cI.g)().moveDeadzone,
+             moveDeadzone: (0, Ks.l)().moveDeadzone,
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2072` → after: `L2072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2072) · [Before (L2072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2072)

```diff
-             cursorSpeedPercent: (0, cI.g)().cursorSpeed,
+             cursorSpeedPercent: (0, Ks.l)().cursorSpeed,
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2105` → after: `L2105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2105) · [Before (L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2105)

```diff
-             return null !== (WI = JR(QI, RI, sI)) && void 0 !== WI ? WI : qR(II, RI)
+             return null !== (fs = Lj(Bs, ds, xs)) && void 0 !== fs ? fs : Vj(ss, ds)
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2113` → after: `L2113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2113) · [Before (L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2113)

```diff
-           const sI = (0, cI.g)().inventoryNavigation,
+           const xs = (0, Ks.l)().inventoryNavigation,
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2119` → after: `L2119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2119) · [Before (L2119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2119)

```diff
-           for (const MI of JI.G) {
+           for (const rs of Ls.A) {
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2123` → after: `L2123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2123) · [Before (L2123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2123)

```diff
-           const TI = this.stickGate.update(II.leftStick, (0, cI.g)().moveDeadzone);
+           const Gs = this.stickGate.update(ss.leftStick, (0, Ks.l)().moveDeadzone);
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2125-L2126` → after: `L2125-L2126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2125-L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2125-L2126) · [Before (L2125-L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2125-L2126)

```diff
-             const RI = ((II, RI, sI, WI) => "hybrid" !== II ? "cursor" === II : !WI && (RI || sI))(sI, null !== this.pointer, TI, null !== QI);
-             return RI && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(II, "cursor" === sI ? WI : {
+             const ds = ((ss, ds, xs, fs) => "hybrid" !== ss ? "cursor" === ss : !fs && (ds || xs))(xs, null !== this.pointer, Gs, null !== Bs);
+             return ds && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(ss, "cursor" === xs ? fs : {
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2131-L2132` → after: `L2131-L2132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2131-L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2131-L2132) · [Before (L2131-L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2131-L2132)

```diff
-           const eI = (0, JI.o)(II.leftStick, (0, cI.g)().moveDeadzone),
-             gI = this.stickRepeat.update(TI ? (0, JI.kb)(eI) : null, RI);
+           const Ys = (0, Ls.i)(ss.leftStick, (0, Ks.l)().moveDeadzone),
+             Xs = this.stickRepeat.update(Gs ? (0, Ls.cb)(Ys) : null, ds);
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2143-L2144` → after: `L2143-L2144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2143-L2144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2143-L2144) · [Before (L2143-L2144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2143-L2144)

```diff
-           const II = (0, PI.r)();
-           II && (this.targets.invalidate(), this.setFocus((0, PI.c)(this.getTargets().targets, II)))
+           const ss = (0, Ds.p)();
+           ss && (this.targets.invalidate(), this.setFocus((0, Ds.e)(this.getTargets().targets, ss)))
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2161` → after: `L2161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2161) · [Before (L2161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2161)

```diff
-           })(eI, vR), OI = null !== (RI = null === (sI = this.focusTarget) || void 0 === sI ? void 0 : sI.panel) && void 0 !== RI ? RI : null, AI = TI ? 1 : -1, 0 === MI.length ? null : MI[MR(null === OI ? -1 : MI.indexOf(OI), MI.length, AI)]);
+           })(Ys, bj), Es = null !== (ds = null === (xs = this.focusTarget) || void 0 === xs ? void 0 : xs.panel) && void 0 !== ds ? ds : null, Ns = Gs ? 1 : -1, 0 === rs.length ? null : rs[rj(null === Es ? -1 : rs.indexOf(Es), rs.length, Ns)]);
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2166` → after: `L2166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2166) · [Before (L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2166)

```diff
-             JI = null !== (WI = zI.find((II => II.element === cI && II.visible))) && void 0 !== WI ? WI : ss(zI, (0, PI.d)());
+             Ls = null !== (fs = ws.find((ss => ss.element === Ks && ss.visible))) && void 0 !== fs ? fs : fd(ws, (0, Ds.h)());
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2176` → after: `L2176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2176) · [Before (L2176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2176)

```diff
-           if (!II.wasPressed(TI ? WI : sI) && this.hasCategories) return;
+           if (!ss.wasPressed(Gs ? fs : xs) && this.hasCategories) return;
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2182` → after: `L2182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2182) · [Before (L2182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2182)

```diff
-               return (0, UI.o)(WI, (0, UI.C)(WI)), !0
+               return (0, ks.n)(fs, (0, ks.z)(fs)), !0
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2186` → after: `L2186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2186) · [Before (L2186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2186)

```diff
-             const II = null !== (gI = null === (MI = this.focusTarget) || void 0 === MI ? void 0 : MI.scrollGroup) && void 0 !== gI ? gI : null,
+             const ss = null !== (Xs = null === (rs = this.focusTarget) || void 0 === rs ? void 0 : rs.scrollGroup) && void 0 !== Xs ? Xs : null,
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2195` → after: `L2195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2195) · [Before (L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2195)

```diff
-           } = this.getTargets(), AI = this.currentTarget(), cI = AI && iR(AI) ? AI : OI.find((II => iR(II) && II.visible));
+           } = this.getTargets(), Ns = this.currentTarget(), Ks = Ns && Aj(Ns) ? Ns : Es.find((ss => Aj(ss) && ss.visible));
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2201` → after: `L2201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2201) · [Before (L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2201)

```diff
-               eI = QI.y + ("Down" === sI ? WI : -WI);
+               Ys = Bs.y + ("Down" === xs ? fs : -fs);
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2213` → after: `L2213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2213) · [Before (L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2213)

```diff
-           this.setFocus(null !== zI && void 0 !== zI ? zI : cI)
+           this.setFocus(null !== ws && void 0 !== ws ? ws : Ks)
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2220` → after: `L2220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2220) · [Before (L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2220)

```diff
-           } = this.getTargets(), MI = this.pointer, OI = !MI && this.focusTarget && iR(this.focusTarget) ? this.focusTarget.scrollContainer : null, lI = MI && (null === (RI = gI.find((II => II.clip && wR(II.clip, MI)))) || void 0 === RI ? void 0 : RI.scrollContainer), AI = null ! … [truncated]
+           } = this.getTargets(), rs = this.pointer, Es = !rs && this.focusTarget && Aj(this.focusTarget) ? this.focusTarget.scrollContainer : null, qs = rs && (null === (ds = Xs.find((ss => ss.clip && ij(ss.clip, rs)))) || void 0 === ds ? void 0 : ds.scrollContainer), Ns = null ! … [truncated]
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2281` → after: `L2281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2281) · [Before (L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2281)

```diff
-           } = this.getTargets(), QI = document.querySelector(NR), TI = null !== (RI = QI && WI.get(QI)) && void 0 !== RI ? RI : sI.find((II => "hotbar" === II.panel));
+           } = this.getTargets(), Bs = document.querySelector(Mj), Gs = null !== (ds = Bs && fs.get(Bs)) && void 0 !== ds ? ds : xs.find((ss => "hotbar" === ss.panel));
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2294` → after: `L2294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2294) · [Before (L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2294)

```diff
-               kind: "GO"
+               kind: "er"
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2299` → after: `L2299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2299) · [Before (L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2299)

```diff
-             return void(II && (this.dropFrom(II, !1, sI), this.dropLatch.press(II, this.focusKey(), RI, XI.e[(0, cI.g)().tapHoldTime].dropStackMs), this.afterAction()))
+             return void(ss && (this.dropFrom(ss, !1, xs), this.dropLatch.press(ss, this.focusKey(), ds, Fs.c[(0, Ks.l)().tapHoldTime].dropStackMs), this.afterAction()))
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2303` → after: `L2303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2303) · [Before (L2303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2303)

```diff
-           TI && ((II, RI, sI) => "GO" === II.kind ? RI : !RI && sI(II.idx))(TI, sI.isHolding(), sI.hasItemAt) && (this.dropFrom(TI, !0, sI), this.afterAction())
+           Gs && ((ss, ds, xs) => "er" === ss.kind ? ds : !ds && xs(ss.idx))(Gs, xs.isHolding(), xs.hasItemAt) && (this.dropFrom(Gs, !0, xs), this.afterAction())
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2306` → after: `L2306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2306) · [Before (L2306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2306)

```diff
-           "GO" === II.kind ? sI.dropHeld(RI, this.slotPoint()) : sI.dropSlot(II.idx, RI)
+           "er" === ss.kind ? xs.dropHeld(ds, this.slotPoint()) : xs.dropSlot(ss.idx, ds)
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2344` → after: `L2344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2344) · [Before (L2344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2344)

```diff
-               (0, UI.o)(TI, (0, UI.C)(TI));
+               (0, ks.n)(Gs, (0, ks.z)(Gs));
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2347` → after: `L2347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2347) · [Before (L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2347)

```diff
-               (0, UI.R)(TI) && (0, UI.P)(TI);
+               (0, ks.P)(Gs) && (0, ks.N)(Gs);
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2378` → after: `L2378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2378) · [Before (L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2378)

```diff
-           })(II, this.state) || (this.state = II, OI.m.QA(VR.d, II))
+           })(ss, this.state) || (this.state = ss, Es.k.EE(aj.f, ss))
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2382-L2385` → after: `L2382-L2385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2382-L2385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2382-L2385) · [Before (L2382-L2385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2382-L2385)

```diff
-     var es = sI(10695),
-       gs = sI(406),
-       Ms = sI(2068),
-       Os = sI(10189);
+     var Yd = xs(10766),
+       Xd = xs(447),
+       rd = xs(1956),
+       Ed = xs(10213);
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2387` → after: `L2387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2387) · [Before (L2387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2387)

```diff
-       As = II => II instanceof HTMLElement && (0, yI.t)(II) && !(0, yI.z)(II),
+       Nd = ss => ss instanceof HTMLElement && (0, sj.p)(ss) && !(0, sj.w)(ss),
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2391` → after: `L2391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2391) · [Before (L2391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2391)

```diff
-         for (const QI of null !== (sI = null === (WI = II.parentElement) || void 0 === WI ? void 0 : WI.children) && void 0 !== sI ? sI : []) {
+         for (const Bs of null !== (xs = null === (fs = ss.parentElement) || void 0 === fs ? void 0 : fs.children) && void 0 !== xs ? xs : []) {
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2450` → after: `L2450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2450) · [Before (L2450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2450)

```diff
-           WI[sI] && !(QI ? TI : eI) || gI.add(sI)
+           fs[xs] && !(Bs ? Gs : Ys) || Xs.add(xs)
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2519-L2521` → after: `L2519-L2521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2519-L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2519-L2521) · [Before (L2519-L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2519-L2521)

```diff
-     var ds = sI(2131),
-       ns = sI(10698),
-       Zs = sI(10707);
+     var Hd = xs(2034),
+       vd = xs(10775),
+       Ud = xs(10782);
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2523` → after: `L2523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2523) · [Before (L2523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2523)

```diff
-         if ("death" !== II || "inGame" !== MI.b.get("gameState") || "off" === (0, cI.g)().quickChat || null === (0, ds.c)()) return !1;
+         if ("death" !== ss || "inGame" !== rs.c.get("gameState") || "off" === (0, Ks.l)().quickChat || null === (0, Hd.e)()) return !1;
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2527-L2530` → after: `L2527-L2530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2527-L2530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2527-L2530) · [Before (L2527-L2530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2527-L2530)

```diff
-       Cs = new ns.d;
-     var Fs = sI(5664),
-       is = sI(10712),
-       ms = sI(10721);
+       yd = new vd.c;
+     var Zd = xs(5544),
+       Cd = xs(10785),
+       Ad = xs(10790);
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2533` → after: `L2533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2533) · [Before (L2533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2533)

```diff
-         for (const sI of II.querySelectorAll("[data-pad-tabs]"))(0, yI.t)(sI) && (!RI || Number(sI.dataset.padTabs) < Number(RI.dataset.padTabs)) && (RI = sI);
+         for (const xs of ss.querySelectorAll("[data-pad-tabs]"))(0, sj.p)(xs) && (!ds || Number(xs.dataset.padTabs) < Number(ds.dataset.padTabs)) && (ds = xs);
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2542` → after: `L2542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2542) · [Before (L2542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2542)

```diff
-               for (const WI of (0, yI.k)(RI)) {
+               for (const fs of (0, sj.i)(ds)) {
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2558` → after: `L2558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2558) · [Before (L2558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2558)

```diff
-         })([...sI.querySelectorAll("[data-pad-tab]")].filter((II => (0, yI.t)(II) && !(0, yI.z)(II))), WI);
+         })([...xs.querySelectorAll("[data-pad-tab]")].filter((ss => (0, sj.p)(ss) && !(0, sj.w)(ss))), fs);
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2560` → after: `L2560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2560) · [Before (L2560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2560)

```diff
-         const eI = null !== (QI = null === II || void 0 === II ? void 0 : II.getFocused()) && void 0 !== QI ? QI : null,
+         const Ys = null !== (Bs = null === ss || void 0 === ss ? void 0 : ss.getFocused()) && void 0 !== Bs ? Bs : null,
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2563` → after: `L2563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2563) · [Before (L2563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2563)

```diff
-         (0, UI.d)(TI), II && (MI ? Ds(II, RI, MI, sI) : II.setFocus(TI, {
+         (0, ks.c)(Gs), ss && (rs ? ld(ss, ds, rs, xs) : ss.setFocus(Gs, {
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2569-L2570` → after: `L2569-L2570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2569-L2570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2569-L2570) · [Before (L2569-L2570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2569-L2570)

```diff
-         const sI = CI(null !== (RI = rI(II, "x")) && void 0 !== RI ? RI : II),
-           WI = (0, yI.g)(II).filter((II => !(0, yI.z)(II))),
+         const xs = Zs(null !== (ds = cs(ss, "x")) && void 0 !== ds ? ds : ss),
+           fs = (0, sj.e)(ss).filter((ss => !(0, sj.w)(ss))),
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2572` → after: `L2572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2572) · [Before (L2572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2572)

```diff
-         return (QI.length > 0 ? QI : WI).sort(((II, RI) => Ks(II.getBoundingClientRect(), RI.getBoundingClientRect())))
+         return (Bs.length > 0 ? Bs : fs).sort(((ss, ds) => Wd(ss.getBoundingClientRect(), ds.getBoundingClientRect())))
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2575` → after: `L2575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2575) · [Before (L2575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2575)

```diff
-         const WI = [...RI.querySelectorAll("[data-pad-row]")].filter(yI.t),
+         const fs = [...ds.querySelectorAll("[data-pad-row]")].filter(sj.p),
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2598` → after: `L2598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2598) · [Before (L2598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2598)

```diff
-         const TI = null !== (WI = null === II || void 0 === II ? void 0 : II.getFocused()) && void 0 !== WI ? WI : null,
+         const Gs = null !== (fs = null === ss || void 0 === ss ? void 0 : ss.getFocused()) && void 0 !== fs ? fs : null,
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2600` → after: `L2600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2600) · [Before (L2600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2600)

```diff
-           gI = null !== (QI = TI ? rI(TI, eI, RI) : null) && void 0 !== QI ? QI : jI(RI, eI);
+           Xs = null !== (Bs = Gs ? cs(Gs, Ys, ds) : null) && void 0 !== Bs ? Bs : vs(ds, Ys);
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2602` → after: `L2602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2602) · [Before (L2602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2602)

```diff
-         const MI = TI ? (0, UI.C)(TI) : null;
+         const rs = Gs ? (0, ks.z)(Gs) : null;
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2619` → after: `L2619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2619) · [Before (L2619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2619)

```diff
-           gI = vs((0, UI.C)(TI), eI.map((II => II.getBoundingClientRect()))),
+           Xs = bd((0, ks.z)(Gs), Ys.map((ss => ss.getBoundingClientRect()))),
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2621` → after: `L2621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2621) · [Before (L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2621)

```diff
-         return II.setFocus(null !== MI && void 0 !== MI && MI.isConnected ? MI : null !== (WI = eI[gI]) && void 0 !== WI ? WI : null, {
+         return ss.setFocus(null !== rs && void 0 !== rs && rs.isConnected ? rs : null !== (fs = Ys[Xs]) && void 0 !== fs ? fs : null, {
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2627` → after: `L2627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2627) · [Before (L2627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2627)

```diff
-         return (0, JI.I)(RI) || Os.u.some((II => (0, lI.h)(II) === RI)) ? null : RI
+         return (0, Ls.F)(ds) || Ed.t.some((ss => (0, qs.h)(ss) === ds)) ? null : ds
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2633` → after: `L2633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2633) · [Before (L2633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2633)

```diff
-       as = function(II, RI, sI) {
+       td = function(ss, ds, xs) {
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2637` → after: `L2637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2637) · [Before (L2637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2637)

```diff
-             return null !== (RI = null === (sI = Vs(II)) || void 0 === sI ? void 0 : sI.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== RI ? RI : null
+             return null !== (ds = null === (xs = zd(ss)) || void 0 === xs ? void 0 : xs.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== ds ? ds : null
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2640` → after: `L2640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2640) · [Before (L2640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2640)

```diff
-         (0, es.e)(), sI === gs.p.SETTINGS && (0, Ms.h)(MI.b.get("openEverythingMenuName")) ? MI.b.set({
+         (0, Yd.d)(), xs === Xd.u.SETTINGS && (0, rd.m)(rs.c.get("openEverythingMenuName")) ? rs.c.set({
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2642` → after: `L2642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2642) · [Before (L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2642)

```diff
-         }) : (0, Ms.D)((0, ms.c)("padMenuShortcut"), sI, WI), II && TI && QI && Ds(II, RI, TI, QI.closest("[data-pad-tabs]"))
+         }) : (0, rd.T)((0, Ad.e)("padMenuShortcut"), xs, fs), ss && Gs && Bs && ld(ss, ds, Gs, Bs.closest("[data-pad-tabs]"))
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2645-L2647` → after: `L2645-L2647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2645-L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2645-L2647) · [Before (L2645-L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2645-L2647)

```diff
-       Ps = II => null !== (0, is.b)() && "popup" !== II.layer.kind && !Vs(II.root) && !os(II.root),
-       ys = (0, qI.b)(JI.ab),
-       hs = (0, qI.b)(JI.ab),
+       Dd = ss => null !== (0, Cd.e)() && "popup" !== ss.layer.kind && !zd(ss.root) && !hd(ss.root),
+       sx = (0, Vs.d)(Ls._),
+       jx = (0, Vs.d)(Ls._),
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2651` → after: `L2651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2651) · [Before (L2651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2651)

```diff
-             return Ls(RI) && II.isHeld(sI) ? "hold" === Cs.update(II.wasPressed(sI), II.isHeld(sI), performance.now(), XI.e[(0, cI.g)().tapHoldTime].wheelMs) && (AI.e.consumeButton(sI), OI.m.QA(Zs.l), !0) : (Cs.release(), !1)
+             return Td(ds) && ss.isHeld(xs) ? "hold" === yd.update(ss.wasPressed(xs), ss.isHeld(xs), performance.now(), Fs.c[(0, Ks.l)().tapHoldTime].wheelMs) && (Ns.d.consumeButton(xs), Es.k.EE(Ud.l), !0) : (yd.release(), !1)
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2664` → after: `L2664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2664) · [Before (L2664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2664)

```diff
-               null !== (QI = (0, is.b)()) && void 0 !== QI && QI(gI) && II && RI && Ds(II, WI, RI, null)
+               null !== (Bs = (0, Cd.e)()) && void 0 !== Bs && Bs(Xs) && ss && ds && ld(ss, fs, ds, null)
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2675-L2678` → after: `L2675-L2678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2675-L2678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2675-L2678) · [Before (L2675-L2678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2675-L2678)

```diff
-         return Ns(RI, "pause") ? (TI || (0, Ms.n)() && "menu" !== sI.layer.kind || as(II, WI, (0, Ms.n)() ? gs.p.SETTINGS : (0, Fs.e)()), !0) : !!Ns(RI, "leaderboard") && ("home" === sI.layer.kind ? (II => {
-           const RI = [...II.querySelectorAll("[data-pad-notifications]")].find(yI.t);
-           RI && (0, UI.d)(RI)
-         })(WI) : TI || as(II, WI, gs.p.LOBBY_LEADERBOARD, "inGame" === MI.b.get("gameState")), !0)
+         return Md(ds, "pause") ? (Gs || (0, rd.w)() && "menu" !== xs.layer.kind || td(ss, fs, (0, rd.w)() ? Xd.u.SETTINGS : (0, Zd.b)()), !0) : !!Md(ds, "leaderboard") && ("home" === xs.layer.kind ? (ss => {
+           const ds = [...ss.querySelectorAll("[data-pad-notifications]")].find(sj.p);
+           ds && (0, ks.c)(ds)
+         })(fs) : Gs || td(ss, fs, Xd.u.LOBBY_LEADERBOARD, "inGame" === rs.c.get("gameState")), !0)
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2686` → after: `L2686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2686) · [Before (L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2686)

```diff
-           if (QI) return (0, UI.d)(QI), !0;
+           if (Bs) return (0, ks.c)(Bs), !0;
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2689` → after: `L2689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2689) · [Before (L2689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2689)

```diff
-             return RI && (0, yI.w)(RI, sI.root) ? (II.setFocus(RI, {
+             return ds && (0, sj.s)(ds, xs.root) ? (ss.setFocus(ds, {
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2691` → after: `L2691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2691) · [Before (L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2691)

```diff
-             }), (0, UI.d)(RI)) : MI.b.set({
+             }), (0, ks.c)(ds)) : rs.c.set({
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2699` → after: `L2699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2699) · [Before (L2699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2699)

```diff
-           if (!QI || !(0, yI.t)(QI)) return void(0, Ms.D)((0, ms.c)("padMenuShortcut"), gs.p.SOCIAL);
+           if (!Bs || !(0, sj.p)(Bs)) return void(0, rd.T)((0, Ad.e)("padMenuShortcut"), Xd.u.SOCIAL);
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2701` → after: `L2701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2701) · [Before (L2701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2701)

```diff
-           const TI = null !== (sI = null === (WI = QI.querySelector("[data-pad-friends-start]")) || void 0 === WI ? void 0 : WI.getBoundingClientRect().top) && void 0 !== sI ? sI : -1 / 0,
+           const Gs = null !== (xs = null === (fs = Bs.querySelector("[data-pad-friends-start]")) || void 0 === fs ? void 0 : fs.getBoundingClientRect().top) && void 0 !== xs ? xs : -1 / 0,
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2704` → after: `L2704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2704) · [Before (L2704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2704)

```diff
-             MI = gI.length > 0 ? gI : eI,
+             rs = Xs.length > 0 ? Xs : Ys,
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2713` → after: `L2713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2713) · [Before (L2713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2713)

```diff
-         const QI = (0, UI.E)(II);
+         const Bs = (0, ks.D)(ss);
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2715-L2716` → after: `L2715-L2716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2715-L2716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2715-L2716) · [Before (L2715-L2716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2715-L2716)

```diff
-         const TI = (null !== (RI = null !== (sI = null !== (WI = II.getAttribute("aria-label")) && void 0 !== WI ? WI : II.getAttribute("title")) && void 0 !== sI ? sI : II.textContent) && void 0 !== RI ? RI : "").replace(/\s+/g, " ").trim();
-         return TI ? `${II.tagName}:${TI.slice(0,100)}` : null
+         const Gs = (null !== (ds = null !== (xs = null !== (fs = ss.getAttribute("aria-label")) && void 0 !== fs ? fs : ss.getAttribute("title")) && void 0 !== xs ? xs : ss.textContent) && void 0 !== ds ? ds : "").replace(/\s+/g, " ").trim();
+         return Gs ? `${ss.tagName}:${Gs.slice(0,100)}` : null
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2737` → after: `L2737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2737) · [Before (L2737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2737)

```diff
-           TI = (0, UI.E)(RI),
+           Gs = (0, ks.D)(ds),
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2761` → after: `L2761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2761) · [Before (L2761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2761)

```diff
-         return null !== (sI = null !== (WI = eI[QI.ordinal]) && void 0 !== WI ? WI : eI[0]) && void 0 !== sI ? sI : null
+         return null !== (xs = null !== (fs = Ys[Bs.ordinal]) && void 0 !== fs ? fs : Ys[0]) && void 0 !== xs ? xs : null
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2767` → after: `L2767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2767) · [Before (L2767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2767)

```diff
-     var QW = sI(1557);
+     var Bx = xs(1501);
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2782` → after: `L2782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2782) · [Before (L2782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2782)

```diff
-             const sI = (null !== (WI = II[TI]) && void 0 !== WI ? WI : 0) - (null !== (QI = RI[TI]) && void 0 !== QI ? QI : 0);
+             const xs = (null !== (fs = ss[Gs]) && void 0 !== fs ? fs : 0) - (null !== (Bs = ds[Gs]) && void 0 !== Bs ? Bs : 0);
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2795` → after: `L2795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2795) · [Before (L2795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2795)

```diff
-         return null !== (sI = eW(II.root, RI.root)) && void 0 !== sI ? sI : II.order > RI.order
+         return null !== (xs = Yx(ss.root, ds.root)) && void 0 !== xs ? xs : ss.order > ds.order
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2804-L2805` → after: `L2804-L2805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2804-L2805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2804-L2805) · [Before (L2804-L2805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2804-L2805)

```diff
-           sI = "number" === typeof RI ? RI : null;
-         if (null !== sI && sI === lW && AW === (0, QW.d)()) return OW;
+           xs = "number" === typeof ds ? ds : null;
+         if (null !== xs && xs === qx && Nx === (0, Bx.c)()) return Ex;
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2808-L2809` → after: `L2808-L2809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2808-L2809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2808-L2809) · [Before (L2808-L2809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2808-L2809)

```diff
-           TI = [...document.querySelectorAll("[data-pad-covers]")].filter(yI.t);
-         for (const eI of (0, QW.e)()) {
+           Gs = [...document.querySelectorAll("[data-pad-covers]")].filter(sj.p);
+         for (const Ys of (0, Bx.f)()) {
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2811` → after: `L2811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2811) · [Before (L2811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2811)

```diff
-             RI = !!II && (0, yI.t)(II) && !MW(II, TI);
+             ds = !!ss && (0, sj.p)(ss) && !rx(ss, Gs);
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2820` → after: `L2820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2820) · [Before (L2820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2820)

```diff
-         OW = WI, lW = sI, AW = (0, QW.d)();
+         Ex = fs, qx = xs, Nx = (0, Bx.c)();
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2830` → after: `L2830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2830) · [Before (L2830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2830)

```diff
-         return null !== (II = null === (RI = cW()) || void 0 === RI ? void 0 : RI.root) && void 0 !== II ? II : null
+         return null !== (ss = null === (ds = Kx()) || void 0 === ds ? void 0 : ds.root) && void 0 !== ss ? ss : null
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2838` → after: `L2838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2838) · [Before (L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2838)

```diff
-       EW = (0, cI.g)().menuNavigation,
+       Ox = (0, Ks.l)().menuNavigation,
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2842-L2843` → after: `L2842-L2843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2842-L2843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2842-L2843) · [Before (L2842-L2843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2842-L2843)

```diff
-     OI.m.subscribe(cI.f, (() => {
-       const II = (0, cI.g)().menuNavigation;
+     Es.k.subscribe(Ks.i, (() => {
+       const ss = (0, Ks.l)().menuNavigation;
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2848` → after: `L2848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2848) · [Before (L2848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2848)

```diff
-         return null !== (II = XW) && void 0 !== II ? II : (0, cI.g)().menuNavigation
+         return null !== (ss = Fx) && void 0 !== ss ? ss : (0, Ks.l)().menuNavigation
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2875` → after: `L2875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2875) · [Before (L2875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2875)

```diff
-           has: (0, yI.n)(II)
+           has: (0, sj.k)(ss)
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2901-L2902` → after: `L2901-L2902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2901-L2902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2901-L2902) · [Before (L2901-L2902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2901-L2902)

```diff
-     var ZW = sI(6038),
-       LW = sI(6678);
+     var Tx = xs(5952),
+       yx = xs(6824);
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2904` → after: `L2904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2904) · [Before (L2904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2904)

```diff
-       FW = `${CW}, [data-pad-back]`,
+       Cx = `${Zx}, [data-pad-back]`,
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2935-L2936` → after: `L2935-L2936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2935-L2936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2935-L2936) · [Before (L2935-L2936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2935-L2936)

```diff
-         const sI = II.querySelector(`${BW}[data-pad-selected='true']`);
-         return sI && RI.includes(sI) ? sI : null
+         const xs = ss.querySelector(`${ox}[data-pad-selected='true']`);
+         return xs && ds.includes(xs) ? xs : null
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2952` → after: `L2952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2952) · [Before (L2952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2952)

```diff
-         if (gI && gI !== eI) return eI || (this.contentReturn = new WeakRef(II)), null !== (MI = tW(gI, sI)) && void 0 !== MI ? MI : RI;
+         if (Xs && Xs !== Ys) return Ys || (this.contentReturn = new WeakRef(ss)), null !== (rs = mx(Xs, xs)) && void 0 !== rs ? rs : ds;
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2956` → after: `L2956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2956) · [Before (L2956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2956)

```diff
-         return lI && OI.contains(lI) && sI.includes(lI) ? lI : null !== (TI = this.pickRegionStart(OI, rI(RI, "y", WI), sI)) && void 0 !== TI ? TI : RI
+         return qs && Es.contains(qs) && xs.includes(qs) ? qs : null !== (Gs = this.pickRegionStart(Es, cs(ds, "y", fs), xs)) && void 0 !== Gs ? Gs : ds
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2964` → after: `L2964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2964) · [Before (L2964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2964)

```diff
-         return sI.some((II => TI.contains(II) && !II.closest(FW))) || !RI.closest(FW) ? TI : null
+         return xs.some((ss => Gs.contains(ss) && !ss.closest(Cx))) || !ds.closest(Cx) ? Gs : null
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2993` → after: `L2993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L2993) · [Before (L2993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2993)

```diff
-         for (const TI of (0, yI.k)(II)) {
+         for (const Gs of (0, sj.i)(ss)) {
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3013-L3014` → after: `L3013-L3014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3013-L3014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3013-L3014) · [Before (L3013-L3014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3013-L3014)

```diff
-           if (sI) return RI === II || RI.querySelectorAll(yI.d).length <= 1 ? sI : null;
-           if (RI !== II && RI.querySelectorAll(yI.d).length > 1) return null
+           if (xs) return ds === ss || ds.querySelectorAll(sj.b).length <= 1 ? xs : null;
+           if (ds !== ss && ds.querySelectorAll(sj.b).length > 1) return null
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3019` → after: `L3019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3019) · [Before (L3019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3019)

```diff
-         (0, UI.r)(II, RI, sI);
+         (0, ks.q)(ss, ds, xs);
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3022` → after: `L3022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3022) · [Before (L3022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3022)

```diff
-         WI !== QI && (0, UI.r)(WI, QI, QI ? (0, UI.C)(QI) : sI, {
+         fs !== Bs && (0, ks.q)(fs, Bs, Bs ? (0, ks.z)(Bs) : xs, {
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3037` → after: `L3037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3037) · [Before (L3037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3037)

```diff
-         this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new WW, this.tabStripNav = new YW, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepe … [truncated]
+         this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new Jx, this.tabStripNav = new Qx, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepe … [truncated]
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3043` → after: `L3043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3043) · [Before (L3043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3043)

```diff
-         const II = AI.e.register({
+         const ss = Ns.d.register({
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3045` → after: `L3045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3045) · [Before (L3045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3045)

```diff
-             isActive: () => (0, zI.k)() && "focus" === dW(),
+             isActive: () => (0, ws.m)() && "focus" === Hx(),
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3052` → after: `L3052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3052) · [Before (L3052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3052)

```diff
-             wakePressActs: II => (0, AI.h)(II) || II === (0, lI.h)("menuConfirm") && (0, UI.M)((0, zI.b)())
+             wakePressActs: ss => (0, Ns.f)(ss) || ss === (0, qs.h)("menuConfirm") && (0, ks.J)((0, ws.e)())
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3054-L3055` → after: `L3054-L3055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3054-L3055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3054-L3055) · [Before (L3054-L3055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3054-L3055)

```diff
-           RI = (0, QW.i)((II => {
-             const RI = (0, QW.o)(II);
+           ds = (0, Bx.j)((ss => {
+             const ds = (0, Bx.p)(ss);
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3059-L3060` → after: `L3059-L3060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3059-L3060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3059-L3060) · [Before (L3059-L3060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3059-L3060)

```diff
-         const WI = eI.g.onFrame((II => {
-             (0, zI.k)() || II.timestampMs - sI < 100 || (sI = II.timestampMs, cW())
+         const fs = Ys.f.onFrame((ss => {
+             (0, ws.m)() || ss.timestampMs - xs < 100 || (xs = ss.timestampMs, Kx())
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3063` → after: `L3063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3063) · [Before (L3063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3063)

```diff
-             II.isTrusted && II.target instanceof Element && eI.g.getActivePad() && this.noteChosenStop(II.target)
+             ss.isTrusted && ss.target instanceof Element && Ys.f.getActivePad() && this.noteChosenStop(ss.target)
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3073` → after: `L3073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3073) · [Before (L3073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3073)

```diff
-         const QI = null !== (RI = null === (sI = II.closest(".Dropdown-root")) || void 0 === sI ? void 0 : sI.querySelector(".Dropdown-control")) && void 0 !== RI ? RI : II,
+         const Bs = null !== (ds = null === (xs = ss.closest(".Dropdown-root")) || void 0 === xs ? void 0 : xs.querySelector(".Dropdown-control")) && void 0 !== ds ? ds : ss,
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3076` → after: `L3076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3076) · [Before (L3076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3076)

```diff
-         const eI = (0, QW.o)(WI.layer);
+         const Ys = (0, Bx.p)(fs.layer);
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3080` → after: `L3080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3080) · [Before (L3080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3080)

```diff
-         }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = TI, this.lastFocusedCentre = (0, UI.C)(TI), this.rememberFocus(TI), this.notify())
+         }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = Gs, this.lastFocusedCentre = (0, ks.z)(Gs), this.rememberFocus(Gs), this.notify())
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3101` → after: `L3101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3101) · [Before (L3101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3101)

```diff
-           this.stickRepeat.reset(), null !== (II = this.focused) && void 0 !== II && II.isConnected && PW(this.focused, null, (0, UI.C)(this.focused)), this.notify()
+           this.stickRepeat.reset(), null !== (ss = this.focused) && void 0 !== ss && ss.isConnected && Dx(this.focused, null, (0, ks.z)(this.focused)), this.notify()
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3121-L3123` → after: `L3121-L3123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3121-L3123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3121-L3123) · [Before (L3121-L3123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3121-L3123)

```diff
-           const RI = (0, UI.C)(II);
-           this.lastFocusedCentre = RI, this.movedInLayer && this.rememberFocus(II), PW(QI, II, RI), "false" === II.getAttribute("aria-pressed") && II.closest("[data-pad-select-on-focus]") && (0, UI.d)(II)
-         } else QI && PW(QI, null, (0, UI.C)(QI));
+           const ds = (0, ks.z)(ss);
+           this.lastFocusedCentre = ds, this.movedInLayer && this.rememberFocus(ss), Dx(Bs, ss, ds), "false" === ss.getAttribute("aria-pressed") && ss.closest("[data-pad-select-on-focus]") && (0, ks.c)(ss)
+         } else Bs && Dx(Bs, null, (0, ks.z)(Bs));
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3138` → after: `L3138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3138) · [Before (L3138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3138)

```diff
-         const TI = (0, QW.o)(RI.layer);
+         const Gs = (0, Bx.p)(ds.layer);
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3157` → after: `L3157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3157) · [Before (L3157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3157)

```diff
-         return (0, yI.g)(II).filter((II => !(0, yI.z)(II)))
+         return (0, sj.e)(ss).filter((ss => !(0, sj.w)(ss)))
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3163` → after: `L3163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3163) · [Before (L3163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3163)

```diff
-         const WI = null !== (RI = this.findOpenDropdown(sI)) && void 0 !== RI ? RI : sI,
+         const fs = null !== (ds = this.findOpenDropdown(xs)) && void 0 !== ds ? ds : xs,
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3165` → after: `L3165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3165) · [Before (L3165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3165)

```diff
-           TI = (0, QW.o)(WI.layer);
+           Gs = (0, Bx.p)(fs.layer);
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3168` → after: `L3168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3168) · [Before (L3168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3168)

```diff
-           if (null !== this.layerKey && WI.root === this.layerRoot && RI && (0, yI.w)(RI, WI.root)) this.continueLayer(TI, RI), this.wasActive || this.resume(WI.root, QI);
+           if (null !== this.layerKey && fs.root === this.layerRoot && ds && (0, sj.s)(ds, fs.root)) this.continueLayer(Gs, ds), this.wasActive || this.resume(fs.root, Bs);
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3173` → after: `L3173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3173) · [Before (L3173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3173)

```diff
-             "popup" !== WI.layer.kind || WI !== sI || gI ? "menu" === WI.layer.kind && eI && "inGame" === MI.b.get("gameState") && !(0, es.h)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = QI + ZW.c) : (this.pressGuardExtends = RI, this.pressGuardUntilMs = QI + (R … [truncated]
+             "popup" !== fs.layer.kind || fs !== xs || Xs ? "menu" === fs.layer.kind && Ys && "inGame" === rs.c.get("gameState") && !(0, Yd.g)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = Bs + Tx.b) : (this.pressGuardExtends = ds, this.pressGuardUntilMs = Bs + (d … [truncated]
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3176` → after: `L3176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3176) · [Before (L3176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3176)

```diff
-         if (this.layerKind = WI.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), II.wokeDevice && this.focusPointedStop(WI.root), this.validateFocus(WI, QI), QI < this.pressGuardUntilMs && this.pressGuardExtends && (II.wasPressed((0, lI.h)("menuConfirm")) || II … [truncated]
+         if (this.layerKind = fs.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), ss.wokeDevice && this.focusPointedStop(fs.root), this.validateFocus(fs, Bs), Bs < this.pressGuardUntilMs && this.pressGuardExtends && (ss.wasPressed((0, qs.h)("menuConfirm")) || ss … [truncated]
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3180-L3181` → after: `L3180-L3181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3180-L3181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3180-L3181) · [Before (L3180-L3181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3180-L3181)

```diff
-             return RI !== xW && (xW = RI, bW.lock()), bW.update(II, (0, cI.g)().moveDeadzone)
-           })(II.leftStick)) return gI = this.getHandoff(), kW = qW(gI), wW = JW(), void AI.e.handOffHeldInput();
+             return ds !== gx && (gx = ds, ux.lock()), ux.update(ss, (0, Ks.l)().moveDeadzone)
+           })(ss.leftStick)) return Xs = this.getHandoff(), px = Vx(Xs), ix = Lx(), void Ns.d.handOffHeldInput();
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3187` → after: `L3187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3187) · [Before (L3187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3187)

```diff
-         if (!RI || !(0, yI.t)(RI)) return null;
+         if (!ds || !(0, sj.p)(ds)) return null;
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3204` → after: `L3204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3204) · [Before (L3204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3204)

```diff
-         const RI = (0, zI.b)(),
+         const ds = (0, ws.e)(),
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3223` → after: `L3223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3223) · [Before (L3223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3223)

```diff
-         this.restoredFromMemory = null !== sI, this.setFocus(null !== sI && void 0 !== sI ? sI : this.pickInitial(II, {
+         this.restoredFromMemory = null !== xs, this.setFocus(null !== xs && void 0 !== xs ? xs : this.pickInitial(ss, {
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3235` → after: `L3235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3235) · [Before (L3235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3235)

```diff
-         WI && IQ(WI, II) ? this.takeOver(II, WI, RI) : null !== (sI = this.focused) && void 0 !== sI && sI.isConnected && PW(null, this.focused, (0, UI.C)(this.focused))
+         fs && df(fs, ss) ? this.takeOver(ss, fs, ds) : null !== (xs = this.focused) && void 0 !== xs && xs.isConnected && Dx(null, this.focused, (0, ks.z)(this.focused))
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3239` → after: `L3239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3239) · [Before (L3239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3239)

```diff
-         return null !== (RI = this.layerKey ? this.findRemembered(II, this.layerKey) : null) && void 0 !== RI ? RI : this.pickInitial(II, {
+         return null !== (ds = this.layerKey ? this.findRemembered(ss, this.layerKey) : null) && void 0 !== ds ? ds : this.pickInitial(ss, {
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3251` → after: `L3251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3251) · [Before (L3251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3251)

```diff
-           point: WI ? (0, UI.C)(WI) : null !== (sI = this.lastFocusedCentre) && void 0 !== sI ? sI : this.getLayerStartPoint(QI),
+           point: fs ? (0, ks.z)(fs) : null !== (xs = this.lastFocusedCentre) && void 0 !== xs ? xs : this.getLayerStartPoint(Bs),
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3264` → after: `L3264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3264) · [Before (L3264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3264)

```diff
-         return (0, UI.C)(null !== RI && void 0 !== RI ? RI : II)
+         return (0, ks.z)(null !== ds && void 0 !== ds ? ds : ss)
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3271` → after: `L3271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3271) · [Before (L3271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3271)

```diff
-         } = RI, eI = WI instanceof HTMLElement && (0, yI.w)(WI, II) ? WI : null;
+         } = ds, Ys = fs instanceof HTMLElement && (0, sj.s)(fs, ss) ? fs : null;
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3277` → after: `L3277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3277) · [Before (L3277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3277)

```diff
-           }) : this.focusNearest(II, TI), void(this.focused && this.focused === RI && this.focused.isConnected && PW(null, this.focused, (0, UI.C)(this.focused)))
+           }) : this.focusNearest(ss, Gs), void(this.focused && this.focused === ds && this.focused.isConnected && Dx(null, this.focused, (0, ks.z)(this.focused)))
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3286` → after: `L3286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3286) · [Before (L3286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3286)

```diff
-           lI = OI >= 0 ? OI : vs(TI, MI);
+           qs = Es >= 0 ? Es : bd(Gs, rs);
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3303` → after: `L3303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3303) · [Before (L3303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3303)

```diff
-         const WI = [...II.querySelectorAll(UW)].filter((WI => (null === sI || void 0 === sI || !sI.has(WI)) && (RI ? (0, yI.B)(WI, II) : (0, yI.w)(WI, II)))),
+         const fs = [...ss.querySelectorAll(kx)].filter((fs => (null === xs || void 0 === xs || !xs.has(fs)) && (ds ? (0, sj.A)(fs, ss) : (0, sj.s)(fs, ss)))),
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3308-L3309` → after: `L3308-L3309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3308-L3309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3308-L3309) · [Before (L3308-L3309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3308-L3309)

```diff
-         const sI = [...II.querySelectorAll(aW)].filter(yI.t);
-         for (const WI of [...(0, yI.k)(II), ...sI]) {
+         const xs = [...ss.querySelectorAll(tx)].filter(sj.p);
+         for (const fs of [...(0, sj.i)(ss), ...xs]) {
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3327` → after: `L3327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3327) · [Before (L3327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3327)

```diff
-         const TI = II => RI ? (0, yI.g)(II) : this.getEnabledCandidates(II);
+         const Gs = ss => ds ? (0, sj.e)(ss) : this.getEnabledCandidates(ss);
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3329` → after: `L3329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3329) · [Before (L3329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3329)

```diff
-         for (const cI of (0, yI.k)(II))
+         for (const Ks of (0, sj.i)(ss))
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3332` → after: `L3332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3332) · [Before (L3332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3332)

```diff
-           if (sI && performance.now() - WI < 1e4 && (0, yI.q)(II)) return null;
+           if (xs && performance.now() - fs < 1e4 && (0, sj.o)(ss)) return null;
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3338` → after: `L3338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3338) · [Before (L3338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3338)

```diff
-           lI = OI.length > 0 ? OI : eI,
+           qs = Es.length > 0 ? Es : Ys,
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3346` → after: `L3346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3346) · [Before (L3346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3346)

```diff
-           if (QI && (0, yI.w)(QI, II.root)) return this.pendingFocus = null, void this.setFocus(QI, {
+           if (Bs && (0, sj.s)(Bs, ss.root)) return this.pendingFocus = null, void this.setFocus(Bs, {
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3352-L3353` → after: `L3352-L3353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3352-L3353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3352-L3353) · [Before (L3352-L3353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3352-L3353)

```diff
-           TI = !!QI && (0, yI.w)(QI, II.root);
-         if (!(!TI && QI && QI === this.lastActivated && RI - this.lastActivatedAtMs < 5e3 && II.root.contains(QI) && (0, yI.t)(QI) && (0, yI.z)(QI))) {
+           Gs = !!Bs && (0, sj.s)(Bs, ss.root);
+         if (!(!Gs && Bs && Bs === this.lastActivated && ds - this.lastActivatedAtMs < 5e3 && ss.root.contains(Bs) && (0, sj.p)(Bs) && (0, sj.w)(Bs))) {
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3358` → after: `L3358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3358) · [Before (L3358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3358)

```diff
-                 WI = null !== sI && void 0 !== sI ? sI : this.restoredFromMemory ? null : this.pickDefault(II.root);
+                 fs = null !== xs && void 0 !== xs ? xs : this.restoredFromMemory ? null : this.pickDefault(ss.root);
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3375` → after: `L3375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3375) · [Before (L3375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3375)

```diff
-           }) : Gs(this, RI.root) || ((0, UI.h)(RI.root) ? this.returnToOpener(RI.root) : this.backToStrip(RI.root) || zW()), !0
+           }) : Pd(this, ds.root) || ((0, ks.g)(ds.root) ? this.returnToOpener(ds.root) : this.backToStrip(ds.root) || wx()), !0
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3379` → after: `L3379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3379) · [Before (L3379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3379)

```diff
-         II.wasPressed(sI) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (WI = null === (QI = this.focused) || void 0 === QI ? void 0 : QI.getAttribute("data-pad-repeat")) && void 0 !== WI ? WI : null, this.confirmRepeated = II.wokeDevice, this.confirm … [truncated]
+         ss.wasPressed(xs) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (fs = null === (Bs = this.focused) || void 0 === Bs ? void 0 : Bs.getAttribute("data-pad-repeat")) && void 0 !== fs ? fs : null, this.confirmRepeated = ss.wokeDevice, this.confirm … [truncated]
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3382` → after: `L3382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3382) · [Before (L3382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3382)

```diff
-           if (this.confirmPressedOn = null, II && !this.confirmRepeated && II === this.focused && II.isConnected && !(0, yI.z)(II)) {
+           if (this.confirmPressedOn = null, ss && !this.confirmRepeated && ss === this.focused && ss.isConnected && !(0, sj.w)(ss)) {
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3392` → after: `L3392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3392) · [Before (L3392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3392)

```diff
-         sI && null !== this.confirmRepeatKey && II.isHeld(RI) && (sI === this.focused && sI.isConnected && !(0, yI.z)(sI) && sI.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? sI.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now())  … [truncated]
+         xs && null !== this.confirmRepeatKey && ss.isHeld(ds) && (xs === this.focused && xs.isConnected && !(0, sj.w)(xs) && xs.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? xs.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now())  … [truncated]
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3396` → after: `L3396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3396) · [Before (L3396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3396)

```diff
-         if (!(0, cI.g)().menuBackToCategories) return !1;
+         if (!(0, Ks.l)().menuBackToCategories) return !1;
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3406` → after: `L3406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3406) · [Before (L3406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3406)

```diff
-           return null !== (sI = this.getEnabledCandidates(II).find((II => (0, UI.E)(II) === RI))) && void 0 !== sI ? sI : null
+           return null !== (xs = this.getEnabledCandidates(ss).find((ss => (0, ks.D)(ss) === ds))) && void 0 !== xs ? xs : null
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3411-L3412` → after: `L3411-L3412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3411-L3412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3411-L3412) · [Before (L3411-L3412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3411-L3412)

```diff
-         if ((0, LW.d)(II) || (0, UI.I)(II)) return;
-         this.lastActivatedKey = null !== (RI = (0, UI.E)(II)) && void 0 !== RI ? RI : this.lastActivatedKey, this.lastActivated = II, this.lastActivatedAtMs = performance.now(), this.rememberFocus(II);
+         if ((0, yx.c)(ss) || (0, ks.F)(ss)) return;
+         this.lastActivatedKey = null !== (ds = (0, ks.D)(ss)) && void 0 !== ds ? ds : this.lastActivatedKey, this.lastActivated = ss, this.lastActivatedAtMs = performance.now(), this.rememberFocus(ss);
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3416` → after: `L3416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3416) · [Before (L3416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3416)

```diff
-             WI = new Set(sI.querySelectorAll(`[data-pad-initial-area], ${aW}`)),
+             fs = new Set(xs.querySelectorAll(`[data-pad-initial-area], ${tx}`)),
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3420` → after: `L3420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3420) · [Before (L3420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3420)

```diff
-             return (0, yI.w)(II, sI) ? null : null !== (QI = this.pickDefault(sI, {
+             return (0, sj.s)(ss, xs) ? null : null !== (Bs = this.pickDefault(xs, {
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3422-L3424` → after: `L3422-L3424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3422-L3424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3422-L3424) · [Before (L3422-L3424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3422-L3424)

```diff
-             })) && void 0 !== QI ? QI : this.pickNewAreaStart(sI, WI)
-           }), 5e3, (() => II.isConnected && (0, yI.z)(II) && performance.now() - QI < 6e4))
-         }(0, UI.d)(II), (0, UI.i)(II)
+             })) && void 0 !== Bs ? Bs : this.pickNewAreaStart(xs, fs)
+           }), 5e3, (() => ss.isConnected && (0, sj.w)(ss) && performance.now() - Bs < 6e4))
+         }(0, ks.c)(ss), (0, ks.j)(ss)
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3428` → after: `L3428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3428) · [Before (L3428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3428)

```diff
-         for (const gI of JI.G) {
+         for (const Xs of Ls.A) {
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3431` → after: `L3431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3431) · [Before (L3431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3431)

```diff
-         const TI = WI ? (0, JI.o)(II.leftStick, (0, cI.g)().moveDeadzone) : {
+         const Gs = fs ? (0, Ls.i)(ss.leftStick, (0, Ks.l)().moveDeadzone) : {
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3435` → after: `L3435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3435) · [Before (L3435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3435)

```diff
-           eI = this.stickRepeat.update((0, JI.kb)(TI), sI);
+           Ys = this.stickRepeat.update((0, Ls.cb)(Gs), xs);
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3456` → after: `L3456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3456) · [Before (L3456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3456)

```diff
-           MI = gI ? (0, LW.d)(eI) : null;
+           rs = Xs ? (0, yx.c)(Ys) : null;
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3550` → after: `L3550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3550) · [Before (L3550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3550)

```diff
-         (0, UI.d)(II), this.focusWhenFound((() => "true" !== II.dataset.padSelected ? null : RI.isConnected ? this.tabStripNav.pickContentStart(RI, this.getEnabledCandidates(sI), sI) : QI ? this.tabStripNav.pickReplacedContentStart(II, QI, this.getEnabledCandidates(sI), sI) : nul … [truncated]
+         (0, ks.c)(ss), this.focusWhenFound((() => "true" !== ss.dataset.padSelected ? null : ds.isConnected ? this.tabStripNav.pickContentStart(ds, this.getEnabledCandidates(xs), xs) : Bs ? this.tabStripNav.pickReplacedContentStart(ss, Bs, this.getEnabledCandidates(xs), xs) : nul … [truncated]
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3568` → after: `L3568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3568) · [Before (L3568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3568)

```diff
-         const sI = (0, JI.o)(II.rightStick, .2);
+         const xs = (0, Ls.i)(ss.rightStick, .2);
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3578` → after: `L3578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3578) · [Before (L3578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3578)

```diff
-           const eI = null !== (QI = rI(this.focused, TI, RI.root)) && void 0 !== QI ? QI : jI(RI.root, TI);
+           const Ys = null !== (Bs = cs(this.focused, Gs, ds.root)) && void 0 !== Bs ? Bs : vs(ds.root, Gs);
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3586-L3587` → after: `L3586-L3587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3586-L3587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3586-L3587) · [Before (L3586-L3587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3586-L3587)

```diff
-     var sQ = sI(10224);
-     var WQ = sI(10726);
+     var ff = xs(10254);
+     var Jf = xs(10793);
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3658-L3661` → after: `L3658-L3661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3658-L3661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3658-L3661) · [Before (L3658-L3661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3658-L3661)

```diff
-           return "function" === typeof(null === RI || void 0 === RI ? void 0 : RI.playEffect) ? RI : null
-         })(eI.g.getActiveGamepad()),
-         isVibrationOn: () => (0, cI.g)().vibration,
-         isPadInUse: zI.k
+           return "function" === typeof(null === ds || void 0 === ds ? void 0 : ds.playEffect) ? ds : null
+         })(Ys.f.getActiveGamepad()),
+         isVibrationOn: () => (0, Ks.l)().vibration,
+         isPadInUse: ws.m
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3666-L3670` → after: `L3666-L3670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3666-L3670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3666-L3670) · [Before (L3666-L3670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3666-L3670)

```diff
-     var MQ = sI(10231),
-       OQ = sI(4653),
-       lQ = sI(138),
-       AQ = sI(43),
-       cQ = sI(795);
+     var rf = xs(10256),
+       Ef = xs(4644),
+       qf = xs(788),
+       Nf = xs(31),
+       Kf = xs(1034);
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3680` → after: `L3680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3680) · [Before (L3680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3680)

```diff
-         return null === sI || this.deps.readReportedVisitId() === sI ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(sI), this.deps.cA(RI, this.deps.getInputType()), "reported") : "notReady"
+         return null === xs || this.deps.readReportedVisitId() === xs ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(xs), this.deps.iE(ds, this.deps.getInputType()), "reported") : "notReady"
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3684-L3688` → after: `L3684-L3688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3684-L3688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3684-L3688) · [Before (L3684-L3688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3684-L3688)

```diff
-     var qQ = sI(1703),
-       XQ = sI(2200),
-       wQ = sI(777),
-       EQ = sI(1825),
-       kQ = sI(1525);
+     var Vf = xs(1636),
+       Ff = xs(2102),
+       Of = xs(1015),
+       pf = xs(1765),
+       uf = xs(1477);
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3690` → after: `L3690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3690) · [Before (L3690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3690)

```diff
-         translationKey: `controller:${II}`
+         translationKey: `controller:${ss}`
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3752-L3753` → after: `L3752-L3753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3752-L3753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3752-L3753) · [Before (L3752-L3753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3752-L3753)

```diff
-         const WI = null !== (sI = SQ[II][RI]) && void 0 !== sI ? sI : xQ[RI];
-         return "string" === typeof WI ? WI : (0, QI.B)(kQ.e.get().getCurrentLanguageCode(), WI.translationKey)
+         const fs = null !== (xs = Rf[ss][ds]) && void 0 !== xs ? xs : ef[ds];
+         return "string" === typeof fs ? fs : (0, Bs.B)(uf.h.get().getCurrentLanguageCode(), fs.translationKey)
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3761-L3763` → after: `L3761-L3763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3761-L3763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3761-L3763) · [Before (L3761-L3763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3761-L3763)

```diff
-         const QI = (0, zI.B)(),
-           TI = null !== sI && void 0 !== sI ? sI : QI,
-           eI = (0, MQ.i)(TI, RI);
+         const Bs = (0, ws.C)(),
+           Gs = null !== xs && void 0 !== xs ? xs : Bs,
+           Ys = (0, rf.f)(Gs, ds);
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3765` → after: `L3765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3765) · [Before (L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3765)

```diff
-           className: VI()("ControllerGlyph", WI),
+           className: as()("ControllerGlyph", fs),
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3769-L3770` → after: `L3769-L3770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3769-L3770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3769-L3770) · [Before (L3769-L3770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3769-L3770)

```diff
-             "--pad-glyph-mask": `url(${eI})`,
-             "--pad-glyph-aspect": (0, MQ.e)(TI, RI)
+             "--pad-glyph-mask": `url(${Ys})`,
+             "--pad-glyph-aspect": (0, rf.d)(Gs, ds)
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3774` → after: `L3774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3774) · [Before (L3774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3774)

```diff
-     var vQ = sI(2405);
+     var Wf = xs(2307);
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3781` → after: `L3781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3781) · [Before (L3781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3781)

```diff
-       } = (0, QI.H)();
+       } = (0, Bs.I)();
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3790` → after: `L3790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3790) · [Before (L3790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3790)

```diff
-           return (0, DI.jsx)(vQ.c, {
+           return (0, ls.jsx)(Wf.e, {
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3793` → after: `L3793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3793) · [Before (L3793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3793)

```diff
-             }, ` ${RI.description}`] : [{
+             }, ` ${ds.description}`] : [{
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3798` → after: `L3798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3798) · [Before (L3798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3798)

```diff
-           return (0, DI.jsx)(vQ.c, {
+           return (0, ls.jsx)(Wf.e, {
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3803` → after: `L3803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3803) · [Before (L3803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3803)

```diff
-     var rQ = sI(10735);
+     var vf = xs(10795);
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3811` → after: `L3811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3811) · [Before (L3811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3811)

```diff
-           "--pad-drop-stack-hold": `${RI.holdMs}ms`
+           "--pad-drop-stack-hold": `${ds.holdMs}ms`
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3818-L3821` → after: `L3818-L3821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3818-L3821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3818-L3821) · [Before (L3818-L3821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3818-L3821)

```diff
-     var jQ = sI(10770),
-       nQ = sI(10774),
-       ZQ = sI(10780),
-       LQ = sI(10761);
+     var Tf = xs(10807),
+       yf = xs(10815),
+       Zf = xs(10823),
+       Cf = xs(10805);
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3825` → after: `L3825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3825) · [Before (L3825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3825)

```diff
-         } = (0, MI.n)(["gameState"]), RI = (0, zI.A)(), [WI, QI] = (0, iI.useState)(!1), [TI, eI] = (0, iI.useState)(!1);
+         } = (0, rs.o)(["gameState"]), ds = (0, ws.z)(), [fs, Bs] = (0, As.useState)(!1), [Gs, Ys] = (0, As.useState)(!1);
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3832` → after: `L3832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3832) · [Before (L3832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3832)

```diff
-           return (wQ.H ? Promise.all([sI.e(92), sI.e(116), sI.e(334), sI.e(335), sI.e(285), sI.e(226), sI.e(115)]).then((() => sI(44175))).then((II => II.startWasmPadGameplay)) : Promise.all([sI.e(92), sI.e(292), sI.e(291), sI.e(123), sI.e(96), sI.e(93), sI.e(97), sI.e(94), sI.e( … [truncated]
+           return (Of.D ? Promise.all([xs.e(92), xs.e(116), xs.e(334), xs.e(335), xs.e(285), xs.e(226), xs.e(115)]).then((() => xs(44303))).then((ss => ss.startWasmPadGameplay)) : Promise.all([xs.e(92), xs.e(292), xs.e(291), xs.e(123), xs.e(96), xs.e(93), xs.e(97), xs.e(94), xs.e( … [truncated]
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3858` → after: `L3858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3858) · [Before (L3858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3858)

```diff
-         } = (0, QI.H)(), RI = (0, zI.A)(), {
+         } = (0, Bs.I)(), ds = (0, ws.z)(), {
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3861` → after: `L3861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3861) · [Before (L3861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3861)

```diff
-         } = (0, MI.n)(["gameState", "isUiHidden"]), {
+         } = (0, rs.o)(["gameState", "isUiHidden"]), {
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3863-L3864` → after: `L3863-L3864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3863-L3864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3863-L3864) · [Before (L3863-L3864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3863-L3864)

```diff
-         } = (0, cI.r)(), eI = (0, rQ.i)(), gI = (0, rQ.k)(), [OI, AI] = (0, iI.useState)(ZQ.b);
-         return (0, EQ.g)(LQ.t, AI), !RI || TI || WI || "inGame" !== sI || !eI && !OI ? null : (0, DI.jsxs)("div", {
+         } = (0, Ks.q)(), Ys = (0, vf.i)(), Xs = (0, vf.j)(), [Es, Ns] = (0, As.useState)(Zf.e);
+         return (0, pf.e)(Cf.q, Ns), !ds || Gs || fs || "inGame" !== xs || !Ys && !Es ? null : (0, ls.jsxs)("div", {
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3889` → after: `L3889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3889) · [Before (L3889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3889)

```diff
-         } = (0, QI.H)(), RI = (0, zI.A)(), {
+         } = (0, Bs.I)(), ds = (0, ws.z)(), {
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3892-L3893` → after: `L3892-L3893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3892-L3893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3892-L3893) · [Before (L3892-L3893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3892-L3893)

```diff
-         } = (0, MI.n)(["gameState", "isUiHidden"]), [TI, eI] = (0, iI.useState)(jQ.d);
-         return (0, EQ.g)(LQ.q, eI), RI && !WI && "inGame" === sI && TI ? (0, DI.jsxs)("div", {
+         } = (0, rs.o)(["gameState", "isUiHidden"]), [Gs, Ys] = (0, As.useState)(Tf.d);
+         return (0, pf.e)(Cf.n, Ys), ds && !fs && "inGame" === xs && Gs ? (0, ls.jsxs)("div", {
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3905` → after: `L3905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3905) · [Before (L3905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3905)

```diff
-         } = (0, QI.H)(), RI = (0, zI.A)(), {
+         } = (0, Bs.I)(), ds = (0, ws.z)(), {
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3908` → after: `L3908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3908) · [Before (L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3908)

```diff
-         } = (0, MI.n)(["gameState", "isUiHidden"]), {
+         } = (0, rs.o)(["gameState", "isUiHidden"]), {
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3910-L3911` → after: `L3910-L3911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3910-L3911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3910-L3911) · [Before (L3910-L3911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3910-L3911)

```diff
-         } = (0, cI.r)(), [eI, gI] = (0, iI.useState)(nQ.d);
-         return (0, EQ.g)(LQ.m, gI), RI && !WI && "inGame" === sI && eI ? (0, DI.jsxs)("div", {
+         } = (0, Ks.q)(), [Ys, Xs] = (0, As.useState)(yf.d);
+         return (0, pf.e)(Cf.l, Xs), ds && !fs && "inGame" === xs && Ys ? (0, ls.jsxs)("div", {
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3920-L3924` → after: `L3920-L3921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3920-L3921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3920-L3921) · [Before (L3920-L3924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3920-L3924)

```diff
-     var VQ = sI(10789),
-       DQ = sI(2473),
-       BQ = sI(3850),
-       tQ = sI(10213);
-     const fQ = II => II && !(0, VQ.d)(DQ.c.get("shopInfo")),
+     var of = xs(10831), mf = xs(2396), If = xs(3847), Qf = xs(10237);
+     const kf = ss => ss && !(0, of.b)(mf.c.get("shopInfo")),
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3926-L3928` → after: `L3923-L3925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3923-L3925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3923-L3925) · [Before (L3926-L3928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3926-L3928)

```diff
-         const II = "inGame" === (0, MI.n)(["gameState"]).gameState;
-         return (0, BQ.e)("shopInfo", (() => {
-           (0, tQ.g)(fQ(II))
+         const ss = "inGame" === (0, rs.o)(["gameState"]).gameState;
+         return (0, If.d)("shopInfo", (() => {
+           (0, Qf.j)(kf(ss))
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3930` → after: `L3927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3927) · [Before (L3930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3930)

```diff
-           (0, tQ.g)(fQ(II))
+           (0, Qf.j)(kf(ss))
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3936` → after: `L3933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3933) · [Before (L3936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3936)

```diff
-         } = (0, QI.H)(), {
+         } = (0, Bs.I)(), {
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3938-L3940` → after: `L3935-L3937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3935-L3937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3935-L3937) · [Before (L3938-L3940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3938-L3940)

```diff
-         } = (0, cI.r)();
-         (0, zI.B)();
-         const sI = (0, VR.j)();
+         } = (0, Ks.q)();
+         (0, ws.C)();
+         const xs = (0, aj.h)();
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3942` → after: `L3939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3939) · [Before (L3942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3942)

```diff
-           const II = AI.e.register({
+           const ss = Ns.d.register({
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3953-L3954` → after: `L3950-L3951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3950-L3951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3950-L3951) · [Before (L3953-L3954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3953-L3954)

```diff
-           const sI = (0, PI.h)((() => {
-               "inventory" !== AI.e.getActiveConsumerName() && Qs.forgetSurface()
+           const xs = (0, Ds.m)((() => {
+               "inventory" !== Ns.d.getActiveConsumerName() && Bd.forgetSurface()
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3958` → after: `L3955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3955) · [Before (L3958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3958)

```diff
-               (0, zI.k)() && (0, NI.g)(RI) && RI.closest(xR) && (0, PI.e)() && (0, PI.n)(RI)
+               (0, ws.m)() && (0, Ms.i)(ds) && ds.closest(gj) && (0, Ds.i)() && (0, Ds.o)(ds)
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3986` → after: `L3983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L3983) · [Before (L3986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3986)

```diff
-                   children: II(`controller:${QI}`)
+                   children: ss(`controller:${Bs}`)
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4071` → after: `L4068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4068) · [Before (L4071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4071)

```diff
-         const sI = ((II, RI) => [...hQ[II], RI ? oQ : aQ])(II, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
+         const xs = ((ss, ds) => [...xJ[ss], ds ? sJ : Df])(ss, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4114` → after: `L4111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4111) · [Before (L4114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4114)

```diff
-         return 1 === WI.length ? WI : II
+         return 1 === fs.length ? fs : ss
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4116-L4117` → after: `L4113-L4114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4113-L4114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4113-L4114) · [Before (L4116-L4117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4116-L4117)

```diff
-     var AT = sI(10652),
-       cT = sI(10799);
+     var wJ = xs(10712),
+       LJ = xs(10842);
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4133` → after: `L4130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4130) · [Before (L4133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4133)

```diff
-       JT = ["HO", "nameTag"],
+       FJ = ["WB", "nameTag"],
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4136` → after: `L4133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4133) · [Before (L4136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4136)

```diff
-         return sT(II.page, "chat" === II.kind ? cT.d.length : 0, RI)
+         return BJ(ss.page, "chat" === ss.kind ? LJ.i.length : 0, ds)
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4149` → after: `L4146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4146) · [Before (L4149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4149)

```diff
-         (0, ds.k)(II) ? (0, ds.c)().close(): (RQ.noteChosenStop(II), II.blur())
+         (0, Hd.i)(ss) ? (0, Hd.e)().close(): (xf.noteChosenStop(ss), ss.blur())
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4181` → after: `L4178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4178) · [Before (L4181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4181)

```diff
-             (0, NI.k)(RI.target, -1);
+             (0, Ms.j)(ds.target, -1);
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4184` → after: `L4181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4181) · [Before (L4184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4184)

```diff
-             (0, NI.k)(RI.target, 1);
+             (0, Ms.j)(ds.target, 1);
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4214` → after: `L4211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4211) · [Before (L4214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4214)

```diff
-             (0, ds.k)(RI.target) && (0, ds.c)().selectNextChannel()
+             (0, Hd.i)(ds.target) && (0, Hd.e)().selectNextChannel()
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4222` → after: `L4219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4219) · [Before (L4222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4222)

```diff
-         this.host.hide(), (0, ds.k)(sI) ? (0, ds.c)().submit() : (RQ.noteChosenStop(sI), null === (II = (RI = (0, ds.g)(sI)).submit) || void 0 === II || II.call(RI), document.activeElement === sI && sI.blur())
+         this.host.hide(), (0, Hd.i)(xs) ? (0, Hd.e)().submit() : (xf.noteChosenStop(xs), null === (ss = (ds = (0, Hd.g)(xs)).submit) || void 0 === ss || ss.call(ds), document.activeElement === xs && xs.blur())
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4247` → after: `L4244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4244) · [Before (L4247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4247)

```diff
-         } else cT.e.claim(performance.now()) && (this.host.hide(), (0, ds.c)().sendLine(this.phraseTexts[II]))
+         } else LJ.j.claim(performance.now()) && (this.host.hide(), (0, Hd.e)().sendLine(this.phraseTexts[ss]))
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4250` → after: `L4247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4247) · [Before (L4250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4250)

```diff
-     var kT = sI(10673);
+     var gJ = xs(10733);
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4261` → after: `L4258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4258) · [Before (L4261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4261)

```diff
-         this.host = II, this.editor = RI, this.lastDirection = null, this.navRepeat = new JI.e((0, qI.b)(bT)), this.commandRepeats = new Map(GQ.filter((II => {
+         this.host = ss, this.editor = ds, this.lastDirection = null, this.navRepeat = new Ls.c((0, Vs.d)(eJ)), this.commandRepeats = new Map(Mf.filter((ss => {
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4270` → after: `L4267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4267) · [Before (L4270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4270)

```diff
-           return [RI, (0, qI.b)(xT)]
+           return [ds, (0, Vs.d)(RJ)]
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4298` → after: `L4295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4295) · [Before (L4298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4298)

```diff
-         if (II.wasPressed(WI)) return AI.e.consumeButton(WI), void this.host.open(RI);
+         if (ss.wasPressed(fs)) return Ns.d.consumeButton(fs), void this.host.open(ds);
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4301` → after: `L4298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4298) · [Before (L4301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4301)

```diff
-         if (this.lastDirection = QI, !TI || (0, ds.k)(RI)) return;
+         if (this.lastDirection = Bs, !Gs || (0, Hd.i)(ds)) return;
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4303` → after: `L4300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4300) · [Before (L4303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4303)

```diff
-         wT(RI), eI && AI.e.handOffHeldInput()
+         pJ(ds), Ys && Ns.d.handOffHeldInput()
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4307` → after: `L4304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4304) · [Before (L4307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4307)

```diff
-         if ("Up" === II && 0 === RI.focus.row && "chat" === RI.kind) return (0, ds.c)().stepHistory(), void this.host.setState({
+         if ("Up" === ss && 0 === ds.focus.row && "chat" === ds.kind) return (0, Hd.e)().stepHistory(), void this.host.setState({
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4339` → after: `L4336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4336) · [Before (L4339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4339)

```diff
-         for (const RI of JI.G)
+         for (const ds of Ls.A)
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4341` → after: `L4338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4338) · [Before (L4341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4341)

```diff
-         return (0, JI.kb)((0, JI.o)(II.leftStick, (0, cI.g)().moveDeadzone))
+         return (0, Ls.cb)((0, Ls.i)(ss.leftStick, (0, Ks.l)().moveDeadzone))
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4357` → after: `L4354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4354) · [Before (L4357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4357)

```diff
-         RI && OI.m.QA(kT.d, II.visible)
+         ds && Es.k.EE(gJ.c, ss.visible)
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4365` → after: `L4362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4362) · [Before (L4365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4365)

```diff
-         const II = AI.e.register({
+         const ss = Ns.d.register({
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4367` → after: `L4364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4364) · [Before (L4367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4367)

```diff
-             isActive: () => this.state.visible || (0, NI.g)(document.activeElement),
+             isActive: () => this.state.visible || (0, Ms.i)(document.activeElement),
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4378` → after: `L4375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4375) · [Before (L4378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4378)

```diff
-             (0, NI.g)(RI) && (RI === this.pendingChatInput || (0, zI.k)() ? this.open(RI) : this.state.visible && RI !== this.state.target && (this.ownedField = null, this.hide()))
+             (0, Ms.i)(ds) && (ds === this.pendingChatInput || (0, ws.m)() ? this.open(ds) : this.state.visible && ds !== this.state.target && (this.ownedField = null, this.hide()))
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4386` → after: `L4383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4383) · [Before (L4386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4386)

```diff
-             II.isTrusted && this.state.visible && (II => !II.repeat && !pT.has(II.key) && !(0, AT.d)(II.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(II.key))(II) && this.hide()
+             ss.isTrusted && this.state.visible && (ss => !ss.repeat && !WJ.has(ss.key) && !(0, wJ.c)(ss.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(ss.key))(ss) && this.hide()
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4395` → after: `L4392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4392) · [Before (L4395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4395)

```diff
-         const TI = OI.m.subscribe(LQ.e, (() => {
+         const Gs = Es.k.subscribe(Cf.e, (() => {
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4398` → after: `L4395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4395) · [Before (L4398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4398)

```diff
-           eI = OI.m.subscribe(kT.f, (II => {
+           Ys = Es.k.subscribe(gJ.g, (ss => {
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4402` → after: `L4399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4399) · [Before (L4402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4402)

```diff
-           II(), document.removeEventListener("focusin", RI, !0), document.removeEventListener("focusout", sI, !0), window.removeEventListener("keydown", WI, !0), window.removeEventListener("resize", QI), OI.m.unsubscribe(TI), OI.m.unsubscribe(eI), this.clearPendingChat(), this.hi … [truncated]
+           ss(), document.removeEventListener("focusin", ds, !0), document.removeEventListener("focusout", xs, !0), window.removeEventListener("keydown", fs, !0), window.removeEventListener("resize", Bs), Es.k.unsubscribe(Gs), Es.k.unsubscribe(Ys), this.clearPendingChat(), this.hi … [truncated]
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4406` → after: `L4403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4403) · [Before (L4406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4406)

```diff
-         const II = (0, ds.c)();
+         const ss = (0, Hd.e)();
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4412` → after: `L4409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4409) · [Before (L4412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4412)

```diff
-         (0, NI.g)(II) ? (document.activeElement !== II && II.focus(), document.activeElement === II && this.open(II)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", II)
+         (0, Ms.i)(ss) ? (document.activeElement !== ss && ss.focus(), document.activeElement === ss && this.open(ss)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", ss)
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4417` → after: `L4414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4414) · [Before (L4417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4417)

```diff
-         this.restoreInputMode(), (0, NI.n)(II), this.savedInputMode = II.getAttribute("inputmode"), II.setAttribute("inputmode", "none");
+         this.restoreInputMode(), (0, Ms.m)(ss), this.savedInputMode = ss.getAttribute("inputmode"), ss.setAttribute("inputmode", "none");
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4422-L4423` → after: `L4419-L4420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4419-L4420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4419-L4420) · [Before (L4422-L4423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4422-L4423)

```diff
-           kind: (0, ds.k)(II) ? "chat" : null !== (RI = (0, ds.g)(II).kind) && void 0 !== RI ? RI : null,
-           accentsFirst: (WI = kQ.e.get().getCurrentLanguageCode(), IT.has(WI)),
+           kind: (0, Hd.i)(ss) ? "chat" : null !== (ds = (0, Hd.g)(ss).kind) && void 0 !== ds ? ds : null,
+           accentsFirst: (fs = uf.h.get().getCurrentLanguageCode(), fJ.has(fs)),
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4450` → after: `L4447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4447) · [Before (L4450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4450)

```diff
-         this.state.visible ? this.padInput.onVisibleFrame(II) : (0, NI.g)(RI) && this.padInput.onHiddenFrame(II, RI)
+         this.state.visible ? this.padInput.onVisibleFrame(ss) : (0, Ms.i)(ds) && this.padInput.onHiddenFrame(ss, ds)
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4466-L4467` → after: `L4463-L4464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4463-L4464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4463-L4464) · [Before (L4466-L4467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4466-L4467)

```diff
-     var KT = sI(10808),
-       rT = sI(4308);
+     var HJ = xs(10849),
+       vJ = xs(4280);
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4485` → after: `L4482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4482) · [Before (L4485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4485)

```diff
-         HO: "controller:keyboardTargetBookTitle"
+         WB: "controller:keyboardTargetBookTitle"
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4517` → after: `L4514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4514) · [Before (L4517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4517)

```diff
-         } = (0, QI.H)(), sI = (() => {
+         } = (0, Bs.I)(), xs = (() => {
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4522-L4523` → after: `L4519-L4520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4519-L4520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4519-L4520) · [Before (L4522-L4523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4522-L4523)

```diff
-         })(), WI = (0, zI.A)(), TI = (0, iI.useRef)(null);
-         (0, cI.r)(), (0, zI.B)(), (0, iI.useEffect)((() => {
+         })(), fs = (0, ws.z)(), Gs = (0, As.useRef)(null);
+         (0, Ks.q)(), (0, ws.C)(), (0, As.useEffect)((() => {
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4530` → after: `L4527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4527) · [Before (L4530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4530)

```diff
-         const eI = (0, KT.p)(),
+         const Ys = (0, HJ.r)(),
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4533-L4534` → after: `L4530-L4531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4530-L4531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4530-L4531) · [Before (L4533-L4534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4533-L4534)

```diff
-         const MI = null !== (II = null === gI || void 0 === gI ? void 0 : gI.value) && void 0 !== II ? II : "",
-           OI = (0, cT.b)(MI, MI.startsWith("/") ? (0, rT.i)() : [], cT.d.length),
+         const rs = null !== (ss = null === Xs || void 0 === Xs ? void 0 : Xs.value) && void 0 !== ss ? ss : "",
+           Es = (0, LJ.e)(rs, rs.startsWith("/") ? (0, vJ.f)() : [], LJ.i.length),
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4536` → after: `L4533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4533) · [Before (L4536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4536)

```diff
-           JI = AI ? cT.d.map(((II, RI) => {
+           Ls = Ns ? LJ.i.map(((ss, ds) => {
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4538` → after: `L4535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4535) · [Before (L4538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4538)

```diff
-             return null !== (sI = OI[RI]) && void 0 !== sI ? sI : ""
+             return null !== (xs = Es[ds]) && void 0 !== xs ? xs : ""
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4582` → after: `L4579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4579) · [Before (L4582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4582)

```diff
-           className: VI()(ds.p, "top" === sI.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
+           className: as()(Hd.m, "top" === xs.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4587` → after: `L4584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4584) · [Before (L4587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4587)

```diff
-             "--pad-keyboard-height": `${sI.maxHeightPx}px`
+             "--pad-keyboard-height": `${xs.maxHeightPx}px`
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4597` → after: `L4594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4594) · [Before (L4597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4597)

```diff
-               className: VI()("PadKeyboardRow", {
+               className: as()("PadKeyboardRow", {
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4609` → after: `L4606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4606) · [Before (L4609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4609)

```diff
-                     className: VI()("PadKeyboardKey", {
+                     className: as()("PadKeyboardKey", {
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4662` → after: `L4659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/controller.js#L4659) · [Before (L4662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4662)

```diff
-         } = (0, NI.p)(RI), OI = "password" === RI.type ? "\u2022".repeat(eI.length) : eI;
+         } = (0, Ms.q)(ds), Es = "password" === ds.type ? "\u2022".repeat(Ys.length) : Ys;
```
