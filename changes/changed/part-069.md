# Changed — Bundle Modifications Report (Part 069 / 079)

- **Updated at**: `2026-12-03T00:40 JST`
- **Part**: `69 / 79` (**380** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 068](part-068.md) · [Part 070 →](part-070.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmPlay.js` (31brog.767ccb17 → rnibpp.06cc369f · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmPlay.js` (1071 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f)

#### 152. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1691` → after: `L1693-L1698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1693-L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L1693-L1698) · [Before (L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L1691)

```diff
-       return null === (Lr = rr) || "object" !== typeof Lr ? Lr : [Lr.Wb, Lr.Pb, Lr.ob];
+       return null === (oU = UU) || "object" !== typeof oU ? oU : [VU(oU.un), VU(oU.Xn)];
+       var oU
+     }
+ 
+     function zU(UU) {
+       return null === (oU = UU) || "object" !== typeof oU ? oU : [oU.Tn, oU.hn, oU.Pn];
```

#### 153. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1695` → after: `L1702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L1702) · [Before (L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L1695)

```diff
-   6307: (rr, Lr, tr) => {
+   6534: (UU, oU, yU) => {
```

#### 154. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1697-L1698` → after: `L1704-L1705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1704-L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L1704-L1705) · [Before (L1697-L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L1697-L1698)

```diff
-       e: () => Cr,
-       i: () => br
+       c: () => VU,
+       g: () => kU
```

#### 155. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1700-L1701` → after: `L1707-L1708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1707-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L1707-L1708) · [Before (L1700-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L1700-L1701)

```diff
-     var pr = tr(2531),
-       sr = tr(6316);
+     var qU = yU(2720),
+       RU = yU(6537);
```

#### 156. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1706` → after: `L1713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L1713) · [Before (L1706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L1706)

```diff
-         pack: rr.metaData.id === pr.e ? null : rr
+         pack: UU.metaData.id === qU.c ? null : UU
```

#### 157. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1711` → after: `L1718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L1718) · [Before (L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L1711)

```diff
-       return !(null === Kr || !(0, sr.c)(Kr.pack, rr)) && (Kr = null, !0)
+       return !(null === DU || !(0, RU.e)(DU.pack, UU)) && (DU = null, !0)
```

#### 158. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1714` → after: `L1721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L1721) · [Before (L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L1714)

```diff
-   35792: (rr, Lr, tr) => {
+   38666: (UU, oU, yU) => {
```

#### 159. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1716` → after: `L1723-L1734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1723-L1734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L1723-L1734) · [Before (L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L1716)

```diff
-       e: () => sr,
+       b: () => qU
+     });
+     const qU = {
+       Nametag: 1,
+       MultilineText: 2,
+       Board: 3,
+       Leaderboard: 4
+     }
+   },
+   36277: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => RU,
```

#### 160. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1722` → after: `L1740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L1740) · [Before (L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L1722)

```diff
-   43469: (rr, Lr, tr) => {
+   44063: (UU, oU, yU) => {
```

#### 161. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1733-L1745` → after: `L1751-L1752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1751-L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L1751-L1752) · [Before (L1733-L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L1733-L1745)

```diff
-     var pr = tr(192),
-       sr = tr(1387),
-       Kr = tr(160),
-       Cr = tr(41420),
-       br = tr(2237),
-       kr = tr(33),
-       Sr = tr(5922),
-       Rr = tr(1504),
-       Nr = tr(1972),
-       yr = tr(1516),
-       qr = tr(36086),
-       Br = tr(1437),
-       ar = tr(10402),
+     var qU = yU(224),
+       RU = yU(1502),
```

#### 162. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1747-L1749` → after: `L1754-L1767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1754-L1767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L1754-L1767) · [Before (L1747-L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L1747-L1749)

```diff
-       Zr = tr(4289),
-       vr = tr(2103),
-       wr = tr(4329);
+       VU = yU(42063),
+       kU = yU(2335),
+       MU = yU(28),
+       ZU = yU(6134),
+       nU = yU(1653),
+       TU = yU(2081),
+       hU = yU(1667),
+       PU = yU(36592),
+       pU = yU(1569),
+       mU = yU(10773),
+       CU = yU(213),
+       wU = yU(4589),
+       KU = yU(2215),
+       FU = yU(4623);
```

#### 163. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1766` → after: `L1784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L1784) · [Before (L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L1766)

```diff
-       return null !== (Lr = er.c.find((rr => rr === tr))) && void 0 !== Lr ? Lr : "other"
+       return null !== (oU = CU.b.find((UU => UU === yU))) && void 0 !== oU ? oU : "other"
```

#### 164. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1778` → after: `L1796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L1796) · [Before (L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L1778)

```diff
-       null !== jr && null !== fr && (0, Br.G)("wasm_loaded", jr, `${fr}:${(0,Zr.m)()}`)
+       null !== lU && null !== OU && (0, pU.G)("wasm_loaded", lU, `${OU}:${(0,wU.p)()}`)
```

#### 165. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1782` → after: `L1800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L1800) · [Before (L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L1782)

```diff
-         vr.d.markAdmissionAwaited()
+         KU.c.markAdmissionAwaited()
```

#### 166. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1785` → after: `L1803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L1803) · [Before (L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L1785)

```diff
-         vr.d.markJoinAdEnded()
+         KU.c.markJoinAdEnded()
```

#### 167. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1788` → after: `L1806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L1806) · [Before (L1788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L1788)

```diff
-         vr.d.markAdmitted()
+         KU.c.markAdmitted()
```

#### 168. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1791-L1802` → after: `L1809-L1820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1809-L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L1809-L1820) · [Before (L1791-L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L1791-L1802)

```diff
-     var Tr = tr(41630),
-       Jr = tr(41543),
-       Wr = tr(38690),
-       Pr = tr(1716),
-       or = tr(41405),
-       Or = tr(10360),
-       Ar = tr(7747),
-       dr = tr(43476),
-       Ir = tr(6067),
-       Xr = tr(38416),
-       Mr = tr(43418),
-       hr = tr(43366);
+     var NU = yU(42234),
+       zU = yU(42178),
+       vU = yU(39394),
+       tU = yU(1860),
+       gU = yU(42042),
+       LU = yU(10710),
+       IU = yU(7961),
+       BU = yU(44071),
+       jU = yU(6282),
+       SU = yU(38958),
+       dU = yU(44028),
+       uU = yU(43968);
```

#### 169. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1938` → after: `L1956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L1956) · [Before (L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L1938)

```diff
-       return null === (rr = null === (Lr = (0, Xr.g)()) || void 0 === Lr ? void 0 : Lr.localPlayerAlive()) || void 0 === rr || rr
+       return null === (UU = null === (oU = (0, SU.j)()) || void 0 === oU ? void 0 : oU.localPlayerAlive()) || void 0 === UU || UU
```

#### 170. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1943` → after: `L1961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L1961) · [Before (L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L1943)

```diff
-       return null !== (rr = null === (Lr = (0, Xr.g)()) || void 0 === Lr ? void 0 : Lr.localDeaths()) && void 0 !== rr ? rr : null
+       return null !== (UU = null === (oU = (0, SU.j)()) || void 0 === oU ? void 0 : oU.localDeaths()) && void 0 !== UU ? UU : null
```

#### 171. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1950` → after: `L1968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L1968) · [Before (L1950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L1950)

```diff
-           return (0, Ir.y)((() => {
+           return (0, jU.w)((() => {
```

#### 172. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1973` → after: `L1991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L1991) · [Before (L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L1973)

```diff
-             null === (rr = (0, Xr.g)()) || void 0 === rr || rr.respawn()
+             null === (UU = (0, SU.j)()) || void 0 === UU || UU.respawn()
```

#### 173. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1977-L1978` → after: `L1995-L1996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR1995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L1995-L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L1995-L1996) · [Before (L1977-L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L1977-L1978)

```diff
-             null === (Lr = (0, Xr.g)()) || void 0 === Lr || Lr.send(hr.d.PlayEmote, (0, hr.K)({
-               zR: rr
+             null === (oU = (0, SU.j)()) || void 0 === oU || oU.send(uU.e.PlayEmote, (0, uU.E)({
+               vV: UU
```

#### 174. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1986` → after: `L2004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2004) · [Before (L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L1986)

```diff
-             null === (Lr = (0, Xr.g)()) || void 0 === Lr || Lr.thirdPersonFor(tr)
+             null === (oU = (0, SU.j)()) || void 0 === oU || oU.thirdPersonFor(yU)
```

#### 175. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1990` → after: `L2008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2008) · [Before (L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L1990)

```diff
-             null === (Lr = (0, Xr.g)()) || void 0 === Lr || Lr.bindCustomButtonKeys(rr)
+             null === (oU = (0, SU.j)()) || void 0 === oU || oU.bindCustomButtonKeys(UU)
```

#### 176. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L1998` → after: `L2016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2016) · [Before (L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L1998)

```diff
-             null === (Lr = (0, Xr.g)()) || void 0 === Lr || Lr.pressCustomButton(tr, pr)
+             null === (oU = (0, SU.j)()) || void 0 === oU || oU.pressCustomButton(yU, qU)
```

#### 177. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2002-L2003` → after: `L2020-L2021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2020-L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2020-L2021) · [Before (L2002-L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2002-L2003)

```diff
-             const Lr = (0, hr.W)({
-                 jC: rr
+             const oU = (0, uU.O)({
+                 iZ: UU
```

#### 178. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2006-L2007` → after: `L2024-L2025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2024-L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2024-L2025) · [Before (L2006-L2007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2006-L2007)

```diff
-                 const rr = (0, Xr.g)();
-                 return !(null !== rr && void 0 !== rr && rr.isSessionLive) || rr.send(hr.d.StopSleeping, Lr)
+                 const UU = (0, SU.j)();
+                 return !(null !== UU && void 0 !== UU && UU.isSessionLive) || UU.send(uU.e.StopSleeping, oU)
```

#### 179. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2010` → after: `L2028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2028) · [Before (L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2010)

```diff
-               const rr = (0, Ir.y)((() => {
+               const UU = (0, jU.w)((() => {
```

#### 180. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2017` → after: `L2035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2035) · [Before (L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2017)

```diff
-             null === (Lr = (0, Xr.g)()) || void 0 === Lr || Lr.setCameraZoom(rr)
+             null === (oU = (0, SU.j)()) || void 0 === oU || oU.setCameraZoom(UU)
```

#### 181. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2025` → after: `L2043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2043) · [Before (L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2025)

```diff
-             return null !== (rr = null === (Lr = (0, Xr.g)()) || void 0 === Lr ? void 0 : Lr.cameraZoom()) && void 0 !== rr ? rr : 0
+             return null !== (UU = null === (oU = (0, SU.j)()) || void 0 === oU ? void 0 : oU.cameraZoom()) && void 0 !== UU ? UU : 0
```

#### 182. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2029-L2037` → after: `L2047-L2055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2047-L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2047-L2055) · [Before (L2029-L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2029-L2037)

```diff
-     var rL = tr(38439),
-       LL = tr(38425),
-       tL = tr(38429),
-       pL = tr(43484),
-       sL = tr(1392),
-       KL = tr(120),
-       CL = tr(5653),
-       bL = tr(2656),
-       kL = tr(1282);
+     var Uo = yU(38979),
+       oo = yU(38960),
+       yo = yU(38967),
+       qo = yU(44073),
+       Ro = yU(1514),
+       Do = yU(116),
+       Vo = yU(5887),
+       ko = yU(2849),
+       Mo = yU(1415);
```

#### 183. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2039-L2040` → after: `L2057-L2058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2057-L2058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2057-L2058) · [Before (L2039-L2040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2039-L2040)

```diff
-       eR: () => (0, sL.e)(),
-       inbuiltOverwritten: () => CL.g,
+       cZ: () => (0, Ro.c)(),
+       inbuiltOverwritten: () => Vo.e,
```

#### 184. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2043` → after: `L2061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2061) · [Before (L2043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2043)

```diff
-       emitReplaced: () => (0, kr.e)(),
+       emitReplaced: () => (0, MU.c)(),
```

#### 185. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2045` → after: `L2063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2063) · [Before (L2045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2045)

```diff
-       confirmMeshHitStack: () => (0, bL.f)()
+       confirmMeshHitStack: () => (0, ko.c)()
```

#### 186. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2047-L2055` → after: `L2065-L2073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2065-L2073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2065-L2073) · [Before (L2047-L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2047-L2055)

```diff
-     var RL = tr(38446),
-       NL = tr(43490);
-     var yL = tr(26),
-       qL = tr(2246),
-       BL = tr(2309),
-       aL = tr(2356),
-       eL = tr(1317),
-       ZL = tr(1389),
-       vL = tr(38250);
+     var no = yU(38986),
+       To = yU(44085);
+     var ho = yU(21),
+       Po = yU(2343),
+       po = yU(2399),
+       mo = yU(2440),
+       Co = yU(1440),
+       wo = yU(1510),
+       Ko = yU(38774);
```

#### 187. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2058` → after: `L2076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2076) · [Before (L2058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2058)

```diff
-       return ZL.d.get().getCurrentLanguageCode()
+       return wo.e.get().getCurrentLanguageCode()
```

#### 188. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2064` → after: `L2082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2082) · [Before (L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2064)

```diff
-           translate: (rr, Lr) => (0, eL.t)(wL(), rr, Lr),
+           translate: (UU, oU) => (0, Co.y)(Fo(), UU, oU),
```

#### 189. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2066-L2067` → after: `L2084-L2085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2084-L2085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2084-L2085) · [Before (L2066-L2067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2066-L2067)

```diff
-             const Lr = (0, BL.t)(rr, yL.d.get("isTouchScreen"));
-             return null !== Lr ? (0, eL.v)(wL(), Lr.translationKey, Lr.params) : (0, BL.m)((0, BL.q)(rr))
+             const oU = (0, po.o)(UU, ho.e.get("isTouchScreen"));
+             return null !== oU ? (0, Co.B)(Fo(), oU.translationKey, oU.params) : (0, po.l)((0, po.m)(UU))
```

#### 190. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2069-L2071` → after: `L2087-L2089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2087-L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2087-L2089) · [Before (L2069-L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2069-L2071)

```diff
-           socialBadge: aL.k,
-           hiddenNames: qL.e.shown,
-           loadsFontRest: (0, vL.b)(wL())
+           socialBadge: mo.h,
+           hiddenNames: Po.c.shown,
+           loadsFontRest: (0, Ko.d)(Fo())
```

#### 191. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2077` → after: `L2095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2095) · [Before (L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2077)

```diff
-         (0, eL.k)(rr).then((() => {
+         (0, Co.n)(UU).then((() => {
```

#### 192. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2081` → after: `L2099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2099) · [Before (L2081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2081)

```diff
-       let sr = (0, aL.m)();
+       let RU = (0, mo.j)();
```

#### 193. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2083` → after: `L2101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2101) · [Before (L2083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2083)

```diff
-       const Kr = [(0, ZL.f)((() => {
+       const DU = [(0, wo.g)((() => {
```

#### 194. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2085-L2086` → after: `L2103-L2104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2103-L2104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2103-L2104) · [Before (L2085-L2086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2085-L2086)

```diff
-       })), (0, kr.o)("customBindingsChanged", Lr), (0, kr.o)("appManagerUpdated|isTouchScreen", Lr), (0, aL.e)((() => {
-         const rr = (0, aL.m)();
+       })), (0, MU.o)("customBindingsChanged", oU), (0, MU.o)("appManagerUpdated|isTouchScreen", oU), (0, mo.d)((() => {
+         const UU = (0, mo.j)();
```

#### 195. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2088` → after: `L2106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2106) · [Before (L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2088)

```diff
-       })), qL.e.subscribe(Lr)];
+       })), Po.c.subscribe(oU)];
```

#### 196. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2094-L2096` → after: `L2112-L2114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2112-L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2112-L2114) · [Before (L2094-L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2094-L2096)

```diff
-     var jL = tr(1322),
-       gL = tr(5573),
-       cL = tr(38487);
+     var so = yU(1445),
+       ro = yU(5822),
+       ao = yU(39029);
```

#### 197. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2133` → after: `L2151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2151) · [Before (L2133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2133)

```diff
-         const [sr, Kr] = rr.split(":"), Cr = null !== (Lr = null === (tr = lL[sr]) || void 0 === tr ? void 0 : tr[Kr]) && void 0 !== Lr ? Lr : rr;
+         const [RU, DU] = UU.split(":"), VU = null !== (oU = null === (yU = Oo[RU]) || void 0 === yU ? void 0 : yU[DU]) && void 0 !== oU ? oU : UU;
```

#### 198. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2136` → after: `L2154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2154) · [Before (L2136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2136)

```diff
-           return null !== (tr = pr[Lr]) && void 0 !== tr ? tr : rr
+           return null !== (yU = qU[oU]) && void 0 !== yU ? yU : UU
```

#### 199. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2142` → after: `L2160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2160) · [Before (L2142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2142)

```diff
-       (0, gL.e)();
+       (0, ro.b)();
```

#### 200. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2152` → after: `L2170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2170) · [Before (L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2152)

```diff
-         rr.href = cL.e, rr.target = "_blank", rr.rel = "noreferrer", rr.style.color = "#8ab4ff", rr.textContent = uL("wasmScreens:reportOnDiscord"), pr.append(rr)
+         UU.href = ao.d, UU.target = "_blank", UU.rel = "noreferrer", UU.style.color = "#8ab4ff", UU.textContent = Go("wasmScreens:reportOnDiscord"), qU.append(UU)
```

#### 201. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2174-L2191` → after: `L2192-L2209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2192-L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2192-L2209) · [Before (L2174-L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2174-L2191)

```diff
-     var EL = tr(10351),
-       YL = tr(677),
-       FL = tr(1190),
-       iL = tr(2270),
-       nL = tr(375),
-       DL = tr(2622),
-       TL = tr(38103),
-       JL = tr(2627),
-       WL = tr(41076),
-       PL = tr(5943),
-       oL = tr(43447),
-       OL = tr(733),
-       AL = tr(693),
-       dL = tr(728),
-       IL = tr(4347),
-       XL = tr(2266),
- ... (2 more removed lines; see GitHub link above)
+     var Qo = yU(10700),
+       Ao = yU(741),
+       Ho = yU(1320),
+       bo = yU(2376),
+       xo = yU(390),
+       No = yU(2814),
+       zo = yU(38636),
+       vo = yU(2817),
+       to = yU(41725),
+       go = yU(6163),
+       Lo = yU(44046),
+       Io = yU(811),
+       Bo = yU(770),
+       jo = yU(806),
+       So = yU(4635),
+       uo = yU(2367),
+ ... (2 more added lines; see GitHub link above)
```

#### 202. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2193-L2209` → after: `L2211-L2227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2211-L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2211-L2227) · [Before (L2193-L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2193-L2209)

```diff
-     var GL = tr(1330),
-       QL = tr(1344),
-       VL = tr(2114),
-       zL = tr(5473),
-       UL = tr(5558),
-       rt = tr(5022),
-       Lt = tr(69),
-       tt = tr(367),
-       pt = tr(754),
-       st = tr(359),
-       Kt = tr(35840),
-       Ct = tr(346),
-       bt = tr(43493),
-       kt = tr(6074),
-       St = tr(5502);
-     var Rt = tr(5513),
- ... (1 more removed lines; see GitHub link above)
+     var co = yU(1449),
+       io = yU(1460),
+       fo = yU(2222),
+       Uy = yU(5728),
+       oy = yU(5802),
+       yy = yU(5323),
+       qy = yU(61),
+       Ry = yU(384),
+       Dy = yU(832),
+       Vy = yU(376),
+       ky = yU(36334),
+       My = yU(364),
+       Zy = yU(44093),
+       ny = yU(6290),
+       Ty = yU(5751);
+     var hy = yU(5759),
+ ... (1 more added lines; see GitHub link above)
```

#### 203. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2222-L2224` → after: `L2240-L2242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2240-L2242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2240-L2242) · [Before (L2222-L2224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2222-L2224)

```diff
-     var qt = tr(1894);
-     var Bt = tr(39917),
-       et = tr(43496);
+     var my = yU(921);
+     var Cy = yU(40595),
+       wy = yU(44095);
```

#### 204. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2230` → after: `L2248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2248) · [Before (L2230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2230)

```diff
-         (0, bt.D)()
+         (0, Zy.v)()
```

#### 205. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2235` → after: `L2253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2253) · [Before (L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2235)

```diff
-           value: String((0, bt.q)())
+           value: String((0, Zy.n)())
```

#### 206. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2254-L2255` → after: `L2272-L2273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2272-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2272-L2273) · [Before (L2254-L2255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2254-L2255)

```diff
-           if (null !== (0, yr.b)().websocketUrl) try {
-             (0, Ir.H)().leaveGame(rr)
+           if (null !== (0, hU.d)().websocketUrl) try {
+             (0, jU.I)().leaveGame(UU)
```

#### 207. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2257` → after: `L2275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2275) · [Before (L2257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2257)

```diff
-             (0, yr.o)({
+             (0, hU.p)({
```

#### 208. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2272` → after: `L2290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2290) · [Before (L2272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2272)

```diff
-         return (0, Ir.v)(rr)
+         return (0, jU.s)(UU)
```

#### 209. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2275` → after: `L2293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2293) · [Before (L2275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2275)

```diff
-         return (0, Ir.t)(rr)
+         return (0, jU.q)(UU)
```

#### 210. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2278` → after: `L2296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2296) · [Before (L2278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2278)

```diff
-         return (0, Ir.y)(rr)
+         return (0, jU.w)(UU)
```

#### 211. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2284-L2286` → after: `L2302-L2304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2302-L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2302-L2304) · [Before (L2284-L2286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2284-L2286)

```diff
-     var xt = tr(38490),
-       jt = tr(1518),
-       gt = tr(43501);
+     var ly = yU(39036),
+       sy = yU(1676),
+       ry = yU(44104);
```

#### 212. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2334-L2346` → after: `L2352-L2364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2352-L2364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2352-L2364) · [Before (L2334-L2346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2334-L2346)

```diff
-       return ft((await tr.e(250).then((() => tr(36146)))).averageColors)
-     }
-     var Et = tr(6077),
-       Yt = tr(6082),
-       Ft = tr(38376),
-       it = tr(4797),
-       nt = tr(38057),
-       Dt = tr(38338),
-       Tt = tr(667),
-       Jt = tr(39235),
-       Wt = tr(663),
-       Pt = tr(388),
-       ot = tr(38277);
+       return Jy((await yU.e(257).then((() => yU(36643)))).averageColors)
+     }
+     var Qy = yU(6296),
+       Ay = yU(6298),
+       Hy = yU(38915),
+       by = yU(5084),
+       xy = yU(38591),
+       Ny = yU(38879),
+       zy = yU(730),
+       vy = yU(39925),
+       ty = yU(727),
+       gy = yU(411),
+       Ly = yU(38833);
```

#### 213. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2350-L2353` → after: `L2368-L2371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2368-L2371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2368-L2371) · [Before (L2350-L2353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2350-L2353)

```diff
-       mobTypes: Tt.m,
-       vehicleTypes: Jt.e,
-       mobAiStates: Tt.k,
-       playerPoses: Wt.t
+       mobTypes: zy.k,
+       vehicleTypes: vy.b,
+       mobAiStates: zy.j,
+       playerPoses: ty.p
```

#### 214. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2355-L2367` → after: `L2373-L2385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2373-L2385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2373-L2385) · [Before (L2355-L2367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2355-L2367)

```diff
-     var It = tr(38273),
-       Xt = tr(38299),
-       Mt = tr(38370),
-       ht = tr(1446),
-       mt = tr(4284),
-       Gt = tr(43505),
-       Qt = tr(43509),
-       Vt = tr(2683),
-       zt = tr(41391),
-       Ut = tr(6096),
-       rp = tr(3609);
-     const Lp = rp.v.KeysDisabled | rp.v.LookFrozen | rp.v.ClicksSuppressed,
-       tp = Vt.k;
+     var Sy = yU(38816),
+       dy = yU(38848),
+       uy = yU(38911),
+       Xy = yU(1573),
+       Ey = yU(4581),
+       Wy = yU(44110),
+       cy = yU(44112),
+       iy = yU(2880),
+       fy = yU(42031),
+       Uq = yU(6316),
+       oq = yU(3725);
+     const yq = oq.x.KeysDisabled | oq.x.LookFrozen | oq.x.ClicksSuppressed,
+       qq = iy.j;
```

#### 215. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2375` → after: `L2393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2393) · [Before (L2375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2375)

```diff
-         }), this.drops = 0, this.session = new zt.e({
+         }), this.drops = 0, this.session = new fy.b({
```

#### 216. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2385` → after: `L2403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2403) · [Before (L2385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2385)

```diff
-             rr.MJ(Lr), (0, Ut.i)(Lp, Lr ? Lp : 0, "reconnectFreeze")
+             UU.dL(oU), (0, Uq.k)(yq, oU ? yq : 0, "reconnectFreeze")
```

#### 217. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2396` → after: `L2414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2414) · [Before (L2396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2396)

```diff
-         return (0, Gt.e)(this, pp)[pp]
+         return (0, Wy.c)(this, Rq)[Rq]
```

#### 218. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2411` → after: `L2429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2429) · [Before (L2411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2411)

```diff
-         0 !== rr && (rr === (0, Gt.e)(this, pp)[pp] ? ((0, Gt.e)(this, pp)[pp] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = rr))
+         0 !== UU && (UU === (0, Wy.c)(this, Rq)[Rq] ? ((0, Wy.c)(this, Rq)[Rq] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = UU))
```

#### 219. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2414` → after: `L2432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2432) · [Before (L2414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2414)

```diff
-         this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, Gt.e)(this, pp)[pp] = 0, this.session.onConnectionLost(rr)
+         this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, Wy.c)(this, Rq)[Rq] = 0, this.session.onConnectionLost(UU)
```

#### 220. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2420` → after: `L2438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2438) · [Before (L2420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2420)

```diff
-         this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, Gt.e)(this, pp)[pp] = 0, this.session.end()
+         this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, Wy.c)(this, Rq)[Rq] = 0, this.session.end()
```

#### 221. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2461` → after: `L2479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2479) · [Before (L2461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2461)

```diff
-         this.abortAttempt(new LL.p), tr || this.shell.releaseSeat(rr)
+         this.abortAttempt(new oo.v), yU || this.shell.releaseSeat(UU)
```

#### 222. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2468` → after: `L2486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2486) · [Before (L2468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2468)

```diff
-           (0, Gt.e)(this, pp)[pp] = rr.conn, this.session.onResuming()
+           (0, Wy.c)(this, Rq)[Rq] = UU.conn, this.session.onResuming()
```

#### 223. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2472-L2480` → after: `L2490-L2498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2490-L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2490-L2498) · [Before (L2472-L2480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2472-L2480)

```diff
-     var Kp = tr(41398),
-       Cp = tr(43515),
-       bp = tr(38312),
-       kp = tr(38308),
-       Sp = tr(2531),
-       Rp = tr(2203),
-       Np = tr(5340),
-       yp = tr(38343),
-       qp = tr(6307);
+     var Vq = yU(42035),
+       kq = yU(44119),
+       Mq = yU(38859),
+       Zq = yU(38850),
+       nq = yU(2720),
+       Tq = yU(2298),
+       hq = yU(5590),
+       Pq = yU(38884),
+       pq = yU(6534);
```

#### 224. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2487` → after: `L2505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2505) · [Before (L2487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2487)

```diff
-       if (null !== tr && "" !== tr) return `game:${tr}`;
+       if (null !== yU && "" !== yU) return `game:${yU}`;
```

#### 225. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2493` → after: `L2511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2511) · [Before (L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2493)

```diff
-       if (pr !== Sp.n.CUSTOM) return `${pr}@${sr}`;
+       if (qU !== nq.r.CUSTOM) return `${qU}@${RU}`;
```

#### 226. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2496-L2525` → after: `L2514-L2543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2514-L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2514-L2543) · [Before (L2496-L2525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2496-L2525)

```diff
-         for (const [rr, Lr] of Object.entries(null !== Cr && void 0 !== Cr ? Cr : {})) Kr.push(`${rr}:${Lr.length}`);
-       return `${pr}:${(0,Rp.u)(Kr.join())}`
-     }
-     var ap = tr(5545),
-       ep = tr(4815),
-       Zp = tr(43523),
-       vp = tr(702),
-       wp = tr(4818),
-       xp = tr(107),
-       jp = tr(4401),
-       gp = tr(4368),
-       cp = tr(4392),
-       lp = tr(4374),
-       fp = tr(5626),
-       Hp = tr(5351),
-       Ep = tr(38412),
- ... (14 more removed lines; see GitHub link above)
+         for (const [UU, oU] of Object.entries(null !== VU && void 0 !== VU ? VU : {})) DU.push(`${UU}:${oU.length}`);
+       return `${qU}:${(0,Tq.x)(DU.join())}`
+     }
+     var Cq = yU(5784),
+       wq = yU(5101),
+       Kq = yU(44124),
+       Fq = yU(779),
+       eq = yU(5108),
+       lq = yU(99),
+       sq = yU(4680),
+       rq = yU(4651),
+       aq = yU(4667),
+       Oq = yU(4656),
+       Jq = yU(5873),
+       Gq = yU(5601),
+       Yq = yU(38954),
+ ... (14 more added lines; see GitHub link above)
```

#### 227. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2547-L2549` → after: `L2565-L2567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2565-L2567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2565-L2567) · [Before (L2547-L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2547-L2549)

```diff
-       } = (0, lp.n)();
-       if (!sr.has("transfer")) return console.info(`[mid frames] parts ${[...sr].join(",")||"none"}: no transfer`), rr;
-       Kr && console.info(`[mid frames] parts ${[...sr].join(",")}`);
+       } = (0, Oq.m)();
+       if (!RU.has("transfer")) return console.info(`[mid frames] parts ${[...RU].join(",")||"none"}: no transfer`), UU;
+       DU && console.info(`[mid frames] parts ${[...RU].join(",")}`);
```

#### 228. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2556` → after: `L2574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2574) · [Before (L2556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2556)

```diff
-       return null !== Cr ? (console.info(`[mid frames] none this session: ${Cr}`), rr) : rr.transferControlToOffscreen()
+       return null !== VU ? (console.info(`[mid frames] none this session: ${VU}`), UU) : UU.transferControlToOffscreen()
```

#### 229. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2592` → after: `L2610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2610) · [Before (L2592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2592)

```diff
-         this.arm = rr, this.offscreen = Lr, this.host = tr, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new zp, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = … [truncated]
+         this.arm = UU, this.offscreen = oU, this.host = yU, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new iq, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = … [truncated]
```

#### 230. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2599` → after: `L2617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2617) · [Before (L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2599)

```diff
-         } = (0, lp.n)();
+         } = (0, Oq.m)();
```

#### 231. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2623` → after: `L2641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2641) · [Before (L2623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2623)

```diff
-         return (this.partsOverridden ? "mid_frames" === this.arm : this.drawsMids) && this.parts.has("hold") && rr && !(0, Ip.h)(Mp, Lr)
+         return (this.partsOverridden ? "mid_frames" === this.arm : this.drawsMids) && this.parts.has("hold") && UU && !(0, jq.f)(dq, oU)
```

#### 232. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2632` → after: `L2650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2650) · [Before (L2632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2632)

```diff
-         if (this.hold.set(this.holds(sr, pr)), pr - this.since >= 6e4 && this.jN(pr), !this.drawsMids) return;
+         if (this.hold.set(this.holds(RU, qU)), qU - this.since >= 6e4 && this.CT(qU), !this.drawsMids) return;
```

#### 233. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2640` → after: `L2658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2658) · [Before (L2640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2640)

```diff
-         null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.hold.set(!1), Gp = !1, this.jN(performance.now())
+         null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.hold.set(!1), Eq = !1, this.CT(performance.now())
```

#### 234. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2643` → after: `L2661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2661) · [Before (L2643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2643)

```diff
-         return rr ? document.hidden ? "hidden" : (0, Ip.h)(Mp, sr) ? "projected" : Lr >= Xp && Lr <= 20 ? "paced" === tr ? "gpu_paced" : Math.max(pr, this.midCostMs) > Lr / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
+         return UU ? document.hidden ? "hidden" : (0, jq.f)(dq, RU) ? "projected" : oU >= Sq && oU <= 20 ? "paced" === yU ? "gpu_paced" : Math.max(qU, this.midCostMs) > oU / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
```

#### 235. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2647` → after: `L2665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2665) · [Before (L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2647)

```diff
-         if ((0, Ip.h)(Mp, performance.now())) return void this.skip("projected");
+         if ((0, jq.f)(dq, performance.now())) return void this.skip("projected");
```

#### 236. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2652` → after: `L2670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2670) · [Before (L2652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2652)

```diff
-           case Et.$b.Drawn:
+           case Qy.Ub.Drawn:
```

#### 237. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2655` → after: `L2673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2673) · [Before (L2655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2655)

```diff
-           case Et.$b.Paced:
+           case Qy.Ub.Paced:
```

#### 238. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2658` → after: `L2676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2676) · [Before (L2658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2658)

```diff
-           case Et.$b.NotDrawn:
+           case Qy.Ub.NotDrawn:
```

#### 239. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2661` → after: `L2679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2679) · [Before (L2661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2661)

```diff
-           case Et.$b.Refused:
+           case Qy.Ub.Refused:
```

#### 240. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2668` → after: `L2686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2686) · [Before (L2668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2668)

```diff
-         return 0 === Lr.length ? Number.NaN : null !== (rr = Lr[Lr.length >> 1]) && void 0 !== rr ? rr : Number.NaN
+         return 0 === oU.length ? Number.NaN : null !== (UU = oU[oU.length >> 1]) && void 0 !== UU ? UU : Number.NaN
```

#### 241. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2672` → after: `L2690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2690) · [Before (L2672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2672)

```diff
-         this.skips.set(rr, (null !== (Lr = this.skips.get(rr)) && void 0 !== Lr ? Lr : 0) + 1), null !== this.lagSamples && this.count(`skip_${rr}`)
+         this.skips.set(UU, (null !== (oU = this.skips.get(UU)) && void 0 !== oU ? oU : 0) + 1), null !== this.lagSamples && this.count(`skip_${UU}`)
```

#### 242. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2678` → after: `L2696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2696) · [Before (L2678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2678)

```diff
-         for (let tr = 0; tr < 32; tr++) Lr & 1 << tr && this.count(`refused_bit_${tr}`)
+         for (let yU = 0; yU < 32; yU++) oU & 1 << yU && this.count(`refused_bit_${yU}`)
```

#### 243. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2682` → after: `L2700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2700) · [Before (L2682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2682)

```diff
-         null !== this.lagSamples && null !== mp && (mp[rr] = (null !== (Lr = mp[rr]) && void 0 !== Lr ? Lr : 0) + 1)
+         null !== this.lagSamples && null !== Xq && (Xq[UU] = (null !== (oU = Xq[UU]) && void 0 !== oU ? oU : 0) + 1)
```

#### 244. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2705` → after: `L2723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2723) · [Before (L2705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2705)

```diff
-         for (const [Cr, br] of this.skips) Kr[`skip_${Cr}`] = br;
+         for (const [VU, kU] of this.skips) DU[`skip_${VU}`] = kU;
```

#### 245. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2717` → after: `L2735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2735) · [Before (L2717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2717)

```diff
-           return 0 === Lr.length ? null : null !== (tr = Lr[Math.min(Lr.length - 1, Math.ceil(rr * Lr.length) - 1)]) && void 0 !== tr ? tr : null
+           return 0 === oU.length ? null : null !== (yU = oU[Math.min(oU.length - 1, Math.ceil(UU * oU.length) - 1)]) && void 0 !== yU ? yU : null
```

#### 246. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2726` → after: `L2744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2744) · [Before (L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2726)

```diff
-     const ts = new Set([Et.Gb.KeyDown, Et.Gb.MouseMove, Et.Gb.MouseDown, Et.Gb.Wheel, Et.Gb.TouchStart, Et.Gb.TouchMove]);
+     const yR = new Set([Qy.wb.KeyDown, Qy.wb.MouseMove, Qy.wb.MouseDown, Qy.wb.Wheel, Qy.wb.TouchStart, Qy.wb.TouchMove]);
```

#### 247. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2729` → after: `L2747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2747) · [Before (L2729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2729)

```diff
-       return (rr.shiftKey ? Et.ac.Shift : 0) | (rr.ctrlKey ? Et.ac.Ctrl : 0) | (rr.altKey ? Et.ac.Alt : 0) | (rr.metaKey ? Et.ac.Meta : 0) | ("repeat" in rr && rr.repeat ? Et.ac.Repeat : 0) | (rr.isTrusted ? 0 : Et.ac.Untrusted | function(rr) {
+       return (UU.shiftKey ? Qy.Xb.Shift : 0) | (UU.ctrlKey ? Qy.Xb.Ctrl : 0) | (UU.altKey ? Qy.Xb.Alt : 0) | (UU.metaKey ? Qy.Xb.Meta : 0) | ("repeat" in UU && UU.repeat ? Qy.Xb.Repeat : 0) | (UU.isTrusted ? 0 : Qy.Xb.Untrusted | function(UU) {
```

#### 248. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2735` → after: `L2753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2753) · [Before (L2735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2735)

```diff
-           return (Lr ? Et.ac.UntrustedEditable : 0) | (tr ? Et.ac.UntrustedOutsideView : 0)
+           return (oU ? Qy.Xb.UntrustedEditable : 0) | (yU ? Qy.Xb.UntrustedOutsideView : 0)
```

#### 249. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2743` → after: `L2761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2761) · [Before (L2743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2743)

```diff
-       return "touchOnly" !== (0, Wp.c)() && "function" === typeof rr.requestPointerLock && !(0, Jp.f)(navigator.userAgent)
+       return "touchOnly" !== (0, vq.d)() && "function" === typeof UU.requestPointerLock && !(0, zq.h)(navigator.userAgent)
```

#### 250. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2747` → after: `L2765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2765) · [Before (L2747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2747)

```diff
-       return 0 === rr.button ? rr.altKey ? Ap.l["Alt+Left Click"] : Ap.l.Mouse1 : 1 === rr.button ? Ap.l.Mouse2 : Ap.l.Mouse3
+       return 0 === UU.button ? UU.altKey ? Iq.n["Alt+Left Click"] : Iq.n.Mouse1 : 1 === UU.button ? Iq.n.Mouse2 : Iq.n.Mouse3
```

#### 251. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2771` → after: `L2789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2789) · [Before (L2771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2771)

```diff
-             (0, Dp.y)(rr) || tr(rr)
+             (0, xq.v)(UU) || yU(UU)
```

#### 252. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2781` → after: `L2799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2799) · [Before (L2781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2781)

```diff
-         Cr = (rr, tr, pr, sr, Kr) => (!(0, Op.d)() || !ts.has(rr)) && (Lr(rr, tr, pr, sr, Kr), !0),
+         VU = (UU, yU, qU, RU, DU) => (!(0, Lq.b)() || !yR.has(UU)) && (oU(UU, yU, qU, RU, DU), !0),
```

#### 253. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2783` → after: `L2801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2801) · [Before (L2783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2783)

```diff
-         kr = (0, Pp.h)(),
+         MU = (0, tq.f)(),
```

#### 254. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2788` → after: `L2806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2806) · [Before (L2788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2788)

```diff
-           tr.inspect(rr, pr, !1), Lr(Et.Gb.KeyUp, pr, 0, 0, (0, ip.r)(sr, rr.timeStamp)), tr.keyReleased(pr)
+           yU.inspect(UU, qU, !1), oU(Qy.wb.KeyUp, qU, 0, 0, (0, Hq.m)(RU, UU.timeStamp)), yU.keyReleased(qU)
```

#### 255. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2798` → after: `L2816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2816) · [Before (L2798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2798)

```diff
-             for (const [Lr, tr] of qr) qr.delete(Lr), yr(rr, Lr, tr) || (Nr.delete(Lr), Rr(rr, Ap.l[Lr], ps(rr)))
+             for (const [oU, yU] of PU) PU.delete(oU), hU(UU, oU, yU) || (TU.delete(oU), nU(UU, Iq.n[oU], qR(UU)))
```

#### 256. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2804-L2806` → after: `L2822-L2826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2822-L2826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2822-L2826) · [Before (L2804-L2806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2804-L2806)

```diff
-         const Lr = rr.getBoundingClientRect();
-         er = Lr.left, Zr = Lr.top
-       };
+           const oU = UU.getBoundingClientRect();
+           CU = oU.left, wU = oU.top
+         },
+         FU = !yU.canLock(),
+         eU = FU && (0, zq.h)(navigator.userAgent);
```

#### 257. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2811` → after: `L2831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2831) · [Before (L2811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2811)

```diff
-           Cr(Et.Gb.MouseMove, Et.ec.Point, Lr, tr, pr)
+           VU(Qy.wb.MouseMove, Qy.Zb.Point, oU, yU, qU)
```

#### 258. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2816` → after: `L2836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2836) · [Before (L2816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2816)

```diff
-         gr && (gr = !1, tr.viewShown() && (0, bt.T)())
+         aU && (aU = !1, yU.viewShown() && (0, Zy.J)())
```

#### 259. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2821` → after: `L2841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2841) · [Before (L2821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2821)

```diff
-         "Escape" === rr.key ? (0, bt.G)(!0) : rr.repeat || (0, Ut.g)(rr.target) || (gr = !0, clearTimeout(cr), cr = window.setTimeout(lr, 0))
+         "Escape" === UU.key ? (0, Zy.A)(!0) : UU.repeat || (0, Uq.g)(UU.target) || (aU = !0, clearTimeout(OU), OU = window.setTimeout(JU, 0))
```

#### 260. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2824` → after: `L2844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2844) · [Before (L2824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2824)

```diff
-         const Lr = Ap.l[rr.code];
+         const oU = Iq.n[UU.code];
```

#### 261. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2827` → after: `L2847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2847) · [Before (L2827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2827)

```diff
-         pr || !tr.prevents(Lr) && !Cs.has(rr.code) || rr.preventDefault(), rr.repeat || tr.inspect(rr, Lr, !0), Cr(Et.Gb.KeyDown, Lr, 0, 0, (0, ip.r)(ps(rr), rr.timeStamp)) && Nr.set(rr.code, Lr), pr || tr.keyPressed(Lr)
+         qU || !yU.prevents(oU) && !VR.has(UU.code) || UU.preventDefault(), UU.repeat || yU.inspect(UU, oU, !0), VU(Qy.wb.KeyDown, oU, 0, 0, (0, Hq.m)(qR(UU), UU.timeStamp)) && TU.set(UU.code, oU), qU || yU.keyPressed(oU)
```

#### 262. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2832-L2833` → after: `L2852-L2853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2852-L2853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2852-L2853) · [Before (L2832-L2833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2832-L2833)

```diff
-         "Escape" === rr.key && (0, bt.G)(!1), Sr(rr), Nr.delete(rr.code), qr.delete(rr.code), ar(rr);
-         const Lr = Ap.l[rr.code];
+         "Escape" === UU.key && (0, Zy.A)(!1), ZU(UU), TU.delete(UU.code), PU.delete(UU.code), mU(UU);
+         const oU = Iq.n[UU.code];
```

#### 263. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2839` → after: `L2859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2859) · [Before (L2839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2839)

```diff
-         "mouse" === wr && xr() ? jr(rr, rr.movementX, rr.movementY) : br() ? (Qp(rr.timeStamp, !0), Cr(Et.Gb.MouseMove, Et.ec.Stamped, rr.movementX, rr.movementY, (0, ip.r)(0, rr.timeStamp))) : Cr(Et.Gb.MouseMove, 0, rr.movementX, rr.movementY, 0)
+         "mouse" === lU && sU() ? rU(UU, UU.movementX, UU.movementY) : kU() ? (Wq(UU.timeStamp, !0), VU(Qy.wb.MouseMove, Qy.Zb.Stamped, UU.movementX, UU.movementY, (0, Hq.m)(0, UU.timeStamp))) : VU(Qy.wb.MouseMove, 0, UU.movementX, UU.movementY, 0)
```

#### 264. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2847` → after: `L2867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2867) · [Before (L2847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2847)

```diff
-         if ((0, Op.d)()) return;
+         if ((0, Lq.b)()) return;
```

#### 265. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2850` → after: `L2870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2870) · [Before (L2850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2850)

```diff
-         if (!br() && (0, bt.P)() && (0, bt.f)() && (Yr = !0, !Er)) return void(fr |= pr);
+         if (!kU() && (0, Zy.H)() && (0, Zy.f)() && (HU = !0, !AU)) return void(GU |= qU);
```

#### 266. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2853` → after: `L2873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2873) · [Before (L2853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2853)

```diff
-         void 0 !== sr && (Hr[rr.button] = sr, tr.inspect(rr, sr, !0)), xr() && jr(rr, 0, 0), Lr(Et.Gb.MouseDown, rr.button, rr.clientX, rr.clientY, (0, ip.r)(ps(rr), rr.timeStamp)), ur |= pr, void 0 !== sr && tr.keyPressed(sr)
+         void 0 !== RU && (QU[UU.button] = RU, yU.inspect(UU, RU, !0)), sU() && rU(UU, 0, 0), oU(Qy.wb.MouseDown, UU.button, UU.clientX, UU.clientY, (0, Hq.m)(qR(UU), UU.timeStamp)), YU |= qU, void 0 !== RU && yU.keyPressed(RU)
```

#### 267. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2860-L2861` → after: `L2880-L2881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2880-L2881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2880-L2881) · [Before (L2860-L2861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2860-L2861)

```diff
-         const Cr = rr.button <= 2 ? null !== (pr = Hr[rr.button]) && void 0 !== pr ? pr : Ks(rr) : void 0;
-         void 0 !== Cr && tr.inspect(rr, Cr, !1), Lr(Et.Gb.MouseUp, rr.button, rr.clientX, rr.clientY, (0, ip.r)(ps(rr), rr.timeStamp)), void 0 !== Cr && tr.keyReleased(Cr)
+         const VU = UU.button <= 2 ? null !== (qU = QU[UU.button]) && void 0 !== qU ? qU : DR(UU) : void 0;
+         void 0 !== VU && yU.inspect(UU, VU, !1), oU(Qy.wb.MouseUp, UU.button, UU.clientX, UU.clientY, (0, Hq.m)(qR(UU), UU.timeStamp)), void 0 !== VU && yU.keyReleased(VU)
```

#### 268. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2868` → after: `L2888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2888) · [Before (L2868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2868)

```diff
-         (br() || (0, bt.m)() && (0, Tp.y)()) && (rr.ctrlKey || kr && !document.fullscreenElement) && rr.preventDefault()
+         (kU() || (0, Zy.l)() && (0, Nq.v)()) && (UU.ctrlKey || MU && !document.fullscreenElement) && UU.preventDefault()
```

#### 269. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2871` → after: `L2891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2891) · [Before (L2871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2871)

```diff
-         Fr(rr), ar(rr), Cr(Et.Gb.Wheel, rr.deltaMode, rr.deltaX, rr.deltaY, 0)
+         bU(UU), mU(UU), VU(Qy.wb.Wheel, UU.deltaMode, UU.deltaX, UU.deltaY, 0)
```

#### 270. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2883` → after: `L2903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2903) · [Before (L2883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2883)

```diff
-       nr((0, bt.m)()), pr.push((0, bt.x)(nr)), pr.push((() => {
+       NU((0, Zy.l)()), qU.push((0, Zy.q)(NU)), qU.push((() => {
```

#### 271. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2897-L2899` → after: `L2917-L2919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2917-L2919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2917-L2919) · [Before (L2897-L2899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2897-L2899)

```diff
-           Qp(tr.timeStamp, rr === Et.Gb.TouchMove);
-           const pr = (0, ip.r)(ps(tr), tr.timeStamp);
-           rr !== Et.Gb.TouchStart && rr !== Et.Gb.TouchMove || ((rr, tr) => {
+           Wq(yU.timeStamp, UU === Qy.wb.TouchMove);
+           const qU = (0, Hq.m)(qR(yU), yU.timeStamp);
+           UU !== Qy.wb.TouchStart && UU !== Qy.wb.TouchMove || ((UU, yU) => {
```

#### 272. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2905` → after: `L2925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2925) · [Before (L2905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2905)

```diff
-                 rr || (Pr.delete(sr), Lr(Et.Gb.TouchCancel, sr, 0, 0, tr))
+                 UU || (LU.delete(RU), oU(Qy.wb.TouchCancel, RU, 0, 0, yU))
```

#### 273. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2911-L2912` → after: `L2931-L2932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2931-L2932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2931-L2932) · [Before (L2911-L2912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2911-L2912)

```diff
-             if (rr === Et.Gb.TouchStart && Jr(tr) && Tr.add(tr.identifier), Tr.has(tr.identifier)) {
-               rr !== Et.Gb.TouchEnd && rr !== Et.Gb.TouchCancel || Tr.delete(tr.identifier);
+             if (UU === Qy.wb.TouchStart && tU(yU) && vU.add(yU.identifier), vU.has(yU.identifier)) {
+               UU !== Qy.wb.TouchEnd && UU !== Qy.wb.TouchCancel || vU.delete(yU.identifier);
```

#### 274. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2917` → after: `L2937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2937) · [Before (L2917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2917)

```diff
-             rr === Et.Gb.TouchStart ? br && Pr.add(Kr) : rr !== Et.Gb.TouchMove && Pr.delete(Kr)
+             UU === Qy.wb.TouchStart ? kU && LU.add(DU) : UU !== Qy.wb.TouchMove && LU.delete(DU)
```

#### 275. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2920` → after: `L2940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2940) · [Before (L2920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2920)

```diff
-         Or = or(Et.Gb.TouchStart);
+         BU = IU(Qy.wb.TouchStart);
```

#### 276. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2922` → after: `L2942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2942) · [Before (L2922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2922)

```diff
-         rr.preventDefault(), (0, Op.d)() || (tr.touchStarting(), Or(rr))
+         UU.preventDefault(), (0, Lq.b)() || (yU.touchStarting(), BU(UU))
```

#### 277. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2925` → after: `L2945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2945) · [Before (L2925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2925)

```diff
-       }), sr(rr, "touchmove", or(Et.Gb.TouchMove), Kr), sr(rr, "touchend", or(Et.Gb.TouchEnd), Kr), sr(rr, "touchcancel", or(Et.Gb.TouchCancel), Kr);
+       }), RU(UU, "touchmove", IU(Qy.wb.TouchMove), DU), RU(UU, "touchend", IU(Qy.wb.TouchEnd), DU), RU(UU, "touchcancel", IU(Qy.wb.TouchCancel), DU);
```

#### 278. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2928` → after: `L2948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2948) · [Before (L2928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2928)

```diff
-           Cr(rr, Ar(Lr.pointerId), Lr.clientX - er, Lr.clientY - Zr, (0, ip.r)(ps(Lr), Lr.timeStamp))
+           VU(UU, jU(oU.pointerId), oU.clientX - CU, oU.clientY - wU, (0, Hq.m)(qR(oU), oU.timeStamp))
```

#### 279. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2931` → after: `L2951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2951) · [Before (L2931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2931)

```diff
-         wr = Lr.pointerType, "mouse" === Lr.pointerType && Lr.target !== rr && tr.viewShown() && (0, bt.W)()
+         lU = oU.pointerType, "mouse" === oU.pointerType && oU.target !== UU && yU.viewShown() && (0, Zy.M)()
```

#### 280. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2933` → after: `L2953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2953) · [Before (L2933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2933)

```diff
-         "pen" === rr.pointerType && 0 === rr.button && (0, bt.m)() && (0, Tp.y)() && (rr.preventDefault(), (0, Op.d)() || (Dr.set(rr.pointerId, {
+         "pen" === UU.pointerType && 0 === UU.button && (0, Zy.l)() && (0, Nq.v)() && (UU.preventDefault(), (0, Lq.b)() || (zU.set(UU.pointerId, {
```

#### 281. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2937` → after: `L2957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2957) · [Before (L2937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2937)

```diff
-         }), tr.touchStarting(), dr(Et.Gb.TouchStart, rr)))
+         }), yU.touchStarting(), SU(Qy.wb.TouchStart, UU)))
```

#### 282. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2941` → after: `L2961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2961) · [Before (L2941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2941)

```diff
-         wr = rr.pointerType, Dr.has(rr.pointerId) && dr(Et.Gb.TouchMove, rr), "mouse" !== rr.pointerType && xr() && jr(rr, 0, 0)
+         lU = (UU => eU && "touch" === UU.pointerType && 0 === UU.buttons)(UU) ? "mouse" : UU.pointerType, zU.has(UU.pointerId) && SU(Qy.wb.TouchMove, UU), "mouse" !== lU && sU() && rU(UU, 0, 0)
```

#### 283. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2946` → after: `L2966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2966) · [Before (L2946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2946)

```diff
-       sr(window, "pointerup", Ir(Et.Gb.TouchEnd), Kr), sr(window, "pointercancel", Ir(Et.Gb.TouchCancel), Kr);
+       RU(window, "pointerup", dU(Qy.wb.TouchEnd), DU), RU(window, "pointercancel", dU(Qy.wb.TouchCancel), DU);
```

#### 284. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2955` → after: `L2975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2975) · [Before (L2955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2955)

```diff
-           null !== rr && (Mr = !0, Lr(Et.Gb.Resize, 0, rr.cssWidth, rr.cssHeight, (0, ip.i)(rr.renderScale))), vr(), tr.resized(), 0 === Xr && (Xr = requestAnimationFrame(hr))
+           null !== UU && (XU = !0, oU(Qy.wb.Resize, 0, UU.cssWidth, UU.cssHeight, (0, Hq.i)(UU.renderScale))), KU(), yU.resized(), 0 === uU && (uU = requestAnimationFrame(EU))
```

#### 285. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2960` → after: `L2980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2980) · [Before (L2960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2960)

```diff
-         rr.isTrusted && (Lr(Et.Gb.Focus, 0, 0, 0, 0), tr.viewShown() && (0, bt.W)())
+         UU.isTrusted && (oU(Qy.wb.Focus, 0, 0, 0, 0), yU.viewShown() && (0, Zy.M)())
```

#### 286. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2965` → after: `L2985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2985) · [Before (L2965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2965)

```diff
-           (0, bt.G)(!1), fr = 0
+           (0, Zy.A)(!1), GU = 0
```

#### 287. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2973` → after: `L2993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2993) · [Before (L2973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2973)

```diff
-         Gr(), (0, bt.l)();
+         cU(), (0, Zy.j)();
```

#### 288. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2979` → after: `L2999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L2999) · [Before (L2979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2979)

```diff
-           for (const [tr, pr] of Dr) Lr(Et.Gb.TouchCancel, Ar(tr), pr.x, pr.y, (0, ip.r)(0, rr));
+           for (const [yU, qU] of zU) oU(Qy.wb.TouchCancel, jU(yU), qU.x, qU.y, (0, Hq.m)(0, UU));
```

#### 289. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2981` → after: `L3001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3001) · [Before (L2981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2981)

```diff
-         })(pr.timeStamp), Lr(Et.Gb.Blur, Et.q.KeepTouches, 0, 0, 0)), kr && pr.isTrusted && (clearTimeout(zr), zr = window.setTimeout((() => {
+         })(qU.timeStamp), oU(Qy.wb.Blur, Qy.n.KeepTouches, 0, 0, 0)), MU && qU.isTrusted && (clearTimeout(Uo), Uo = window.setTimeout((() => {
```

#### 290. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2987` → after: `L3007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3007) · [Before (L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2987)

```diff
-           document.activeElement instanceof HTMLIFrameElement && (0, Tp.y)() && tr.viewShown() && rr.focus({
+           document.activeElement instanceof HTMLIFrameElement && (0, Nq.v)() && yU.viewShown() && UU.focus({
```

#### 291. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2996` → after: `L3016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3016) · [Before (L2996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L2996)

```diff
-         kr && Lr.isTrusted && !document.hasFocus() && (0, Tp.y)() && tr.viewShown() && (window.focus(), rr.focus({
+         MU && oU.isTrusted && !document.hasFocus() && (0, Nq.v)() && yU.viewShown() && (window.focus(), UU.focus({
```

#### 292. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3000` → after: `L3020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3020) · [Before (L3000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3000)

```diff
-         document.hidden ? (Lr(Et.Gb.Blur, 0, 0, 0, 0), Qr()) : document.hasFocus() && Lr(Et.Gb.Focus, 0, 0, 0, 0)
+         document.hidden ? (oU(Qy.wb.Blur, 0, 0, 0, 0), iU()) : document.hasFocus() && oU(Qy.wb.Focus, 0, 0, 0, 0)
```

#### 293. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3003-L3004` → after: `L3023-L3024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3023-L3024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3023-L3024) · [Before (L3003-L3004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3003-L3004)

```diff
-       }), pr.push((0, Op.j)((() => {
-         Gr(), Lr(Et.Gb.Blur, Et.q.Release, 0, 0, 0), tr.keysReleased(), Br(), ur = 0, Qr(), Lr(Et.Gb.Joystick, 0, 0, 0, 0), document.hasFocus() && Lr(Et.Gb.Focus, 0, 0, 0, 0)
+       }), qU.push((0, Lq.g)((() => {
+         cU(), oU(Qy.wb.Blur, Qy.n.Release, 0, 0, 0), yU.keysReleased(), pU(), YU = 0, iU(), oU(Qy.wb.Joystick, 0, 0, 0, 0), document.hasFocus() && oU(Qy.wb.Focus, 0, 0, 0, 0)
```

#### 294. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3006-L3007` → after: `L3026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3026) · [Before (L3006-L3007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3006-L3007)

```diff
-       const Ur = !tr.canLock(),
-         rL = () => Ur && !(0, bt.m)() ? Et.Cc.Lockless : Et.Cc.Released,
+       const oo = () => FU && !(0, Zy.l)() ? Qy.uc.Lockless : Qy.uc.Released,
```

#### 295. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3009` → after: `L3028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3028) · [Before (L3009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3009)

```diff
-           br() && (Er = !1, Yr = !1), Lr(Et.Gb.PointerLock, br() ? Et.Cc.Locked : rL(), 0, 0, 0), (0, bt.M)(br())
+           kU() && (AU = !1, HU = !1), oU(Qy.wb.PointerLock, kU() ? Qy.uc.Locked : oo(), 0, 0, 0), (0, Zy.D)(kU())
```

#### 296. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3014` → after: `L3033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3033) · [Before (L3014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3014)

```diff
-         Er ||= Yr, Yr = !1, (0, bt.u)()
+         AU ||= HU, HU = !1, (0, Zy.o)()
```

#### 297. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3017-L3019` → after: `L3036-L3038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3036-L3038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3036-L3038) · [Before (L3017-L3019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3017-L3019)

```diff
-       }), Ur && pr.push((0, bt.x)((() => {
-         Lr(Et.Gb.PointerLock, rL(), 0, 0, 0)
-       }))), mr(), Lr(document.hasFocus() ? Et.Gb.Focus : Et.Gb.Blur, 0, 0, 0, 0), LL(), () => {
+       }), FU && qU.push((0, Zy.q)((() => {
+         oU(Qy.wb.PointerLock, oo(), 0, 0, 0)
+       }))), WU(), oU(document.hasFocus() ? Qy.wb.Focus : Qy.wb.Blur, 0, 0, 0, 0), yo(), () => {
```

#### 298. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3023-L3027` → after: `L3042-L3046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3042-L3046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3042-L3046) · [Before (L3023-L3027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3023-L3027)

```diff
-     var ys = tr(4697),
-       qs = tr(35871),
-       Bs = tr(35855),
-       as = tr(2313);
-     const es = new Map(Ap.e.map(((rr, Lr) => [rr, Lr]))),
+     var hR = yU(4981),
+       PR = yU(36362),
+       pR = yU(36358),
+       mR = yU(2402);
+     const CR = new Map(Iq.d.map(((UU, oU) => [UU, oU]))),
```

#### 299. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3032` → after: `L3051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3051) · [Before (L3032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3032)

```diff
-       return `${as.c}${rr}`
+       return `${mR.d}${UU}`
```

#### 300. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3039` → after: `L3058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3058) · [Before (L3039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3039)

```diff
-         const rr = "string" === typeof tr ? Ap.l[tr] : void 0;
+         const UU = "string" === typeof yU ? Iq.n[yU] : void 0;
```

#### 301. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3047` → after: `L3066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3066) · [Before (L3047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3047)

```diff
-         for (const [rr, Lr] of Object.entries(Ap.f)) this.keys.set(rr, Lr);
+         for (const [UU, oU] of Object.entries(Iq.h)) this.keys.set(UU, oU);
```

#### 302. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3062` → after: `L3081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3081) · [Before (L3062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3062)

```diff
-             Kr = Array.isArray(sr) ? gs(sr) : Ap.f[tr];
+             DU = Array.isArray(RU) ? lR(RU) : Iq.h[yU];
```

#### 303. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3069-L3070` → after: `L3088-L3089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3088-L3089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3088-L3089) · [Before (L3069-L3070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3069-L3070)

```diff
-           tr(Et.Gb.Binding, 0, 0, 0, pr | Et.o.Clear << 8);
-           for (const Kr of [...Lr, ...null !== (sr = Ap.i[rr]) && void 0 !== sr ? sr : []]) {
+           yU(Qy.wb.Binding, 0, 0, 0, qU | Qy.m.Clear << 8);
+           for (const DU of [...oU, ...null !== (RU = Iq.l[UU]) && void 0 !== RU ? RU : []]) {
```

#### 304. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3072` → after: `L3091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3091) · [Before (L3072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3072)

```diff
-             tr(Et.Gb.Binding, Kr, 0, 0, pr | Et.o.Add << 8)
+             yU(Qy.wb.Binding, DU, 0, 0, qU | Qy.m.Add << 8)
```

#### 305. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3080` → after: `L3099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3099) · [Before (L3080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3080)

```diff
-           for (const Lr of null !== (rr = this.keys.get(Ap.e[pr])) && void 0 !== rr ? rr : []) {
+           for (const oU of null !== (UU = this.keys.get(Iq.d[qU])) && void 0 !== UU ? UU : []) {
```

#### 306. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3086` → after: `L3105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3105) · [Before (L3086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3086)

```diff
-           for (const rr of null !== (Lr = this.keys.get(pr)) && void 0 !== Lr ? Lr : []) {
+           for (const UU of null !== (oU = this.keys.get(qU)) && void 0 !== oU ? oU : []) {
```

#### 307. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3096` → after: `L3115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3115) · [Before (L3096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3096)

```diff
-             for (const Lr of null !== (tr = this.keys.get(rr)) && void 0 !== tr ? tr : []) {
+             for (const oU of null !== (yU = this.keys.get(UU)) && void 0 !== yU ? yU : []) {
```

#### 308. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3103-L3104` → after: `L3122-L3123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3122-L3123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3122-L3123) · [Before (L3103-L3104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3103-L3104)

```diff
-     var ls = tr(6089),
-       fs = tr(38835);
+     var rR = yU(6307),
+       aR = yU(39542);
```

#### 309. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3108` → after: `L3127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3127) · [Before (L3108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3108)

```diff
-       return "inGame" === yL.d.get("gameState") && !(0, np.v)()
+       return "inGame" === ho.e.get("gameState") && !(0, bq.m)()
```

#### 310. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3116` → after: `L3135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3135) · [Before (L3116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3116)

```diff
-         return tr ? `${rr} ${tr}` : String(rr)
+         return yU ? `${UU} ${yU}` : String(UU)
```

#### 311. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3122` → after: `L3141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3141) · [Before (L3122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3122)

```diff
-       rr === Et.gb.InputAction && pr === Et.Bb && Fs.push(Lr.getUint32(tr, !0))
+       UU === Qy.ab.InputAction && qU === Qy.qb && QR.push(oU.getUint32(yU, !0))
```

#### 312. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3124-L3125` → after: `L3143-L3144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3143-L3144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3143-L3144) · [Before (L3124-L3125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3124-L3125)

```diff
-     var ns = tr(43530),
-       Ds = tr(38329);
+     var HR = yU(44137),
+       bR = yU(38877);
```

#### 313. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3128` → after: `L3147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3147) · [Before (L3128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3128)

```diff
-     var Ps = tr(5249);
+     var zR = yU(5517);
```

#### 314. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3153` → after: `L3172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3172) · [Before (L3153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3153)

```diff
-       const tr = Xs(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Nt.h),
+       const yU = BR(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Py.k),
```

#### 315. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3155` → after: `L3174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3174) · [Before (L3155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3155)

```diff
-       return Uint32Array.from(null !== (Lr = null === pr || void 0 === pr ? void 0 : pr.codes.slice(0, As)) && void 0 !== Lr ? Lr : [])
+       return Uint32Array.from(null !== (oU = null === qU || void 0 === qU ? void 0 : qU.codes.slice(0, gR)) && void 0 !== oU ? oU : [])
```

#### 316. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3157-L3158` → after: `L3176-L3177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3176-L3177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3176-L3177) · [Before (L3157-L3158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3157-L3158)

```diff
-     var hs = tr(43534),
-       ms = tr(12);
+     var SR = yU(44139),
+       dR = yU(15);
```

#### 317. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3161` → after: `L3180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3180) · [Before (L3161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3161)

```diff
-       const tr = ms.nb.encode(Lr);
+       const yU = dR.ob.encode(oU);
```

#### 318. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3163` → after: `L3182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3182) · [Before (L3163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3163)

```diff
-         let tr = Lr >= 0 ? 2 * Lr : 2 * -Lr - 1;
+         let yU = oU >= 0 ? 2 * oU : 2 * -oU - 1;
```

#### 319. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3171` → after: `L3190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3190) · [Before (L3171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3171)

```diff
-       const rr = [0, "s", 1, 33554432, 67108864, 2, "e", "length", "a", 3, 4, void 0, 163, 191, 1023, 134, "c", 65536, 171, 10, 55296, 56320, 6, 12, 63, 128, 179, "d", 58, 192, "Invalid byte index", "b", 255, 224, 91, "f", 31, "Invalid continuation byte", 240, 64, 15, 84, 7, 18,  … [truncated]
+       const UU = ["length", 0, 3, 60, "b", "r", 1, "a", "d", 28, 5, "e", void 0, 38, "c", 4, 103, 1023, 2, 65536, 161, 10, 55296, 56320, 6, 12, 63, 128, 236, 192, 150, "Invalid byte index", 56, 216, 255, 224, 232, 31, "Invalid continuation byte", 240, 15, 7, 18, !1, 139, "resolv" … [truncated]
```

#### 320. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3174-L3178` → after: `L3193-L3197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3193-L3197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3193-L3197) · [Before (L3174-L3178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3174-L3178)

```diff
-       const pr = (rr[0], ms[rr[1]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
-         sr = (rr[0], ms[rr[1]])("QkFCWUxPTg=="),
-         Kr = (rr[0], ms[rr[1]])("QW5kZXNpdGU="),
-         Cr = (rr[0], ms[rr[1]])("U21vb3RoIEdyYW5pdGU="),
-         br = (rr[0], ms[rr[1]])("RGlvcml0ZQ=="),
+       const qU = (UU[1], dR[UU[5]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
+         RU = (UU[1], dR[UU[5]])("QkFCWUxPTg=="),
+         DU = (UU[1], dR[UU[5]])("QW5kZXNpdGU="),
+         VU = (UU[1], dR[UU[5]])("U21vb3RoIEdyYW5pdGU="),
+         kU = (UU[1], dR[UU[5]])("RGlvcml0ZQ=="),
```

#### 321. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3180-L3203` → after: `L3199-L3204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3199-L3204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3199-L3204) · [Before (L3180-L3203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3180-L3203)

```diff
-           "TAKbEJ" in Lr && function() {
-             function Lr(Lr) {
-               return Lr[rr[2]] * rr[4] + (Lr[rr[0]] < rr[0] ? rr[3] | Lr[rr[0]] : Lr[rr[0]])
-             }
- 
-             function tr(...Lr) {
-               switch (Lr[rr[7]] = rr[2], ((Lr[rr[0]] & rr[3]) !== rr[0]) * rr[2] + (Lr[rr[0]] < rr[0]) * rr[5]) {
-                 case rr[0]:
-                   return [Lr[rr[0]] % rr[3], Math.trunc(Lr[rr[0]] / rr[4])];
-                 case rr[2]:
-                   return [Lr[rr[0]] % rr[3] - rr[3], Math.trunc(Lr[rr[0]] / rr[4]) + rr[2]];
-                 case rr[5]:
-                   return [((Lr[rr[0]] + rr[3]) % rr[3] + rr[3]) % rr[3], Math.round(Lr[rr[0]] / rr[4])];
-                 case rr[9]:
-                   return [Lr[rr[0]] % rr[3], Math.trunc(Lr[rr[0]] / rr[4])]
-               }
- ... (8 more removed lines; see GitHub link above)
+           "iQSV5K8" in oU && function(...oU) {
+             nU(oU[UU[0]] = UU[1], oU[UU[7]] = function(...oU) {
+               for (nU(oU[UU[0]] = UU[6], oU[UU[7]] = oU[UU[1]].length, oU[-UU[9]] = [], oU[UU[2]] = UU[1]), oU[UU[8]] = UU[1]; oU[UU[8]] < oU[UU[7]]; oU[UU[8]]++) oU[-UU[9]].push(oU[UU[8]] !== UU[1] && oU[UU[1]][oU[UU[8]]] > oU[UU[1]][oU[UU[8]] - UU[6]] ? oU[-UU[9]][oU[UU[8]] - U … [truncated]
+               for (oU[UU[10]] = oU[UU[7]] - UU[6]; oU[UU[10]] >= UU[1]; oU[UU[10]]--) oU[UU[10]] !== oU[UU[7]] - UU[6] && oU[UU[1]][oU[UU[10]]] > oU[UU[1]][oU[UU[10]] + UU[6]] && (oU[-UU[9]][oU[UU[10]]] = Math.max(oU[-UU[9]][oU[UU[10]]], oU[-UU[9]][oU[UU[10]] + UU[6]] + UU[6])),  … [truncated]
+               return oU[UU[2]]
+             }, console.log(oU[UU[7]]))
```

#### 322. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3209-L3210` → after: `L3210-L3211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3210-L3211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3210-L3211) · [Before (L3209-L3210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3209-L3210)

```diff
-             ["postJsonWithMetricsCookiesAndCustomRespons" + rr[6]]: Sr
-           }] = await Promise.all([Promise[rr[45] + rr[6]]()[rr[46]](((...pr) => (pr[rr[7]] = rr[0], "pnFxfb" in Lr && function() {
+             ["postJsonWithMetricsCookiesAndCustomRespons" + UU[11]]: ZU
+           }] = await Promise.all([Promise[UU[45] + UU[11]]()[UU[46]](((...qU) => (qU[UU[0]] = UU[1], "YaXwX9" in oU && function() {
```

#### 323. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3213-L3227` → after: `L3214-L3215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3214-L3215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3214-L3215) · [Before (L3213-L3227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3213-L3227)

```diff
-                 for (Rr(Lr[rr[7]] = rr[2], Lr[rr[8]] = [], Lr[rr[12]] = rr[0], Lr[rr[9]] = Lr[rr[0]].length, Lr[rr[10]] = rr[11], Lr[rr[13]] = rr[11]); Lr[rr[12]] < Lr[rr[9]];) Rr(Lr[rr[10]] = Lr[rr[0]].charCodeAt(Lr[rr[12]]++), Lr[rr[10]] >= rr[20] && Lr[rr[10]] <= rr[47] && Lr[ … [truncated]
-                 return Lr[rr[8]]
-               }
- 
-               function pr(...tr) {
-                 for (Rr(tr[rr[7]] = rr[2], tr[-rr[15]] = tr[rr[0]].length, tr[rr[5]] = -rr[2], tr[rr[16]] = rr[11], tr[rr[18]] = ""); ++tr[rr[5]] < tr[-rr[15]];) tr[rr[16]] = tr[rr[0]][tr[rr[5]]], tr[rr[16]] > rr[49] && Rr(tr[rr[16]] -= rr[17], tr[rr[18]] += Lr[rr[8]](tr[rr[16]]  … [truncated]
-                 return tr[rr[18]]
-               }
- 
-               function sr(Lr) {
-                 if (Lr >= rr[20] && Lr <= rr[50]) throw Error(rr[51] + rr[52] + rr[53] + Lr.toString(rr[54]).toUpperCase() + " is not a scalar value")
-               }
- 
-               function Kr(...tr) {
-                 return tr[rr[7]] = rr[5], Lr[rr[8]](tr[rr[0]] >> tr[rr[2]] & rr[24] | rr[25])
+                 for (nU(oU[UU[0]] = UU[6], oU[UU[6]] = [], oU[UU[13]] = UU[1], oU[UU[14]] = oU[UU[1]].length, oU[UU[15]] = UU[12], oU[UU[16]] = UU[12]); oU[UU[13]] < oU[UU[14]];) nU(oU[UU[15]] = oU[UU[1]].charCodeAt(oU[UU[13]]++), oU[UU[15]] >= UU[22] && oU[UU[15]] <= UU[53] && o … [truncated]
+                 return oU[UU[6]]
```

#### 324. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3231` → after: `L3219-L3220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3219-L3220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3219-L3220) · [Before (L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3231)

```diff
-                 return tr[rr[7]] = rr[2], (tr[rr[0]] & rr[55]) == rr[0] ? Lr[rr[8]](tr[rr[0]]) : (tr[rr[8]] = "", (tr[rr[0]] & rr[56]) == rr[0] ? tr[rr[8]] = Lr[rr[8]](tr[rr[0]] >> rr[22] & rr[36] | rr[29]) : (tr[rr[0]] & rr[57]) == rr[0] ? Rr(sr(tr[rr[0]]), tr[rr[8]] = Lr[rr[8]] … [truncated]
+                 for (nU(yU[UU[0]] = UU[6], yU[UU[7]] = yU[UU[1]].length, yU[UU[18]] = -UU[6], yU[UU[2]] = UU[12], yU[UU[15]] = ""); ++yU[UU[18]] < yU[UU[7]];) yU[UU[2]] = yU[UU[1]][yU[UU[18]]], yU[UU[2]] > UU[57] && nU(yU[UU[2]] -= UU[19], yU[UU[15]] += oU[-UU[20]](yU[UU[2]] >>>  … [truncated]
+                 return yU[UU[15]]
```

#### 325. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3235-L3243` → after: `L3224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3224) · [Before (L3235-L3243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3235-L3243)

```diff
-                 for (Rr(Lr[rr[7]] = rr[2], Lr[rr[5]] = tr(Lr[rr[0]]), Lr[rr[26]] = Lr[rr[5]].length, Lr[rr[9]] = -rr[2], Lr[rr[27]] = rr[11], Lr[-rr[28]] = ""); ++Lr[rr[9]] < Lr[rr[26]];) Rr(Lr[rr[27]] = Lr[rr[5]][Lr[rr[9]]], Lr[-rr[28]] += Cr(Lr[rr[27]]));
-                 return Lr[-rr[28]]
-               }
- 
-               function kr() {
-                 var tr;
-                 if (Lr[rr[5]] >= Lr[rr[9]]) throw Error(rr[30]);
-                 if (Rr(tr = Lr[rr[27]][Lr[rr[5]]] & rr[32], Lr[rr[5]]++), (tr & rr[29]) == rr[25]) return tr & rr[24];
-                 throw Error(rr[37])
+                 if (oU[UU[0]] = UU[6], oU[UU[1]] >= UU[22] && oU[UU[1]] <= UU[60]) throw Error(UU[61] + UU[62] + UU[63] + oU[UU[1]].toString(UU[64]).toUpperCase() + (UU[65] + UU[66] + UU[67] + UU[68]))
```

#### 326. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3247-L3287` → after: `L3228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3228) · [Before (L3247-L3287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3247-L3287)

```diff
-                 if (Rr(tr[rr[7]] = rr[0], tr[rr[31]] = rr[11], tr[rr[34]] = rr[11], tr[-rr[39]] = rr[11], tr[-rr[41]] = rr[11], tr[rr[35]] = rr[11]), Lr[rr[5]] > Lr[rr[9]]) throw Error(rr[30]);
-                 if (Lr[rr[5]] == Lr[rr[9]]) return rr[44];
-                 if (Rr(tr[rr[31]] = Lr[rr[27]][Lr[rr[5]]] & rr[32], Lr[rr[5]]++), (tr[rr[31]] & rr[25]) == rr[0]) return tr[rr[31]];
-                 if ((tr[rr[31]] & rr[33]) == rr[29]) {
-                   if (Rr(tr[rr[34]] = kr(), tr[rr[35]] = (tr[rr[31]] & rr[36]) << rr[22] | tr[rr[34]]), tr[rr[35]] >= rr[25]) return tr[rr[35]];
-                   throw Error(rr[37])
-                 }
-                 if ((tr[rr[31]] & rr[38]) == rr[33]) {
-                   if (Rr(tr[rr[34]] = kr(), tr[-rr[39]] = kr(), tr[rr[35]] = (tr[rr[31]] & rr[40]) << rr[23] | tr[rr[34]] << rr[22] | tr[-rr[39]]), tr[rr[35]] >= rr[61]) return sr(tr[rr[35]]), tr[rr[35]];
-                   throw Error(rr[37])
-                 }
-                 if ((tr[rr[31]] & rr[62]) == rr[38] && (Rr(tr[rr[34]] = kr(), tr[-rr[39]] = kr(), tr[-rr[41]] = kr(), tr[rr[35]] = (tr[rr[31]] & rr[42]) << rr[43] | tr[rr[34]] << rr[23] | tr[-rr[39]] << rr[22] | tr[-rr[41]]), tr[rr[35]] >= rr[17] && tr[rr[35]] <= rr[63])) return  … [truncated]
-                 throw Error(rr[64])
-               }
- 
-               function Nr(sr) {
- ... (25 more removed lines; see GitHub link above)
+                 return yU[UU[0]] = UU[18], oU[-UU[20]](yU[UU[1]] >> yU[UU[6]] & UU[26] | UU[27])
```

#### 327. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3291` → after: `L3232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3232) · [Before (L3291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3291)

```diff
-                 return Lr[rr[7]] = rr[5], Kr(Lr[rr[0]] >> Lr[rr[2]] & rr[24] | rr[25])
+                 return yU[UU[0]] = UU[6], (yU[UU[1]] & UU[69]) == UU[1] ? oU[-UU[20]](yU[UU[1]]) : (yU[UU[6]] = "", (yU[UU[1]] & UU[70]) == UU[1] ? yU[UU[6]] = oU[-UU[20]](yU[UU[1]] >> UU[24] & UU[37] | UU[29]) : (yU[UU[1]] & UU[71]) == UU[1] ? nU(RU(yU[UU[1]]), yU[UU[6]] = oU[-U … [truncated]
```

#### 328. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3295` → after: `L3236-L3237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3236-L3237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3236-L3237) · [Before (L3295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3295)

```diff
-                 return Lr[rr[7]] = rr[2], (Lr[rr[0]] & rr[55]) == rr[0] ? Kr(Lr[rr[0]]) : (Lr[rr[2]] = "", (Lr[rr[0]] & rr[56]) == rr[0] ? Lr[rr[2]] = Kr(Lr[rr[0]] >> rr[22] & rr[36] | rr[29]) : (Lr[rr[0]] & rr[57]) == rr[0] ? Rr(kr(Lr[rr[0]]), Lr[rr[2]] = Kr(Lr[rr[0]] >> rr[23]  … [truncated]
+                 for (nU(oU[UU[0]] = UU[6], oU[UU[7]] = yU(oU[UU[1]]), oU[UU[4]] = oU[UU[7]].length, oU[UU[2]] = -UU[6], oU[-UU[28]] = UU[12], oU[UU[11]] = ""); ++oU[UU[2]] < oU[UU[4]];) nU(oU[-UU[28]] = oU[UU[7]][oU[UU[2]]], oU[UU[11]] += VU(oU[-UU[28]]));
+                 return oU[UU[11]]
```

#### 329. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3299-L3307` → after: `L3241-L3243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3241-L3243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3241-L3243) · [Before (L3299-L3307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3299-L3307)

```diff
-                 for (Rr(Lr[rr[7]] = rr[2], Lr[rr[2]] = Cr(Lr[rr[0]]), Lr[rr[31]] = Lr[rr[2]].length, Lr[rr[16]] = -rr[2], Lr[-rr[59]] = rr[11], Lr[rr[6]] = ""); ++Lr[rr[16]] < Lr[rr[31]];) Rr(Lr[-rr[59]] = Lr[rr[2]][Lr[rr[16]]], Lr[rr[6]] += Nr(Lr[-rr[59]]));
-                 return Lr[rr[6]]
-               }
- 
-               function qr() {
-                 var Lr;
-                 if (sr >= pr) throw Error(rr[30]);
-                 if (Rr(Lr = tr[sr] & rr[32], sr++), (Lr & rr[29]) == rr[25]) return Lr & rr[24];
-                 throw Error(rr[37])
+                 if (yU[UU[0]] = UU[1], oU[UU[18]] >= oU[UU[30]]) throw Error(UU[31]);
+                 if (nU(yU[UU[7]] = oU[UU[33]][oU[UU[18]]] & UU[34], oU[UU[18]]++), (yU[UU[7]] & UU[29]) == UU[27]) return yU[UU[7]] & UU[26];
+                 throw Error(UU[38])
```

#### 330. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3311-L3316` → after: `L3247-L3252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3247-L3252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3247-L3252) · [Before (L3311-L3316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3311-L3316)

```diff
-                 if (Rr(Lr[rr[7]] = rr[0], Lr[rr[8]] = rr[11], Lr[rr[31]] = rr[11], Lr[-rr[60]] = rr[11], Lr[rr[27]] = rr[11], Lr[rr[6]] = rr[11]), sr > pr) throw Error(rr[30]);
-                 if (sr == pr) return rr[44];
-                 if (Rr(Lr[rr[8]] = tr[sr] & rr[32], sr++), (Lr[rr[8]] & rr[25]) == rr[0]) return Lr[rr[8]];
-                 if ((Lr[rr[8]] & rr[33]) == rr[29]) {
-                   if (Rr(Lr[rr[31]] = qr(), Lr[rr[6]] = (Lr[rr[8]] & rr[36]) << rr[22] | Lr[rr[31]]), Lr[rr[6]] >= rr[25]) return Lr[rr[6]];
-                   throw Error(rr[37])
+                 if (nU(yU[UU[0]] = UU[1], yU[-UU[32]] = UU[12], yU[UU[36]] = UU[12], yU[UU[14]] = UU[12], yU[UU[27]] = UU[12], yU[UU[11]] = UU[12]), oU[UU[18]] > oU[UU[30]]) throw Error(UU[31]);
+                 if (oU[UU[18]] == oU[UU[30]]) return UU[43];
+                 if (nU(yU[-UU[32]] = oU[UU[33]][oU[UU[18]]] & UU[34], oU[UU[18]]++), (yU[-UU[32]] & UU[27]) == UU[1]) return yU[-UU[32]];
+                 if ((yU[-UU[32]] & UU[35]) == UU[29]) {
+                   if (nU(yU[UU[36]] = MU(), yU[UU[11]] = (yU[-UU[32]] & UU[37]) << UU[24] | yU[UU[36]]), yU[UU[11]] >= UU[27]) return yU[UU[11]];
+                   throw Error(UU[38])
```

#### 331. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3318-L3320` → after: `L3254-L3256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3254-L3256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3254-L3256) · [Before (L3318-L3320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3318-L3320)

```diff
-                 if ((Lr[rr[8]] & rr[38]) == rr[33]) {
-                   if (Rr(Lr[rr[31]] = qr(), Lr[-rr[60]] = qr(), Lr[rr[6]] = (Lr[rr[8]] & rr[40]) << rr[23] | Lr[rr[31]] << rr[22] | Lr[-rr[60]]), Lr[rr[6]] >= rr[61]) return kr(Lr[rr[6]]), Lr[rr[6]];
-                   throw Error(rr[37])
+                 if ((yU[-UU[32]] & UU[39]) == UU[35]) {
+                   if (nU(yU[UU[36]] = MU(), yU[UU[14]] = MU(), yU[UU[11]] = (yU[-UU[32]] & UU[40]) << UU[25] | yU[UU[36]] << UU[24] | yU[UU[14]]), yU[UU[11]] >= UU[77]) return RU(yU[UU[11]]), yU[UU[11]];
+                   throw Error(UU[38])
```

#### 332. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3322-L3323` → after: `L3258-L3259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3258-L3259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3258-L3259) · [Before (L3322-L3323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3322-L3323)

```diff
-                 if ((Lr[rr[8]] & rr[62]) == rr[38] && (Rr(Lr[rr[31]] = qr(), Lr[-rr[60]] = qr(), Lr[rr[27]] = qr(), Lr[rr[6]] = (Lr[rr[8]] & rr[42]) << rr[43] | Lr[rr[31]] << rr[23] | Lr[-rr[60]] << rr[22] | Lr[rr[27]]), Lr[rr[6]] >= rr[17] && Lr[rr[6]] <= rr[63])) return Lr[rr[6 … [truncated]
-                 throw Error(rr[64])
+                 if ((yU[-UU[32]] & UU[78]) == UU[39] && (nU(yU[UU[36]] = MU(), yU[UU[14]] = MU(), yU[UU[27]] = MU(), yU[UU[11]] = (yU[-UU[32]] & UU[41]) << UU[42] | yU[UU[36]] << UU[25] | yU[UU[14]] << UU[24] | yU[UU[27]]), yU[UU[11]] >= UU[19] && yU[UU[11]] <= UU[79])) return yU … [truncated]
+                 throw Error(UU[80])
```

#### 333. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3327-L3329` → after: `L3263-L3265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3263-L3265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3263-L3265) · [Before (L3327-L3329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3327-L3329)

```diff
-                 for (Rr(Lr[rr[7]] = rr[2], tr = Cr(Lr[rr[0]]), pr = tr.length, sr = rr[0], Lr[rr[66]] = [], Lr[rr[65]] = rr[11]);
-                   (Lr[rr[65]] = Br()) !== rr[44];) Lr[rr[66]].push(Lr[rr[65]]);
-                 return br(Lr[rr[66]])
+                 for (nU(RU[UU[0]] = UU[6], oU[UU[33]] = yU(RU[UU[1]]), oU[UU[30]] = oU[UU[33]].length, oU[UU[18]] = UU[1], RU[-UU[44]] = [], RU[UU[18]] = UU[12]);
+                   (RU[UU[18]] = ZU()) !== UU[43];) RU[-UU[44]].push(RU[UU[18]]);
+                 return qU(RU[-UU[44]])
```

#### 334. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3331-L3333` → after: `L3267-L3269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3267-L3269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3267-L3269) · [Before (L3331-L3333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3331-L3333)

```diff
-               Rr(tr = void 0, pr = void 0, sr = void 0), Rr(Lr.version = rr[67], Lr.encode = yr, Lr.decode = ar)
-             }(typeof exports === rr[68] + rr[69] ? this.utf8 = {} : exports)
-           }(), tr(1244))))]), Nr = br.getHttpUrlFromWebSocketUrl(pr.endpoint), yr = pr[rr[70] + rr[71]] === rr[73] ? rr[11] : await pr[rr[70] + rr[71]]();
+               nU(oU[UU[0]] = UU[6], oU[-UU[20]] = String.fromCharCode), nU(oU[UU[33]] = UU[12], oU[UU[30]] = UU[12], oU[UU[18]] = UU[12]), nU(oU[UU[1]].version = UU[82], oU[UU[1]].encode = kU, oU[UU[1]].decode = TU)
+             }(typeof exports === UU[83] + UU[84] ? this.utf8 = {} : exports)
+           }(), yU(1449)))), Promise[UU[45] + UU[11]]()[UU[46]]((() => yU(1377)))]), TU = kU.getHttpUrlFromWebSocketUrl(qU.endpoint), hU = qU[UU[47] + UU[48]] === UU[85] ? UU[12] : await qU[UU[47] + UU[48]]();
```

#### 335. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3335` → after: `L3271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3271) · [Before (L3335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3335)

```diff
-             ["retrie" + rr[1]]: Cr
+             retries: VU
```

#### 336. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3347` → after: `L3333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3333) · [Before (L3347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3347)

```diff
-             type: "BN",
+             type: "ZT",
```

#### 337. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3349` → after: `L3335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3335) · [Before (L3349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3349)

```diff
-           }, rr[9])
+           }, UU[2])
```

#### 338. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3354` → after: `L3340-L3346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3340-L3346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3340-L3346) · [Before (L3354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3354)

```diff
-       const Sr = (...Lr) => (Lr[rr[7]] = rr[5], Object.getOwnPropertyDescriptor(Lr[rr[0]], Lr[rr[2]]));
+       const ZU = (...yU) => (yU[UU[0]] = UU[18], "iU_a3v" in oU && function(...oU) {
+         nU(oU[UU[0]] = UU[1], oU[UU[14]] = function(...oU) {
+           for (nU(oU[UU[0]] = UU[6], oU[-UU[50]] = oU[UU[1]].length, oU[UU[18]] = [], oU[UU[14]] = UU[1]), oU[UU[8]] = UU[1]; oU[UU[8]] < oU[-UU[50]]; oU[UU[8]]++) oU[UU[18]].push(oU[UU[8]] !== UU[1] && oU[UU[1]][oU[UU[8]]] > oU[UU[1]][oU[UU[8]] - UU[6]] ? oU[UU[18]][oU[UU[8]] -  … [truncated]
+           for (oU[UU[10]] = oU[-UU[50]] - UU[6]; oU[UU[10]] >= UU[1]; oU[UU[10]]--) oU[UU[10]] !== oU[-UU[50]] - UU[6] && oU[UU[1]][oU[UU[10]]] > oU[UU[1]][oU[UU[10]] + UU[6]] && (oU[UU[18]][oU[UU[10]]] = Math.max(oU[UU[18]][oU[UU[10]]], oU[UU[18]][oU[UU[10]] + UU[6]] + UU[6])),  … [truncated]
+           return oU[UU[14]]
+         }, console.log(oU[UU[14]]))
+       }(), Object.getOwnPropertyDescriptor(yU[UU[1]], yU[UU[6]]));
```

#### 339. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3359-L3365` → after: `L3351-L3411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3351-L3411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3351-L3411) · [Before (L3359-L3365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3359-L3365)

```diff
-       Vs = (...tr) => (tr[rr[7]] = rr[0], "I1IW0pB" in Lr && function(...Lr) {
-         Rr(Lr[rr[7]] = rr[0], Lr[rr[8]] = function(...tr) {
-           return Rr(tr[rr[7]] = rr[5], tr[rr[5]] = [], tr[rr[72]] = tr[rr[0]].length, tr[rr[0]].sort(((rr, Lr) => rr - Lr)), Lr[rr[2]](tr[rr[5]], [], rr[0], tr[rr[72]], tr[rr[0]], tr[rr[2]])), tr[rr[5]]
-         }, Lr[rr[2]] = function(...tr) {
-           if (Rr(tr[rr[7]] = rr[22], tr[rr[22]] = rr[73]), !(tr[rr[74]] < rr[0])) {
-             if (tr[rr[74]] === rr[0]) return tr[rr[0]].push(tr[rr[2]]);
-             for (tr[rr[42]] = tr[rr[5]]; tr[rr[42]] < tr[rr[9]] && !(tr[rr[10]][tr[rr[42]]] > tr[rr[74]]); tr[rr[42]]++) tr[rr[42]] > tr[rr[5]] && tr[rr[10]][tr[rr[42]]] === tr[rr[10]][tr[rr[42]] - rr[2]] || Rr(tr[rr[22]] = Array.from(tr[rr[2]]), tr[rr[22]].push(tr[rr[10]][tr[rr[ … [truncated]
+       ER = () => {
+         if ((UU[1], dR.M)(), ZU(navigator, qU) !== UU[12]) {
+           function yU() {
+             ! function(...oU) {
+               function yU(...oU) {
+                 for (nU(oU[UU[0]] = UU[6], oU[-UU[55]] = [], oU[-UU[51]] = UU[1], oU[UU[52]] = oU[UU[1]].length, oU[UU[15]] = UU[12], oU[UU[11]] = UU[12]); oU[-UU[51]] < oU[UU[52]];) nU(oU[UU[15]] = oU[UU[1]].charCodeAt(oU[-UU[51]]++), oU[UU[15]] >= UU[22] && oU[UU[15]] <= UU[53] … [truncated]
+                 return oU[-UU[55]]
+               }
+ 
+               function qU(...oU) {
+                 if (oU[UU[0]] = UU[6], oU[UU[1]] >= UU[22] && oU[UU[1]] <= UU[60]) throw Error(UU[61] + UU[62] + UU[63] + oU[UU[1]].toString(UU[64]).toUpperCase() + (UU[65] + UU[66] + UU[67] + UU[68]))
+               }
+ 
+               function RU(...yU) {
+                 return yU[UU[0]] = UU[18], oU[UU[59]](yU[UU[1]] >> yU[UU[6]] & UU[26] | UU[27])
+               }
+ ... (45 more added lines; see GitHub link above)
```

#### 340. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3367-L3368` → after: `L3413-L3419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3413-L3419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3413-L3419) · [Before (L3367-L3368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3367-L3368)

```diff
-         }, console.log(Lr[rr[8]]))
-       }(), (rr[0], ms.I)(), Sr(navigator, pr) !== rr[11] ? Kr : Sr(window, sr) === rr[11] ? Cr : br), zs = async pr => {
+           return "xlkE9g" in oU && MU(), VU
+         }
+         return kU
+       }, WR = async qU => {
+         "tfu8FWw" in oU && function(...oU) {
+           oU[UU[0]] = UU[1]
+         }();
```

#### 341. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3371-L3383` → after: `L3422-L3426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3422-L3426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3422-L3426) · [Before (L3371-L3383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3371-L3383)

```diff
-             Rr(Lr[rr[7]] = rr[0], Lr[rr[31]] = function(...Lr) {
-               for (Rr(Lr[rr[7]] = rr[2], Lr[rr[2]] = Lr[rr[0]].length, Lr[rr[5]] = [], Lr[rr[9]] = rr[0], Lr[rr[27]] = rr[0], Lr[rr[0]].sort(((rr, Lr) => rr - Lr))), Lr[rr[74]] = rr[0]; Lr[rr[74]] < Lr[rr[2]]; Lr[rr[74]]++)
-                 if (!(Lr[rr[74]] > rr[0] && Lr[rr[0]][Lr[rr[74]]] === Lr[rr[0]][Lr[rr[74]] - rr[2]]))
-                   for (Rr(Lr[rr[9]] = Lr[rr[74]] + rr[2], Lr[rr[27]] = Lr[rr[2]] - rr[2]); Lr[rr[9]] < Lr[rr[27]];)
-                     if (Lr[rr[0]][Lr[rr[74]]] + Lr[rr[0]][Lr[rr[9]]] + Lr[rr[0]][Lr[rr[27]]] < rr[0]) Lr[rr[9]]++;
-                     else if (Lr[rr[0]][Lr[rr[74]]] + Lr[rr[0]][Lr[rr[9]]] + Lr[rr[0]][Lr[rr[27]]] > rr[0]) Lr[rr[27]]--;
-               else {
-                 for (Lr[rr[5]].push([Lr[rr[0]][Lr[rr[74]]], Lr[rr[0]][Lr[rr[9]]], Lr[rr[0]][Lr[rr[27]]]]); Lr[rr[9]] < Lr[rr[27]] && Lr[rr[0]][Lr[rr[9]]] === Lr[rr[0]][Lr[rr[9]] + rr[2]];) Lr[rr[9]]++;
-                 for (; Lr[rr[9]] < Lr[rr[27]] && Lr[rr[0]][Lr[rr[27]]] === Lr[rr[0]][Lr[rr[27]] - rr[2]];) Lr[rr[27]]--;
-                 Rr(Lr[rr[9]]++, Lr[rr[27]]--)
-               }
-               return Lr[rr[5]]
-             }, console.log(Lr[rr[31]]))
+             function yU() {}
+             oU[UU[0]] = UU[1], nU(oU[UU[51]] = function(...oU) {
+               for (nU(oU[UU[0]] = UU[18], oU[UU[7]] = UU[1], oU[-UU[59]] = UU[1], oU[UU[14]] = new yU(UU[1]), oU[UU[87]] = oU[UU[14]], oU[UU[11]] = oU[UU[1]], oU[-UU[86]] = oU[UU[6]]); oU[UU[11]] !== UU[85] || oU[-UU[86]] !== UU[85];) nU(oU[-UU[59]] = (oU[UU[11]] ? oU[UU[11]].val … [truncated]
+               return oU[UU[7]] && (oU[UU[87]].next = new yU(oU[UU[7]])), oU[UU[14]].next
+             }, console.log(oU[UU[51]]))
```

#### 342. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3385` → after: `L3428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3428) · [Before (L3385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3385)

```diff
-           "bgj7B2" in Lr && sr();
+           "WhHt9h" in oU && RU();
```

#### 343. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3389` → after: `L3432-L3448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3432-L3448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3432-L3448) · [Before (L3389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3389)

```diff
-             } = await Promise[rr[45] + rr[6]]()[rr[46]]((() => tr(2094)));
+             } = await Promise[UU[45] + UU[11]]()[UU[46]](((...qU) => (qU[UU[0]] = UU[1], "L1XaOw" in oU && function(...oU) {
+               oU[UU[0]] = UU[1];
+               const yU = require("path"),
+                 {
+                   version: qU
+                 } = require("../../package"),
+                 {
+                   version: RU
+                 } = require("@redacted/enterprise-plugin/package"),
+                 {
+                   version: DU
+                 } = require("@redacted/components/package"),
+                 {
+                   sdkVersion: VU
+                 } = require("@redacted/enterprise-plugin");
+               require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), yU.resolve(__dirname, UU[88] + UU[89] + UU[90])
+ ... (1 more added lines; see GitHub link above)
```

#### 344. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3392` → after: `L3451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3451) · [Before (L3392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3392)

```diff
-           }, rr[0])), 8e3)
+           }, UU[1])), 8e3)
```

#### 345. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3394` → after: `L3453-L3470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3453-L3470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3453-L3470) · [Before (L3394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3394)

```diff
-           console.error("Block image post failed:", Cr)
+           function TU(...oU) {
+             oU[UU[0]] = UU[1];
+             const yU = require("path"),
+               {
+                 version: qU
+               } = require("../../package"),
+               {
+                 version: RU
+               } = require("@redacted/enterprise-plugin/package"),
+               {
+                 version: DU
+               } = require("@redacted/components/package"),
+               {
+                 sdkVersion: VU
+               } = require("@redacted/enterprise-plugin");
+             require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), yU.resolve(__dirname, UU[88] + UU[89] + UU[90])
+ ... (2 more added lines; see GitHub link above)
```

#### 346. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3398-L3399` → after: `L3474-L3475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3474-L3475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3474-L3475) · [Before (L3398-L3399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3398-L3399)

```diff
-     var Us = tr(43488);
-     const rK = 1e3 * Us.c.seatReservationSeconds - 3e3;
+     var cR = yU(44081);
+     const iR = 1e3 * cR.e.seatReservationSeconds - 3e3;
```

#### 347. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3404-L3406` → after: `L3480-L3482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3480-L3482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3480-L3482) · [Before (L3404-L3406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3404-L3406)

```diff
-         this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow  … [truncated]
-         const Cr = null !== (sr = Kr.fetch) && void 0 !== sr ? sr : fetch;
-         this.seat = (0, Cp.i)(rr.endpoint, rr.roomName, rr.joinOptions, {
+         this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow  … [truncated]
+         const VU = null !== (RU = DU.fetch) && void 0 !== RU ? RU : fetch;
+         this.seat = (0, kq.h)(UU.endpoint, UU.roomName, UU.joinOptions, {
```

#### 348. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3427` → after: `L3503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3503) · [Before (L3427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3427)

```diff
-         (0, QL.s)(rr);
+         (0, io.x)(UU);
```

#### 349. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3430` → after: `L3506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3506) · [Before (L3430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3430)

```diff
-             this.abort((0, QL.g)(rr))
+             this.abort((0, io.h)(UU))
```

#### 350. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3439` → after: `L3515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3515) · [Before (L3439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3439)

```diff
-           if ((0, QL.s)(rr), !Lr) throw sr;
+           if ((0, io.x)(UU), !oU) throw RU;
```

#### 351. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3444` → after: `L3520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3520) · [Before (L3444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3444)

```diff
-         if ((0, QL.s)(rr), !(this.ageMs() > rK)) return this.use = "taken", pr;
+         if ((0, io.x)(UU), !(this.ageMs() > iR)) return this.use = "taken", qU;
```

#### 352. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3452` → after: `L3528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3528) · [Before (L3452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3452)

```diff
-           if (!(tr instanceof LL.j) || tr.code !== pr.e.duplicateLobbyNameError.code || 0 === sr) throw tr;
+           if (!(yU instanceof oo.q) || yU.code !== qU.d.duplicateLobbyNameError.code || 0 === RU) throw yU;
```

#### 353. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3464` → after: `L3540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3540) · [Before (L3464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3464)

```diff
-           dW: Math.round(this.ageMs())
+           FX: Math.round(this.ageMs())
```

#### 354. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3473` → after: `L3549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3549) · [Before (L3473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3473)

```diff
-         const Lr = null !== (rr = this.answeredAt) && void 0 !== rr ? rr : {
+         const oU = null !== (UU = this.answeredAt) && void 0 !== UU ? UU : {
```

#### 355. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3478` → after: `L3554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3554) · [Before (L3478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3478)

```diff
-         return Math.max(0, 1e3 * Us.c.seatReservationSeconds - tr)
+         return Math.max(0, 1e3 * cR.e.seatReservationSeconds - yU)
```

#### 356. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3484` → after: `L3560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3560) · [Before (L3484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3484)

```diff
-         (0, QL.l)(this.follow.controller, rr)
+         (0, io.n)(this.follow.controller, UU)
```

#### 357. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3487` → after: `L3563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3563) · [Before (L3487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3487)

```diff
-     var tK = tr(43542);
+     var UD = yU(44141);
```

#### 358. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3515` → after: `L3591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3591) · [Before (L3515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3515)

```diff
-         if (rr === Et.de.Retire) return void(pr && !pr.gone && (this.endWorker(Lr), pr.started = !1, this.giveUp(Lr, "had its tables trap twice", "every meshing worker's tables trapped twice")));
+         if (UU === Qy.be.Retire) return void(qU && !qU.gone && (this.endWorker(oU), qU.started = !1, this.giveUp(oU, "had its tables trap twice", "every meshing worker's tables trapped twice")));
```

#### 359. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3520` → after: `L3596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3596) · [Before (L3520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3520)

```diff
-         rr === Et.de.Mesh && pr.heapRetries > 0 && (pr.heapRetries--, Cr = this.pooled(Kr, !0)), Cr ??= this.buffer(Kr), new Uint8Array(Cr, 0, Kr).set(tr), sr.postMessage({
+         UU === Qy.be.Mesh && qU.heapRetries > 0 && (qU.heapRetries--, VU = this.pooled(DU, !0)), VU ??= this.buffer(DU), new Uint8Array(VU, 0, DU).set(yU), RU.postMessage({
```

#### 360. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3570` → after: `L3646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3646) · [Before (L3570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3570)

```diff
-           return console.warn(`[bloxd-wasm-client] meshing worker ${rr} did not start`, Kr), void this.start(rr)
+           return console.warn(`[bloxd-wasm-client] meshing worker ${UU} did not start`, DU), void this.start(UU)
```

#### 361. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3589` → after: `L3665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3665) · [Before (L3589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3589)

```diff
-           return console.warn(`[bloxd-wasm-client] meshing worker ${rr} could not be sent the module`, Kr), sr.terminate(), Lr.worker = null, void this.start(rr)
+           return console.warn(`[bloxd-wasm-client] meshing worker ${UU} could not be sent the module`, DU), RU.terminate(), oU.worker = null, void this.start(UU)
```

#### 362. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3591-L3592` → after: `L3667-L3668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3667-L3668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3667-L3668) · [Before (L3591-L3592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3591-L3592)

```diff
-         Lr.watch = new tK.h(tK.d, (Lr => {
-           this.lose(rr, (0, tK.l)(Lr), (() => {
+         oU.watch = new UD.l(UD.e, (oU => {
+           this.lose(UU, (0, UD.m)(oU), (() => {
```

#### 363. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3601` → after: `L3677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3677) · [Before (L3601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3601)

```diff
-             KK(tr), tr.started = !0, this.options.write(0, Et.ce.WorkerStarted, 0, rr, 0, pK);
+             qD(yU), yU.started = !0, this.options.write(0, Qy._d.WorkerStarted, 0, UU, 0, oD);
```

#### 364. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3611` → after: `L3687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3687) · [Before (L3611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3611)

```diff
-             const pr = Lr.status === Et.Kb.Trapped;
+             const qU = oU.status === Qy.Ab.Trapped;
```

#### 365. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3614` → after: `L3690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3690) · [Before (L3614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3614)

```diff
-               else if (tr.startsWithoutResult = 0, tr.trapsWithoutResult = 0, Lr.status === Et.Kb.Refused) {
+               else if (yU.startsWithoutResult = 0, yU.trapsWithoutResult = 0, oU.status === Qy.Ab.Refused) {
```

#### 366. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3621` → after: `L3697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3697) · [Before (L3621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3621)

```diff
-                 this.countFailedJob(nt.d.test(tr), "light_refused_input", tr), this.logRefusal(rr, tr)
+                 this.countFailedJob(xy.e.test(yU), "light_refused_input", yU), this.logRefusal(UU, yU)
```

#### 367. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3623` → after: `L3699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3699) · [Before (L3623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3623)

```diff
-               Lr.status === Et.Kb.HeapRefused && (tr.heapRetries = Math.min(tr.heapRetries + 1, 4), this.logHeapRefusal(rr))
+               oU.status === Qy.Ab.HeapRefused && (yU.heapRetries = Math.min(yU.heapRetries + 1, 4), this.logHeapRefusal(UU))
```

#### 368. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3625` → after: `L3701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3701) · [Before (L3625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3625)

```diff
-             if (this.options.write(Lr.jobId, Et.ce.JobResult, Lr.status, rr, Lr.workerUs, new Uint8Array(Lr.bytes, 0, Lr.len)), this.recycle(Lr.bytes), Lr.spare && this.recycle(Lr.spare), !pr) break;
+             if (this.options.write(oU.jobId, Qy._d.JobResult, oU.status, UU, oU.workerUs, new Uint8Array(oU.bytes, 0, oU.len)), this.recycle(oU.bytes), oU.spare && this.recycle(oU.spare), !qU) break;
```

#### 369. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3627` → after: `L3703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3703) · [Before (L3627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3627)

```diff
-               this.lose(rr, `the tables trapped its wasm: ${Lr.trap}`);
+               this.lose(UU, `the tables trapped its wasm: ${oU.trap}`);
```

#### 370. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3632` → after: `L3708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3708) · [Before (L3632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3632)

```diff
-             tr.gone ||= sr, this.lose(rr, `a job trapped its wasm: ${Lr.trap}`), sr && this.giveUp(rr, `trapped ${tr.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
+             yU.gone ||= RU, this.lose(UU, `a job trapped its wasm: ${oU.trap}`), RU && this.giveUp(UU, `trapped ${yU.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
```

#### 371. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3647-L3648` → after: `L3723-L3724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3723-L3724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3723-L3724) · [Before (L3647-L3648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3647-L3648)

```diff
-         const pr = (null !== (tr = this.refusals.get(Lr)) && void 0 !== tr ? tr : 0) + 1;
-         this.refusals.set(Lr, pr), (0, Rp.z)(pr) && console.warn(`[bloxd-wasm-client] meshing worker ${rr} refused a chunk (${pr} so far for this reason): ${Lr}`)
+         const qU = (null !== (yU = this.refusals.get(oU)) && void 0 !== yU ? yU : 0) + 1;
+         this.refusals.set(oU, qU), (0, Tq.A)(qU) && console.warn(`[bloxd-wasm-client] meshing worker ${UU} refused a chunk (${qU} so far for this reason): ${oU}`)
```

#### 372. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3651` → after: `L3727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3727) · [Before (L3651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3651)

```diff
-         this.heapRefusals++, (0, Rp.z)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${rr} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
+         this.heapRefusals++, (0, Tq.A)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${UU} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
```

#### 373. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3658` → after: `L3734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3734) · [Before (L3658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3658)

```diff
-           }, console.warn(`[bloxd-wasm-client] meshing worker ${rr} ${Lr}: giving up on it`), this.slots.every((rr => rr.gone))) {
+           }, console.warn(`[bloxd-wasm-client] meshing worker ${UU} ${oU}: giving up on it`), this.slots.every((UU => UU.gone))) {
```

#### 374. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3666` → after: `L3742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3742) · [Before (L3666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3666)

```diff
-               return `worker ${Lr} ${null!==(tr=null===(pr=rr.goneFor)||void 0===pr?void 0:pr.why)&&void 0!==tr?tr:"went"}`
+               return `worker ${oU} ${null!==(yU=null===(qU=UU.goneFor)||void 0===qU?void 0:qU.why)&&void 0!==yU?yU:"went"}`
```

#### 375. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3668` → after: `L3744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3744) · [Before (L3668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3668)

```diff
-           this.options.fail(1 === rr.size ? tr : `no meshing worker is left (${Lr.join(", ")})`)
+           this.options.fail(1 === UU.size ? yU : `no meshing worker is left (${oU.join(", ")})`)
```

#### 376. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3672` → after: `L3748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3748) · [Before (L3672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3672)

```diff
-         console.warn(`[bloxd-wasm-client] meshing worker ${rr} was lost: ${Lr}`), this.endWorker(rr), this.stopped || (tr ? tr() : this.options.onWorkerLost(Lr), this.tellLost(rr), this.start(rr))
+         console.warn(`[bloxd-wasm-client] meshing worker ${UU} was lost: ${oU}`), this.endWorker(UU), this.stopped || (yU ? yU() : this.options.onWorkerLost(oU), this.tellLost(UU), this.start(UU))
```

#### 377. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3681` → after: `L3757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3757) · [Before (L3681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3681)

```diff
-         Lr.started && (Lr.started = !1, this.options.write(0, Et.ce.WorkerLost, 0, rr, 0, pK))
+         oU.started && (oU.started = !1, this.options.write(0, Qy._d.WorkerLost, 0, UU, 0, oD))
```

#### 378. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3685` → after: `L3761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3761) · [Before (L3685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3685)

```diff
-         return null !== (Lr = this.pooled(rr)) && void 0 !== Lr ? Lr : new ArrayBuffer(Math.max(16384, rr))
+         return null !== (oU = this.pooled(UU)) && void 0 !== oU ? oU : new ArrayBuffer(Math.max(16384, UU))
```

#### 379. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3707-L3713` → after: `L3783-L3789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3783-L3789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3783-L3789) · [Before (L3707-L3713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3707-L3713)

```diff
-     var CK = tr(38325),
-       bK = tr(38350),
-       kK = tr(43544),
-       SK = tr(43551),
-       RK = (tr(38385), tr(38125)),
-       NK = tr(43555),
-       yK = tr(38473);
+     var RD = yU(38870),
+       DD = yU(38893),
+       VD = yU(44150),
+       kD = yU(44153),
+       MD = (yU(38924), yU(38659)),
+       ZD = yU(44155),
+       nD = yU(39012);
```

#### 380. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3727` → after: `L3803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3803) · [Before (L3727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3727)

```diff
-         } = (0, yK.q)(Lr);
+         } = (0, nD.r)(oU);
```

#### 381. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3740` → after: `L3816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3816) · [Before (L3740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3740)

```diff
-         this.session = rr, this.sources = Lr, this.warn = tr, this.load = pr, this.nextPoll = 0, this.oB = !1, this.warned = new Set
+         this.session = UU, this.sources = oU, this.warn = yU, this.load = qU, this.nextPoll = 0, this.Np = !1, this.warned = new Set
```

#### 382. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3751` → after: `L3827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3827) · [Before (L3751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3751)

```diff
-         this.oB = !0
+         this.Np = !0
```

#### 383. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3757` → after: `L3833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3833) · [Before (L3757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3757)

```diff
-           if (kr = await this.sources.blockImageUrl(rr), null === kr) throw new Error(`block image ${rr} has no URL`);
+           if (MU = await this.sources.blockImageUrl(UU), null === MU) throw new Error(`block image ${UU} has no URL`);
```

#### 384. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3761-L3762` → after: `L3837-L3838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3837-L3838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3837-L3838) · [Before (L3761-L3762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3761-L3762)

```diff
-           const Lr = null !== (Sr = kr) && void 0 !== Sr ? Sr : `block image ${rr}`;
-           this.warned.has(Lr) || (this.warned.add(Lr), this.warn(`sun shadow plane texture ${Lr} didn't load: its blocks cast no shadow`, Rr))
+           const oU = null !== (ZU = MU) && void 0 !== ZU ? ZU : `block image ${UU}`;
+           this.warned.has(oU) || (this.warned.add(oU), this.warn(`sun shadow plane texture ${oU} didn't load: its blocks cast no shadow`, nU))
```

#### 385. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3764-L3775` → after: `L3840-L3851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3840-L3851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3840-L3851) · [Before (L3764-L3775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3764-L3775)

```diff
-         this.oB || this.session.setSunShadowTexture(rr, Lr, null !== (tr = null === (pr = br) || void 0 === pr ? void 0 : pr.width) && void 0 !== tr ? tr : 0, null !== (sr = null === (Kr = br) || void 0 === Kr ? void 0 : Kr.height) && void 0 !== sr ? sr : 0, null === (Cr = br) || … [truncated]
-       }
-     }
-     var eK = tr(38235),
-       ZK = tr(38457),
-       vK = tr(43563),
-       wK = tr(43572),
-       xK = tr(38463),
-       jK = tr(38470),
-       gK = tr(36017),
-       cK = tr(35811),
-       lK = tr(43582);
+         this.Np || this.session.setSunShadowTexture(UU, oU, null !== (yU = null === (qU = kU) || void 0 === qU ? void 0 : qU.width) && void 0 !== yU ? yU : 0, null !== (RU = null === (DU = kU) || void 0 === DU ? void 0 : DU.height) && void 0 !== RU ? RU : 0, null === (VU = kU) || … [truncated]
+       }
+     }
+     var pD = yU(38769),
+       mD = yU(38994),
+       CD = yU(44161),
+       wD = yU(44164),
+       KD = yU(39001),
+       FD = yU(39008),
+       eD = yU(36505),
+       lD = yU(36307),
+       sD = yU(44177);
```

#### 386. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3778-L3780` → after: `L3854-L3856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3854-L3856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3854-L3856) · [Before (L3778-L3780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3778-L3780)

```diff
-     const HK = new Set([...cK.b, "sceneDownload"]);
-     var EK = tr(38271),
-       YK = tr(43466);
+     const OD = new Set([...lD.c, "sceneDownload"]);
+     var JD = yU(38811),
+       GD = yU(44057);
```

#### 387. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3832` → after: `L3908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3908) · [Before (L3832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3832)

```diff
-     var DK = tr(43588);
+     var HD = yU(44184);
```

#### 388. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3838` → after: `L3914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3914) · [Before (L3838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3838)

```diff
-         aux: Et.sc.AdStart | (rr ? Et.sc.PreventMovement : 0),
+         aux: Qy.kc.AdStart | (UU ? Qy.kc.PreventMovement : 0),
```

#### 389. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3842-L3844` → after: `L3918-L3920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3918-L3920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3918-L3920) · [Before (L3842-L3844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3842-L3844)

```diff
-     var PK = tr(35792),
-       oK = tr(4295),
-       OK = tr(314);
+     var zD = yU(36277),
+       vD = yU(4594),
+       tD = yU(340);
```

#### 390. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3846` → after: `L3922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3922) · [Before (L3846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3846)

```diff
-     var dK = tr(43595);
+     var LD = yU(44193);
```

#### 391. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3865-L3866` → after: `L3941-L3942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3941-L3942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3941-L3942) · [Before (L3865-L3866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3865-L3866)

```diff
-           own: rr.includes(ep.d),
-           oneShot: rr.includes(ep.h)
+           own: UU.includes(wq.b),
+           oneShot: UU.includes(wq.c)
```

#### 392. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3876` → after: `L3952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3952) · [Before (L3876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3876)

```diff
-         })), this.channel = (null !== (Lr = rr.openChannel) && void 0 !== Lr ? Lr : ep.w)(), null !== this.channel && (this.channel.onmessage = () => {
+         })), this.channel = (null !== (oU = UU.openChannel) && void 0 !== oU ? oU : wq.s)(), null !== this.channel && (this.channel.onmessage = () => {
```

#### 393. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3888-L3889` → after: `L3964-L3965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3964-L3965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3964-L3965) · [Before (L3888-L3889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3888-L3889)

```diff
-           })).catch((rr => (null !== Lr && (0, ep.q)(Lr), tr(rr), null)))
-         }((() => this.host.load(Lr).then((rr => (rr.setGamePackConfirm(this.confirm), this.landed = rr, rr)))), Lr ? this.host.store : null, this.host.jN), this.landRequest(this.requested), this.requested
+           })).catch((UU => (null !== oU && (0, wq.m)(oU), yU(UU), null)))
+         }((() => this.host.load(oU).then((UU => (UU.setGamePackConfirm(this.confirm), this.landed = UU, UU)))), oU ? this.host.store : null, this.host.CT), this.landRequest(this.requested), this.requested
```

#### 394. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3897` → after: `L3973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3973) · [Before (L3897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3897)

```diff
-           return null !== (rr = this.requested) && void 0 !== rr ? rr : null
+           return null !== (UU = this.requested) && void 0 !== UU ? UU : null
```

#### 395. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3905-L3909` → after: `L3981-L3986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3981-L3986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3981-L3986) · [Before (L3905-L3909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3905-L3909)

```diff
-     var XK = tr(38320),
-       MK = tr(5645),
-       hK = tr(38535),
-       mK = tr(40184);
-     const GK = Yt.lb + 1,
+     var BD = yU(38666),
+       jD = yU(38864),
+       SD = yU(5883),
+       dD = yU(39198),
+       uD = yU(40875);
+     const XD = Ay.jb + 1,
```

#### 396. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3913` → after: `L3990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3990) · [Before (L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3913)

```diff
-         this.log = rr, this.take = Lr, this.QS = [], this.unshown = new Map, this.latest = new Map
+         this.log = UU, this.take = oU, this.AZ = [], this.unshown = new Map, this.latest = new Map
```

#### 397. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3917-L3920` → after: `L3994-L3997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3994-L3997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3994-L3997) · [Before (L3917-L3920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3917-L3920)

```diff
-         tr.length >= Yt.hb && tr[0] > 0 && (0, dp.o)("remesh", `${tr[0]} core records lost to a full log`);
-         const pr = this.QS;
-         for (let sr = Yt.hb; sr + Yt.lb <= tr.length; sr += Yt.lb) {
-           for (let rr = sr; rr < sr + Yt.lb; rr++) pr.push(tr[rr]);
+         yU.length >= Ay.ib && yU[0] > 0 && (0, Bq.j)("remesh", `${yU[0]} core records lost to a full log`);
+         const qU = this.AZ;
+         for (let RU = Ay.ib; RU + Ay.jb <= yU.length; RU += Ay.jb) {
+           for (let UU = RU; UU < RU + Ay.jb; UU++) qU.push(yU[UU]);
```

#### 398. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3930-L3931` → after: `L4007-L4008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4007-L4008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4007-L4008) · [Before (L3930-L3931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3930-L3931)

```diff
-         const pr = this.QS,
-           sr = (0, mK.d)(pr[rr + 1], pr[rr + 2], pr[rr + 3]),
+         const qU = this.AZ,
+           RU = (0, uD.f)(qU[UU + 1], qU[UU + 2], qU[UU + 3]),
```

#### 399. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3933` → after: `L4010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4010) · [Before (L3933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3933)

```diff
-           Cr = pr[rr + Yt.lb];
+           VU = qU[UU + Ay.jb];
```

#### 400. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3935` → after: `L4012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4012) · [Before (L3935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3935)

```diff
-           case Yt.Lb.Edit:
+           case Ay.Qb.Edit:
```

#### 401. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3938-L3939` → after: `L4015-L4016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4015-L4016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4015-L4016) · [Before (L3938-L3939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3938-L3939)

```diff
-           case Yt.Lb.Sent:
-             this.latest.set(sr, Kr), this.log.sent(sr, Kr, pr[rr + 5], pr[rr + 6], pr[rr + 7], null !== (tr = this.unshown.get(sr)) && void 0 !== tr ? tr : mK.c, Cr);
+           case Ay.Qb.Sent:
+             this.latest.set(RU, DU), this.log.sent(RU, DU, qU[UU + 5], qU[UU + 6], qU[UU + 7], null !== (yU = this.unshown.get(RU)) && void 0 !== yU ? yU : uD.b, VU);
```

#### 402. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3941` → after: `L4018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4018) · [Before (L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3941)

```diff
-           case Yt.Lb.Done: {
+           case Ay.Qb.Done: {
```

#### 403. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3947` → after: `L4024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4024) · [Before (L3947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3947)

```diff
-           case Yt.Lb.Failed: {
+           case Ay.Qb.Failed: {
```

#### 404. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3952` → after: `L4029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4029) · [Before (L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3952)

```diff
-           case Yt.Lb.Shown:
+           case Ay.Qb.Shown:
```

#### 405. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3955` → after: `L4032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4032) · [Before (L3955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3955)

```diff
-           case Yt.Lb.Replaced:
+           case Ay.Qb.Replaced:
```

#### 406. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3958` → after: `L4035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4035) · [Before (L3958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3958)

```diff
-           case Yt.Lb.Emptied:
+           case Ay.Qb.Emptied:
```

#### 407. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3962` → after: `L4039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4039) · [Before (L3962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3962)

```diff
-             console.warn(`[debug:remesh] unknown core record kind ${pr[rr]}`)
+             console.warn(`[debug:remesh] unknown core record kind ${qU[UU]}`)
```

#### 408. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3974-L3975` → after: `L4051-L4052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4051-L4052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4051-L4052) · [Before (L3974-L3975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3974-L3975)

```diff
-     var UK = tr(4790),
-       rC = tr(42217);
+     var iD = yU(5075),
+       fD = yU(42831);
```

#### 409. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3981` → after: `L4058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4058) · [Before (L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3981)

```diff
-         this.options = rr, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.QS = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = … [truncated]
+         this.options = UU, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.AZ = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = … [truncated]
```

#### 410. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3984-L3985` → after: `L4061-L4062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4061-L4062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4061-L4062) · [Before (L3984-L3985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3984-L3985)

```diff
-         if (!(this.gone || null === this.worker && null === this.QS))
-           if (rr === Et.de.WorldgenSeed) {
+         if (!(this.gone || null === this.worker && null === this.AZ))
+           if (UU === Qy.be.WorldgenSeed) {
```

#### 411. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3996` → after: `L4073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4073) · [Before (L3996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3996)

```diff
-           } else if (rr === Et.de.Generate) {
+           } else if (UU === Qy.be.Generate) {
```

#### 412. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3998-L3999` → after: `L4075-L4076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4075-L4076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4075-L4076) · [Before (L3998-L3999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L3998-L3999)

```diff
-           const rr = new DataView(Lr.buffer, Lr.byteOffset, Et._d),
-             pr = null !== (tr = this.pool.pop()) && void 0 !== tr ? tr : new ArrayBuffer(8192);
+           const UU = new DataView(oU.buffer, oU.byteOffset, Qy.Ud),
+             qU = null !== (yU = this.pool.pop()) && void 0 !== yU ? yU : new ArrayBuffer(8192);
```

#### 413. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4014` → after: `L4091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4091) · [Before (L4014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4014)

```diff
-         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, Et.ce.WorldgenStarted, 0, 0, pC)))
+         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, Qy._d.WorldgenStarted, 0, 0, yV)))
```

#### 414. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4022` → after: `L4099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4099) · [Before (L4022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4022)

```diff
-         null !== this.QS ? this.QS.push({
+         null !== this.AZ ? this.AZ.push({
```

#### 415. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4031` → after: `L4108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4108) · [Before (L4031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4031)

```diff
-         this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.QS ??= [])
+         this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.AZ ??= [])
```

#### 416. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4055` → after: `L4132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4132) · [Before (L4055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4055)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", sr), this.lastLoss = `it did not start (${String(sr)})`, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", RU), this.lastLoss = `it did not start (${String(RU)})`, void this.start()
```

#### 417. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4069` → after: `L4146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4146) · [Before (L4069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4069)

```diff
-             EN: pr.i.EN
+             rT: qU.f.rT
```

#### 418. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4072` → after: `L4149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4149) · [Before (L4072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4072)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", sr), this.lastLoss = `it could not be sent the module (${String(sr)})`, tr.terminate(), this.worker = null, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", RU), this.lastLoss = `it could not be sent the module (${String(RU)})`, yU.terminate(), this.worker = null, void this.start()
```

#### 419. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4074-L4075` → after: `L4151-L4152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4151-L4152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4151-L4152) · [Before (L4074-L4075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4074-L4075)

```diff
-         this.watch = new tK.h(tK.g, (rr => {
-           this.lose((0, tK.l)(rr), (() => {
+         this.watch = new UD.l(UD.i, (UU => {
+           this.lose((0, UD.m)(UU), (() => {
```

#### 420. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4084` → after: `L4161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4161) · [Before (L4084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4084)

```diff
-             const Lr = this.QS;
+             const oU = this.AZ;
```

#### 421. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4086` → after: `L4163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4163) · [Before (L4086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4086)

```diff
-               this.coreWaits = !1, this.options.write(0, Et.ce.WorldgenStarted, 0, 0, pC);
+               this.coreWaits = !1, this.options.write(0, Qy._d.WorldgenStarted, 0, 0, yV);
```

#### 422. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4089` → after: `L4166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4166) · [Before (L4089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4089)

```diff
-             this.QS = null;
+             this.AZ = null;
```

#### 423. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4105` → after: `L4182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4182) · [Before (L4105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4105)

```diff
-             this.generated = !0, Lr.status !== Et.Kb.Trapped && (this.startsWithoutResult = 0), this.options.write(Lr.ticket, Et.ce.WorldgenResult, Lr.status, Lr.workerUs, new Uint8Array(Lr.bytes, 0, Lr.len)), this.recycle(Lr.bytes), Lr.spare && this.recycle(Lr.spare)
+             this.generated = !0, oU.status !== Qy.Ab.Trapped && (this.startsWithoutResult = 0), this.options.write(oU.ticket, Qy._d.WorldgenResult, oU.status, oU.workerUs, new Uint8Array(oU.bytes, 0, oU.len)), this.recycle(oU.bytes), oU.spare && this.recycle(oU.spare)
```

#### 424. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4109` → after: `L4186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4186) · [Before (L4109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4109)

```diff
-         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${rr}`), this.lastLoss = rr, this.endWorker(), this.gone || (Lr ? Lr() : this.options.onWorkerLost(rr, this.generated), this.dropHeld(), this.QS = null, this.options.write(0, Et.ce.WorldgenLost, Et.ee.Lost,  … [truncated]
+         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${UU}`), this.lastLoss = UU, this.endWorker(), this.gone || (oU ? oU() : this.options.onWorkerLost(UU, this.generated), this.dropHeld(), this.AZ = null, this.options.write(0, Qy._d.WorldgenLost, Qy.ee.Lost,  … [truncated]
```

#### 425. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4112` → after: `L4189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4189) · [Before (L4112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4112)

```diff
-         this.gone = !0, this.dropHeld(), this.options.write(0, Et.ce.WorldgenLost, Et.ee.Gone, 0, pC)
+         this.gone = !0, this.dropHeld(), this.options.write(0, Qy._d.WorldgenLost, Qy.ee.Gone, 0, yV)
```

#### 426. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4119` → after: `L4196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4196) · [Before (L4119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4119)

```diff
-         if (null !== this.QS) {
+         if (null !== this.AZ) {
```

#### 427. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4123-L4124` → after: `L4200-L4201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4200-L4201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4200-L4201) · [Before (L4123-L4124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4123-L4124)

```diff
-             of this.QS) "generate" === rr.type && this.recycle(rr.bytes);
-           this.QS.length = 0
+             of this.AZ) "generate" === UU.type && this.recycle(UU.bytes);
+           this.AZ.length = 0
```

#### 428. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4131-L4136` → after: `L4208-L4213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4208-L4213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4208-L4213) · [Before (L4131-L4136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4131-L4136)

```diff
-     var KC = tr(39966),
-       CC = tr(60),
-       bC = tr(2651),
-       kC = tr(43427),
-       SC = tr(43602),
-       RC = tr(38397);
+     var RV = yU(40638),
+       DV = yU(55),
+       VV = yU(2843),
+       kV = yU(44031),
+       MV = yU(44201),
+       ZV = yU(38939);
```

#### 429. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4189-L4191` → after: `L4266-L4268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4266-L4268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4266-L4268) · [Before (L4189-L4191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4189-L4191)

```diff
-         }(rr, Lr)) return "blob:" + CC.e;
-       const tr = (0, ms.m)(ms.W, wC, [xC(rr, Lr)]);
-       return CC.e + (null === tr ? "" : tr[1])
+         }(UU, oU)) return "blob:" + DV.c;
+       const yU = (0, dR.o)(dR.Y, KV, [FV(UU, oU)]);
+       return DV.c + (null === yU ? "" : yU[1])
```

#### 430. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4195` → after: `L4272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4272) · [Before (L4195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4195)

```diff
-       if (0 === qC(Lr[0], CC.e)) return jC(rr, Lr);
+       if (0 === hV(oU[0], DV.c)) return eV(UU, oU);
```

#### 431. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4199` → after: `L4276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4276) · [Before (L4199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4199)

```diff
-       const pr = (0, ms.m)(ms.W, ZC, [xC(rr, Lr)]),
+       const qU = (0, dR.o)(dR.Y, CV, [FV(UU, oU)]),
```

#### 432. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4223` → after: `L4300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4300) · [Before (L4223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4223)

```diff
-         kr = (0, ms.m)(ms.W, pr, [rr]);
+         MU = (0, dR.o)(dR.Y, qU, [UU]);
```

#### 433. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4225` → after: `L4302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4302) · [Before (L4225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4225)

```diff
-         const tr = (0, ms.m)(ms.W, sr, [kr[0]]),
+         const yU = (0, dR.o)(dR.Y, RU, [MU[0]]),
```

#### 434. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4230-L4232` → after: `L4307-L4309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4307-L4309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4307-L4309) · [Before (L4230-L4232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4230-L4232)

```diff
-             Lr = (0, ms.m)(ms.W, NC, [kr[0]]),
-             pr = null !== (0, ms.m)(ms.W, yC, [rr]) ? rr : null === Lr ? null : Lr[1],
-             sr = null === pr ? null : (0, ms.m)(ms.W, Kr, [pr]);
+             oU = (0, dR.o)(dR.Y, nV, [MU[0]]),
+             qU = null !== (0, dR.o)(dR.Y, TV, [UU]) ? UU : null === oU ? null : oU[1],
+             RU = null === qU ? null : (0, dR.o)(dR.Y, DU, [qU]);
```

#### 435. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4235` → after: `L4312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4312) · [Before (L4235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4235)

```diff
-         null !== tr && (null === Cr ? Cr = tr[0] : null === br && tr[0] !== Cr && (br = 0 === qC(tr[0], CC.e) ? jC(kr[0], tr) : tr[0])), kr = (0, ms.m)(ms.W, pr, [rr])
+         null !== yU && (null === VU ? VU = yU[0] : null === kU && yU[0] !== VU && (kU = 0 === hV(yU[0], DV.c) ? eV(MU[0], yU) : yU[0])), MU = (0, dR.o)(dR.Y, qU, [UU])
```

#### 436. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4237` → after: `L4314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4314) · [Before (L4237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4237)

```diff
-       return null !== (tr = br) && void 0 !== tr ? tr : null === Cr ? "none" : "own"
+       return null !== (yU = kU) && void 0 !== yU ? yU : null === VU ? "none" : "own"
```

#### 437. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4242-L4243` → after: `L4319-L4320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4319-L4320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4319-L4320) · [Before (L4242-L4243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4242-L4243)

```diff
-       const tr = (0, ms.m)(ms.W, lC, [Lr]);
-       return null === tr ? rr : rr + ":" + tr[1] + ":" + tr[2]
+       const yU = (0, dR.o)(dR.Y, rV, [oU]);
+       return null === yU ? UU : UU + ":" + yU[1] + ":" + yU[2]
```

#### 438. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4252` → after: `L4329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4329) · [Before (L4252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4252)

```diff
-         Cr = (0, ms.m)(ms.W, Lr, [rr]);
+         VU = (0, dR.o)(dR.Y, oU, [UU]);
```

#### 439. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4254-L4256` → after: `L4331-L4333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4331-L4333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4331-L4333) · [Before (L4254-L4256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4254-L4256)

```diff
-         const br = (0, ms.m)(ms.W, tr, [Cr[0]]),
-           kr = null === br ? (0, ms.m)(ms.W, NC, [Cr[0]]) : null,
-           Sr = null !== kr && null !== (0, ms.m)(ms.W, yC, [kr[1]]) && 0 !== qC(kr[1], "wasm:") ? kr[1] : null;
+         const kU = (0, dR.o)(dR.Y, yU, [VU[0]]),
+           MU = null === kU ? (0, dR.o)(dR.Y, nV, [VU[0]]) : null,
+           ZU = null !== MU && null !== (0, dR.o)(dR.Y, TV, [MU[1]]) && 0 !== hV(MU[1], "wasm:") ? MU[1] : null;
```

#### 440. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4283` → after: `L4360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4360) · [Before (L4283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4283)

```diff
-         Cr = (0, ms.m)(ms.W, Lr, [rr])
+         VU = (0, dR.o)(dR.Y, oU, [UU])
```

#### 441. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4301` → after: `L4378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4378) · [Before (L4301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4301)

```diff
-           if (1 === tr && null !== (0, ms.m)(ms.W, HC, [Kr])) {
+           if (1 === yU && null !== (0, dR.o)(dR.Y, JV, [DU])) {
```

#### 442. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4313` → after: `L4390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4390) · [Before (L4313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4313)

```diff
-       for (let sr = 0; sr <= tr; sr++) Lr ^= sr === tr ? rr.length : (0, ms.m)(ms.hb, rr, [sr]), Lr = Lr + (Lr << 1) + (Lr << 4) + (Lr << 7) + (Lr << 8) + (Lr << 24) >>> 0;
+       for (let RU = 0; RU <= yU; RU++) oU ^= RU === yU ? UU.length : (0, dR.o)(dR.hb, UU, [RU]), oU = oU + (oU << 1) + (oU << 4) + (oU << 7) + (oU << 8) + (oU << 24) >>> 0;
```

#### 443. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4341` → after: `L4418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4418) · [Before (L4341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4341)

```diff
-                 case Et.Gc.StackCheck:
+                 case Qy.vc.StackCheck:
```

#### 444. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4343` → after: `L4420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4420) · [Before (L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4343)

```diff
-                 case Et.Gc.ConfirmMesh:
+                 case Qy.vc.ConfirmMesh:
```

#### 445. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4345` → after: `L4422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4422) · [Before (L4345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4345)

```diff
-                 case Et.Gc.IndexPassReplaced:
+                 case Qy.vc.IndexPassReplaced:
```

#### 446. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4347` → after: `L4424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4424) · [Before (L4347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4347)

```diff
-                 case Et.Gc.ProductSubChanged:
+                 case Qy.vc.ProductSubChanged:
```

#### 447. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4349-L4353` → after: `L4426-L4430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4426-L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4426-L4430) · [Before (L4349-L4353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4349-L4353)

```diff
-                 case Et.Gc.RenderStatus:
-                   return Lr.Kb();
-                 case Et.Gc.Held:
-                   return Lr.QS();
-                 case Et.Gc.PlayerKilledSubs:
+                 case Qy.vc.RenderStatus:
+                   return oU.Fn();
+                 case Qy.vc.Held:
+                   return oU.AZ();
+                 case Qy.vc.PlayerKilledSubs:
```

#### 448. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4355` → after: `L4432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4432) · [Before (L4355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4355)

```diff
-                 case Et.pb: {
+                 case Qy.kb: {
```

#### 449. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4357` → after: `L4434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4434) · [Before (L4357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4357)

```diff
-                   return null === tr ? 0 : (0, ms.m)(ms.u, ms.nb, [tr, new ms.b((0, ms.G)(rr()), pr, sr)]).written
+                   return null === yU ? 0 : (0, dR.o)(dR.z, dR.ob, [yU, new dR.c((0, dR.I)(UU()), qU, RU)]).written
```

#### 450. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4364` → after: `L4441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4441) · [Before (L4364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4364)

```diff
-             return Et.vc
+             return Qy.qc
```

#### 451. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4379` → after: `L4456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4456) · [Before (L4379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4379)

```diff
-         this.setFlags(Lr | Et.h.Ready)
+         this.setFlags(oU | Qy.d.Ready)
```

#### 452. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4386` → after: `L4463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4463) · [Before (L4386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4386)

```diff
-         0 !== Lr && this.write(Et.j.Flags, Lr, Lr) && (this.flagsWritten |= Lr)
+         0 !== oU && this.write(Qy.f.Flags, oU, oU) && (this.flagsWritten |= oU)
```

#### 453. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4389` → after: `L4466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4466) · [Before (L4389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4389)

```diff
-         return this.write(Et.j.Flags, Et.h.OriginStackHit, Et.h.OriginStackHit)
+         return this.write(Qy.f.Flags, Qy.d.OriginStackHit, Qy.d.OriginStackHit)
```

#### 454. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4406` → after: `L4483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4483) · [Before (L4406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4406)

```diff
-     const OC = ["length", 0, 2, 1, !1, 129, "c", void 0, null, 3, "s", "c3RhY2", "cw==", "a", !0, 247, 1e5, 62, 59, 8, 98, 121, 197, 81, 11, "i", 10, 209, "(c=ak(", "<~F$VU", "'9f)~>", "<&85dB", "PL-mod", "ule/fr", "om", "?", ")", 144, "b", 235, "g", "string", "stack", "name", 18 … [truncated]
+     const gV = ["length", 0, 1, 136, 200, "c", 4, "b", "a", 3, 29, "f", "h", "e", 114, 28, 2, void 0, null, "r", "c3RhY2", "cw==", 1e5, 8, 16, "fdhapE", "H", 512, "012345", 134, 47, 15, 75, 215, 5, 6, 1023, 31, 63, 128, 12, 255, 130, 61, 32, 24, 7, 18, 10, 19, 64, 100, 65535, 169 … [truncated]
```

#### 455. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4414-L4418` → after: `L4491-L4501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4491-L4501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4491-L4501) · [Before (L4414-L4418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4414-L4418)

```diff
-       let Lr = arguments[OC[0]] > OC[3] && arguments[OC[3]] !== OC[7] ? arguments[OC[3]] : (...rr) => (rr[OC[0]] = OC[1], "jSU9qW" in AC && function(...rr) {
-           dC(rr[OC[0]] = OC[1], rr[-OC[5]] = OC[28] + OC[29] + OC[30] + OC[31] + OC[32] + OC[33] + OC[34], rr[OC[3]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)" + OC[35], rr[OC[6]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-17 … [truncated]
-         }(), OC[8]),
-         tr = arguments[OC[0]] > OC[2] && arguments[OC[2]] !== OC[7] ? arguments[OC[2]] : OC[8],
-         pr = arguments[OC[0]] > OC[9] && arguments[OC[9]] !== OC[7] ? arguments[OC[9]] : "";
+       let oU = arguments[gV[0]] > gV[2] && arguments[gV[2]] !== gV[17] ? arguments[gV[2]] : (...UU) => (UU[gV[0]] = gV[1], "yAPuJL" in LV && function(...UU) {
+           IV(UU[gV[0]] = gV[1], UU[gV[15]] = function(...UU) {
+             for (IV(UU[gV[0]] = gV[2], UU[gV[14]] = gV[1], UU[gV[7]] = {}, UU[gV[9]] = gV[1], UU[gV[6]] = gV[1], UU[gV[13]] = gV[1], UU[gV[11]] = UU[gV[1]].length), UU[gV[10]] = gV[1]; UU[gV[10]] < UU[gV[11]]; UU[gV[10]]++) {
+               for (IV(UU[gV[7]] = {}, UU[gV[9]] = gV[1], UU[gV[6]] = gV[2]), UU[gV[12]] = UU[gV[10]] + gV[2]; UU[gV[12]] < UU[gV[11]]; UU[gV[12]]++) UU[gV[1]][UU[gV[10]]].x !== UU[gV[1]][UU[gV[12]]].x || UU[gV[1]][UU[gV[10]]].y !== UU[gV[1]][UU[gV[12]]].y ? (UU[gV[1]][UU[gV[10]]] … [truncated]
+               IV(UU[gV[9]] += UU[gV[6]], UU[gV[14]] = Math.max(UU[gV[14]], UU[gV[9]]))
+             }
+             return UU[gV[14]]
+           }, console.log(UU[gV[15]]))
+         }(), gV[18]),
+         yU = arguments[gV[0]] > gV[16] && arguments[gV[16]] !== gV[17] ? arguments[gV[16]] : gV[18],
+         qU = arguments[gV[0]] > gV[9] && arguments[gV[9]] !== gV[17] ? arguments[gV[9]] : "";
```

#### 456. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4420-L4425` → after: `L4503-L4508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4503-L4508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4503-L4508) · [Before (L4420-L4425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4420-L4425)

```diff
-         Kr = (0, ms[OC[10]])("RXJyb3" + OC[117]),
-         Cr = (0, ms[OC[10]])(OC[11] + OC[56]),
-         br = (0, ms[OC[10]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
-         Sr = (0, ms[OC[10]])(OC[11] + "tUcmFjZUxpbWl0"),
-         Rr = (0, ms[OC[10]])("bmF0aXZl"),
-         Nr = [(0, ms[OC[10]])("bWFpbi5qcw=="), (0, ms[OC[10]])("aW5kZXguanM="), (0, ms[OC[10]])("dXNlcnNjcmlwdA=="), (0, ms[OC[10]])("Y29udGVudC5q" + OC[12]), (0, ms[OC[10]])("b3B0aW9ucy5q" + OC[12]), (0, ms[OC[10]])("cG9wdXAuanM="), (0, ms[OC[10]])("LnVzZXIuanM="), (0, ms[OC[10] … [truncated]
+         DU = (gV[1], dR[gV[19]])("RXJyb3" + gV[99]),
+         VU = (gV[1], dR[gV[19]])(gV[20] + "s="),
+         kU = (gV[1], dR[gV[19]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
+         ZU = (gV[1], dR[gV[19]])(gV[20] + "tUcmFjZUxpbWl0"),
+         nU = (gV[1], dR[gV[19]])("bmF0aXZl"),
+         TU = [(gV[1], dR[gV[19]])("bWFpbi5qcw=="), (gV[1], dR[gV[19]])("aW5kZXguanM="), (gV[1], dR[gV[19]])("dXNlcnNjcmlwdA=="), (gV[1], dR[gV[19]])("Y29udGVudC5q" + gV[21]), (gV[1], dR[gV[19]])("b3B0aW9ucy5q" + gV[21]), (gV[1], dR[gV[19]])("cG9wdXAuanM="), (gV[1], dR[gV[19]])("L … [truncated]
```

#### 457. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4427-L4475` → after: `L4510-L4524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4510-L4524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4510-L4524) · [Before (L4427-L4475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4427-L4475)

```diff
-           "CVDD073" in AC && function(...rr) {
-             rr[OC[0]] = OC[1];
-             const Lr = require("big-integer");
-             dC(rr[OC[13]] = class {
-               static randomPrime(...rr) {
-                 rr[OC[0]] = OC[3];
-                 const tr = Lr.one.shiftLeft(rr[OC[1]] - OC[3]),
-                   pr = Lr.one.shiftLeft(rr[OC[1]]).prev();
-                 for (; OC[14];) {
-                   let rr = Lr.randBetween(tr, pr);
-                   if (rr.isProbablePrime(OC[82])) return rr
-                 }
-               }
-               static generate(...rr) {
-                 rr[OC[0]] = OC[3];
-                 const tr = Lr(65537);
- ... (33 more removed lines; see GitHub link above)
+           "rz8Fl0" in LV && function() {
+             const UU = require("path"),
+               {
+                 version: oU
+               } = require("../../package"),
+               {
+                 version: yU
+               } = require("@redacted/enterprise-plugin/package"),
+               {
+                 version: qU
+               } = require("@redacted/components/package"),
+               {
+                 sdkVersion: RU
+               } = require("@redacted/enterprise-plugin");
+             require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), UU.resolve(__dirname, "../redacted.js")
```

#### 458. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4477` → after: `L4526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4526) · [Before (L4477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4477)

```diff
-           let Lr = arguments[OC[0]] > OC[3] && arguments[OC[3]] !== OC[7] ? arguments[OC[3]] : OC[4];
+           let oU = arguments[gV[0]] > gV[2] && arguments[gV[2]] !== gV[17] ? arguments[gV[2]] : gV[65];
```

#### 459. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4481` → after: `L4530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4530) · [Before (L4481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4481)

```diff
-             pr[Sr] < OC[16] && (pr[Sr] = OC[16])
+             qU[ZU] < gV[22] && (qU[ZU] = gV[22])
```

#### 460. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4483-L4490` → after: `L4532-L4663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4532-L4663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4532-L4663) · [Before (L4483-L4490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4483-L4490)

```diff
-             function er(...rr) {
-               dC(rr[OC[0]] = OC[1], rr[-OC[27]] = function(...rr) {
-                 if (dC(rr[OC[0]] = OC[3], rr[-OC[17]] = rr[OC[1]].length), rr[-OC[17]] < OC[2]) return OC[1];
-                 if (dC(rr[OC[2]] = Math.max(...rr[OC[1]]), rr[-OC[18]] = Math.min(...rr[OC[1]])), rr[OC[2]] === rr[-OC[18]]) return OC[1];
-                 for (dC(rr[-OC[22]] = Array(rr[-OC[17]] - OC[3]).fill(Number.MAX_SAFE_INTEGER), rr[-OC[23]] = Array(rr[-OC[17]] - OC[3]).fill(Number.MIN_SAFE_INTEGER), rr[OC[21]] = Math.ceil((rr[OC[2]] - rr[-OC[18]]) / (rr[-OC[17]] - OC[3])), rr[OC[20]] = OC[1]), rr[OC[19]] = OC[ … [truncated]
-                 for (dC(rr[OC[25]] = Number.MIN_SAFE_INTEGER, rr[OC[26]] = rr[-OC[18]]), rr[OC[24]] = OC[1]; rr[OC[24]] < rr[-OC[17]] - OC[3]; rr[OC[24]]++) rr[-OC[22]][rr[OC[24]]] === Number.MAX_SAFE_INTEGER && rr[-OC[23]][rr[OC[24]]] === Number.MIN_SAFE_INTEGER || dC(rr[OC[25]] … [truncated]
-                 return rr[OC[25]] = Math.max(rr[OC[25]], rr[OC[2]] - rr[OC[26]]), rr[OC[25]]
-               }, console.log(rr[-OC[27]]))
+             function CU() {
+               var UU = function(...UU) {
+                 function yU(...UU) {
+                   return UU[gV[0]] = gV[16], VU(RU(kU(UU[gV[1]]), kU(UU[gV[2]])))
+                 }
+ 
+                 function qU(...UU) {
+                   return UU[gV[0]] = gV[9],
+                     function(UU, oU) {
+                       var yU, qU, RU, DU, VU, kU, MU, ZU, nU = oU.length;
+                       for (yU = Array(), qU = Array(Math.ceil(UU.length / gV[16])), VU = gV[1]; VU < qU.length; VU++) qU[VU] = UU.charCodeAt(VU * gV[16]) << gV[23] | UU.charCodeAt(VU * gV[16] + gV[2]);
+                       for (; qU.length > gV[1];) {
+                         for (IV(ZU = Array(), MU = gV[1]), VU = gV[1]; VU < qU.length; VU++) IV(MU = (MU << gV[24]) + qU[VU], kU = Math.floor(MU / nU), MU -= kU * nU), (ZU.length > gV[1] || kU > gV[1]) && (ZU[ZU.length] = kU);
+                         IV(yU[yU.length] = MU, qU = ZU)
+                       }
+                       for (RU = "", VU = yU.length - gV[2]; VU >= gV[1]; VU--) RU += oU.charAt(yU[VU]);
+ ... (116 more added lines; see GitHub link above)
```

#### 461. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4492` → after: `L4665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4665) · [Before (L4492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4492)

```diff
-             return "SjiOgo" in AC && er(), OC[8]
+             return "lSBpur" in LV && CU(), gV[18]
```

#### 462. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4494` → after: `L4667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4667) · [Before (L4494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4494)

```diff
-           let kr = "string" === typeof(Rr = (new tr)[Cr]) ? Rr : `${Rr}`;
+           let MU = "string" === typeof(nU = (new yU)[VU]) ? nU : `${nU}`;
```

#### 463. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4498` → after: `L4671-L4676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4671-L4676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4671-L4676) · [Before (L4498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4498)

```diff
-           typeof qr === OC[109] + OC[110] && (0, ms[OC[111]])(qr, tr, [yr]);
+           if (typeof PU === gV[92] + gV[93]) {
+             function wU(...UU) {
+               IV(UU[gV[0]] = gV[1], UU[-gV[54]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", UU[gV[55]] = gV[59] + gV[60] + gV[61] + gV[62] + gV[63], UU[-gV[56]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(14 … [truncated]
+             }
+             "ZiVbK8" + gV[103] in LV && wU(), (gV[1], dR[gV[57]])(PU, yU, [hU])
+           }
```

#### 464. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4502` → after: `L4680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4680) · [Before (L4502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4502)

```diff
-               dC(rr[OC[0]] = OC[1], rr[OC[37]] = OC[28] + OC[29] + OC[30] + OC[31] + OC[32] + OC[33] + OC[34], rr[OC[38]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)" + OC[35], rr[OC[6]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+ … [truncated]
+               UU[gV[0]] = gV[1]
```

#### 465. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4504` → after: `L4682-L4690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4682-L4690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4682-L4690) · [Before (L4504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4504)

```diff
-             if ("T2gyeX" in AC && Zr(), kr = (0, CC[OC[40]])(kr), typeof Br === OC[41]) {
+             "Dx7acc" in LV && KU(), MU = (gV[1], DV[gV[58]])(MU), typeof pU === gV[64] && (pU = (gV[1], DV[gV[58]])(pU))
+           }
+           const mU = UU ? TU[gV[0]] : TU[gV[0]] - gV[2];
+           for (let FU = gV[1]; FU < mU; FU++) {
+             function eU() {
+               var UU;
+               IV(UU = gV[59] + gV[60] + gV[61] + gV[62] + gV[63], "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", "(c=ak(<~F$VU'9f)~><&85dBPL-module/from".match(UU + "return U[ … [truncated]
+             }
+             if ("ANOmv3" in LV && eU(), QV(MU, TU[FU])) {
```

#### 466. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4506-L4511` → after: `L4692-L4696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4692-L4696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4692-L4696) · [Before (L4506-L4511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4506-L4511)

```diff
-                 function Lr() {}
-                 rr[OC[0]] = OC[1], dC(rr[-OC[39]] = function(rr, tr) {
-                   var pr, sr, Kr, Cr, br, kr = OC[1];
-                   for (dC(pr = OC[1], sr = new Lr(OC[1]), Kr = sr, Cr = rr, br = tr); Cr !== OC[8] || br !== OC[8];) dC(pr = (Cr ? Cr.val : OC[1]) + (br ? br.val : OC[1]) + kr, kr = Math.floor(pr / OC[26]), Kr.next = new Lr(pr % OC[26]), Kr = Kr.next, Cr = Cr ? Cr.next : OC[8], b … [truncated]
-                   return kr && (Kr.next = new Lr(kr)), sr.next
-                 }, console.log(rr[-OC[39]]))
+                 UU[gV[0]] = gV[1]
+               }
+               return "QspBVO8" in LV && lU(), {
+                 [gV[67]]: MU,
+                 [gV[68]]: TU[FU]
```

#### 467. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4515-L4524` → after: `L4699-L4712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4699-L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4699-L4712) · [Before (L4515-L4524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4515-L4524)

```diff
-           }
-           const ar = rr ? Nr[OC[0]] : Nr[OC[0]] - OC[3];
-           for (let wr = OC[1]; wr < ar; wr++) {
-             if (FC(kr, Nr[wr])) return {
-               [OC[42]]: kr,
-               [OC[43]]: Nr[wr]
-             };
-             if (typeof Br === OC[41] && FC(Br, Nr[wr])) return {
-               [OC[42]]: Br,
-               [OC[43]]: Nr[wr]
+             if (typeof pU === gV[64] && QV(pU, TU[FU])) {
+               return "L1kKNY" in LV && (module.exports = async (UU = () => {
+                 throw new Error("No redacted path provided")
+               }) => {
+                 const oU = new Set(process.argv.slice(gV[16]));
+                 if (!oU.has("--version")) {
+                   if (oU.size !== gV[2]) return gV[65];
+                   if (!oU.has("-v")) return gV[65]
+                 }
+                 return await (async () => void 0 === await UU() ? " (local)" : "")(), gV[75]
+               }), {
+                 [gV[67]]: pU,
+                 [gV[68]]: TU[FU]
+               }
```

#### 468. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4527` → after: `L4715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4715) · [Before (L4527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4527)

```diff
-           return OC[8]
+           return gV[18]
```

#### 469. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4530` → after: `L4718-L4722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4718-L4722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4718-L4722) · [Before (L4530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4530)

```diff
-           return yr(rr, arguments[OC[0]] > OC[3] && arguments[OC[3]] !== OC[7] ? arguments[OC[3]] : OC[4]) !== OC[8]
+           "CqUNAr" in LV && function(...UU) {
+             UU[gV[0]] = gV[1]
+           }();
+           let oU = arguments[gV[0]] > gV[2] && arguments[gV[2]] !== gV[17] ? arguments[gV[2]] : gV[65];
+           return hU(UU, oU) !== gV[18]
```

#### 470. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4532-L4539` → after: `L4724-L4744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4724-L4744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4724-L4744) · [Before (L4532-L4539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4532-L4539)

```diff
-       let Br = OC[8],
-         ar = OC[8],
-         er = OC[8],
-         Zr = OC[8],
-         vr = OC[8],
-         wr = OC[8];
-       const xr = (...rr) => {
-         rr[OC[0]] = OC[3];
+       let pU = gV[18],
+         mU = gV[18],
+         CU = gV[18],
+         wU = gV[18],
+         KU = gV[18],
+         FU = gV[18];
+       const eU = UU => {
+         "ptc2x_" in LV && function(...UU) {
+           IV(UU[gV[0]] = gV[1], UU[gV[5]] = function(...oU) {
+             return oU[gV[0]] = gV[16], UU[gV[2]]({}, oU[gV[1]], oU[gV[2]])
+           }, UU[gV[2]] = function(...oU) {
+             if (IV(oU[gV[0]] = gV[9], oU[gV[77]] = {}), oU[gV[1]][oU[gV[2]] + oU[gV[16]]] !== gV[17]) return oU[gV[1]][oU[gV[2]] + oU[gV[16]]];
+             if (oU[gV[2]] === oU[gV[16]]) return gV[75];
+             for (oU[gV[76]] = gV[1]; oU[gV[76]] < oU[gV[2]].length; oU[gV[76]]++) oU[gV[77]][oU[gV[2]][oU[gV[76]]]] === gV[17] && (oU[gV[77]][oU[gV[2]][oU[gV[76]]]] = gV[1]), oU[gV[77]][oU[gV[16]][oU[gV[76]]]] === gV[17] && (oU[gV[77]][oU[gV[16]][oU[gV[76]]]] = gV[1]), IV(oU[gV[7 … [truncated]
+             for (oU[gV[71]] in oU[gV[77]])
+               if (oU[gV[77]][oU[gV[71]]] !== gV[1]) return oU[gV[1]][oU[gV[2]] + oU[gV[16]]] = gV[65], gV[65];
+ ... (5 more added lines; see GitHub link above)
```

#### 471. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4542-L4546` → after: `L4747-L4751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4747-L4751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4747-L4751) · [Before (L4542-L4546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4542-L4546)

```diff
-             dC(rr[OC[0]] = OC[1], rr[OC[13]] = function(...Lr) {
-               return dC(Lr[OC[0]] = OC[9], Lr[OC[13]] = {}), Lr[OC[2]].length !== Lr[OC[1]].length + Lr[OC[3]].length ? OC[4] : rr[-OC[44]](Lr[OC[1]], Lr[OC[3]], Lr[OC[2]], OC[1], OC[1], OC[1], Lr[OC[13]])
-             }, rr[-OC[44]] = function(...Lr) {
-               return dC(Lr[OC[0]] = OC[69], Lr[OC[13]] = OC[4]), Lr[OC[45]] >= Lr[OC[2]].length ? OC[14] : Lr[OC[46]]["" + Lr[OC[9]] + Lr[OC[47]] + Lr[OC[45]]] !== OC[7] ? Lr[OC[46]]["" + Lr[OC[9]] + Lr[OC[47]] + Lr[OC[45]]] : (Lr[OC[2]][Lr[OC[45]]] === Lr[OC[1]][Lr[OC[9]]] && Lr … [truncated]
-             }, console.log(rr[OC[13]]))
+             IV(UU[gV[0]] = gV[1], UU[-gV[50]] = function(...oU) {
+               return IV(oU[gV[0]] = gV[9], oU[gV[9]] = {}), oU[gV[16]].length !== oU[gV[1]].length + oU[gV[2]].length ? gV[65] : UU[gV[2]](oU[gV[1]], oU[gV[2]], oU[gV[16]], gV[1], gV[1], gV[1], oU[gV[9]])
+             }, UU[gV[2]] = function(...oU) {
+               return IV(oU[gV[0]] = gV[46], oU[gV[8]] = gV[65]), oU[gV[34]] >= oU[gV[16]].length ? gV[75] : oU[gV[35]]["" + oU[gV[9]] + oU[gV[6]] + oU[gV[34]]] !== gV[17] ? oU[gV[35]]["" + oU[gV[9]] + oU[gV[6]] + oU[gV[34]]] : (oU[gV[16]][oU[gV[34]]] === oU[gV[1]][oU[gV[9]]] && o … [truncated]
+             }, console.log(UU[-gV[50]]))
```

#### 472. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4548` → after: `L4753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4753) · [Before (L4548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4548)

```diff
-           return "ejmIM6I" in AC && Lr(), rr[OC[1]]()
+           return "A7nluL" in LV && oU(), UU()
```

#### 473. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4550` → after: `L4755-L4770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4755-L4770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4755-L4770) · [Before (L4550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4550)

```diff
-           return OC[14]
+           function yU(...UU) {
+             IV(UU[gV[0]] = gV[1], UU[gV[79]] = function(...UU) {
+               for (IV(UU[gV[0]] = gV[2], UU[gV[78]] = UU[gV[1]].length, UU[gV[16]] = [], UU[gV[5]] = gV[1], UU[gV[71]] = gV[1], UU[gV[1]].sort(((UU, oU) => UU - oU))), UU[gV[34]] = gV[1]; UU[gV[34]] < UU[gV[78]]; UU[gV[34]]++)
+                 if (!(UU[gV[34]] > gV[1] && UU[gV[1]][UU[gV[34]]] === UU[gV[1]][UU[gV[34]] - gV[2]]))
+                   for (IV(UU[gV[5]] = UU[gV[34]] + gV[2], UU[gV[71]] = UU[gV[78]] - gV[2]); UU[gV[5]] < UU[gV[71]];)
+                     if (UU[gV[1]][UU[gV[34]]] + UU[gV[1]][UU[gV[5]]] + UU[gV[1]][UU[gV[71]]] < gV[1]) UU[gV[5]]++;
+                     else if (UU[gV[1]][UU[gV[34]]] + UU[gV[1]][UU[gV[5]]] + UU[gV[1]][UU[gV[71]]] > gV[1]) UU[gV[71]]--;
+               else {
+                 for (UU[gV[16]].push([UU[gV[1]][UU[gV[34]]], UU[gV[1]][UU[gV[5]]], UU[gV[1]][UU[gV[71]]]]); UU[gV[5]] < UU[gV[71]] && UU[gV[1]][UU[gV[5]]] === UU[gV[1]][UU[gV[5]] + gV[2]];) UU[gV[5]]++;
+                 for (; UU[gV[5]] < UU[gV[71]] && UU[gV[1]][UU[gV[71]]] === UU[gV[1]][UU[gV[71]] - gV[2]];) UU[gV[71]]--;
+                 IV(UU[gV[5]]++, UU[gV[71]]--)
+               }
+               return UU[gV[16]]
+             }, console.log(UU[gV[79]]))
+           }
+           return "e31Fno" in LV && yU(), gV[75]
```

#### 474. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4553` → after: `L4773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4773) · [Before (L4553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4553)

```diff
-       let jr = OC[4];
+       let lU = gV[65];
```

#### 475. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4555-L4561` → after: `L4775-L4781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4775-L4781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4775-L4781) · [Before (L4555-L4561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4555-L4561)

```diff
-           if ("fPohj7" + OC[124] in AC && (module.exports = async (rr = () => {
-               throw new Error(OC[48])
-             }) => {
-               const Lr = new Set(process.argv.slice(OC[2]));
-               if (!Lr.has(OC[49])) {
-                 if (Lr.size !== OC[3]) return OC[4];
-                 if (!Lr.has(OC[50])) return OC[4]
+           "yPQtDW" in LV && function(...UU) {
+             IV(UU[gV[0]] = gV[1], UU[gV[8]] = function(...oU) {
+               return IV(oU[gV[0]] = gV[2], oU[gV[8]] = []), (oU[gV[1]] === gV[2] || oU[gV[1]] >= gV[6]) && UU[gV[40]](oU[gV[8]], [], oU[gV[1]], gV[1]), oU[gV[8]]
+             }, UU[gV[40]] = function(...oU) {
+               for (oU[gV[0]] = gV[6], oU[gV[42]] = oU[gV[9]]; oU[gV[42]] < oU[gV[16]]; oU[gV[42]]++) {
+                 if (oU[gV[2]].length !== oU[gV[42]]) return;
+                 for (oU[gV[7]] = gV[1]; oU[gV[7]] < oU[gV[16]]; oU[gV[7]]++) UU[gV[16]](oU[gV[2]], [oU[gV[42]], oU[gV[7]]]) && (IV(oU[gV[2]].push([oU[gV[42]], oU[gV[7]]]), UU[gV[40]](oU[gV[1]], oU[gV[2]], oU[gV[16]], oU[gV[42]] + gV[2])), oU[gV[2]].length === oU[gV[16]] && oU[gV[ … [truncated]
```

#### 476. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4563-L4569` → after: `L4783-L4794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4783-L4794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4783-L4794) · [Before (L4563-L4569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4563-L4569)

```diff
-               return await (async () => void 0 === await rr() ? OC[53] + OC[54] : "")(), OC[14]
-             }), !jr && (0, ms[OC[75]])()) {
-             function rr(...rr) {
-               rr[OC[0]] = OC[1]
-             }
-             "ZwfBBn" in AC && rr(), jr = OC[14]
-           }
+             }, UU[gV[71]] = function(...UU) {
+               for (IV(UU[gV[0]] = gV[2], UU[gV[2]] = [], UU[gV[16]] = UU[gV[1]].length), UU[gV[9]] = gV[1]; UU[gV[9]] < UU[gV[16]]; UU[gV[9]]++)
+                 for (UU[gV[2]][UU[gV[9]]] = "", UU[gV[6]] = gV[1]; UU[gV[6]] < UU[gV[16]]; UU[gV[6]]++) UU[gV[2]][UU[gV[9]]] += UU[gV[1]][UU[gV[9]]][gV[2]] === UU[gV[6]] ? "Q" : ".";
+               return UU[gV[2]]
+             }, UU[gV[16]] = function(...UU) {
+               for (IV(UU[gV[0]] = gV[16], UU[gV[42]] = UU[gV[1]].length), UU[-gV[80]] = gV[1]; UU[-gV[80]] < UU[gV[42]]; UU[-gV[80]]++) {
+                 if (UU[gV[1]][UU[-gV[80]]][gV[1]] === UU[gV[2]][gV[1]] || UU[gV[1]][UU[-gV[80]]][gV[2]] === UU[gV[2]][gV[2]]) return gV[65];
+                 if (Math.abs((UU[gV[1]][UU[-gV[80]]][gV[1]] - UU[gV[2]][gV[1]]) / (UU[gV[1]][UU[-gV[80]]][gV[2]] - UU[gV[2]][gV[2]])) === gV[2]) return gV[65]
+               }
+               return gV[75]
+             }, console.log(UU[gV[8]]))
+           }(), !lU && (gV[1], dR[gV[102]])() && (lU = gV[75])
```

#### 477. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4572-L4582` → after: `L4797-L4803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4797-L4803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4797-L4803) · [Before (L4572-L4582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4572-L4582)

```diff
-           rr[OC[0]] = OC[3], "oOWE_F" in AC && function(...rr) {
-             dC(rr[OC[0]] = OC[1], rr[OC[62]] = function(...rr) {
-               for (dC(rr[OC[0]] = OC[3], rr[-OC[59]] = rr[OC[1]].length, rr[OC[38]] = [], rr[-OC[60]] = OC[1], rr[OC[61]] = OC[1], rr[OC[1]].sort(((rr, Lr) => rr - Lr))), rr[OC[58]] = OC[1]; rr[OC[58]] < rr[-OC[59]]; rr[OC[58]]++)
-                 if (!(rr[OC[58]] > OC[1] && rr[OC[1]][rr[OC[58]]] === rr[OC[1]][rr[OC[58]] - OC[3]]))
-                   for (dC(rr[-OC[60]] = rr[OC[58]] + OC[3], rr[OC[61]] = rr[-OC[59]] - OC[3]); rr[-OC[60]] < rr[OC[61]];)
-                     if (rr[OC[1]][rr[OC[58]]] + rr[OC[1]][rr[-OC[60]]] + rr[OC[1]][rr[OC[61]]] < OC[1]) rr[-OC[60]]++;
-                     else if (rr[OC[1]][rr[OC[58]]] + rr[OC[1]][rr[-OC[60]]] + rr[OC[1]][rr[OC[61]]] > OC[1]) rr[OC[61]]--;
-               else {
-                 for (rr[OC[38]].push([rr[OC[1]][rr[OC[58]]], rr[OC[1]][rr[-OC[60]]], rr[OC[1]][rr[OC[61]]]]); rr[-OC[60]] < rr[OC[61]] && rr[OC[1]][rr[-OC[60]]] === rr[OC[1]][rr[-OC[60]] + OC[3]];) rr[-OC[60]]++;
-                 for (; rr[-OC[60]] < rr[OC[61]] && rr[OC[1]][rr[OC[61]]] === rr[OC[1]][rr[OC[61]] - OC[3]];) rr[OC[61]]--;
-                 dC(rr[-OC[60]]++, rr[OC[61]]--)
+           UU[gV[0]] = gV[2], "QSVsth" + gV[91] in LV && function(...UU) {
+             IV(UU[gV[0]] = gV[1], UU[gV[83]] = function(...oU) {
+               return IV(oU[gV[0]] = gV[16], oU[gV[81]] = [], oU[gV[7]] = oU[gV[1]].length, oU[gV[1]].sort(((UU, oU) => UU - oU)), UU[-gV[82]](oU[gV[81]], [], gV[1], oU[gV[7]], oU[gV[1]], oU[gV[2]])), oU[gV[81]]
+             }, UU[-gV[82]] = function(...oU) {
+               if (IV(oU[gV[0]] = gV[35], oU[gV[35]] = gV[18]), !(oU[gV[34]] < gV[1])) {
+                 if (oU[gV[34]] === gV[1]) return oU[gV[1]].push(oU[gV[2]]);
+                 for (oU[gV[7]] = oU[gV[16]]; oU[gV[7]] < oU[gV[9]] && !(oU[gV[6]][oU[gV[7]]] > oU[gV[34]]); oU[gV[7]]++) oU[gV[7]] > oU[gV[16]] && oU[gV[6]][oU[gV[7]]] === oU[gV[6]][oU[gV[7]] - gV[2]] || IV(oU[gV[35]] = Array.from(oU[gV[2]]), oU[gV[35]].push(oU[gV[6]][oU[gV[7]]]) … [truncated]
```

#### 478. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4584-L4585` → after: `L4805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4805) · [Before (L4584-L4585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4584-L4585)

```diff
-               return rr[OC[38]]
-             }, console.log(rr[OC[62]]))
+             }, console.log(UU[gV[83]]))
```

#### 479. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4588` → after: `L4808-L4816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4808-L4816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4808-L4816) · [Before (L4588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4588)

```diff
-             return rr[OC[1]]()
+             function oU(...UU) {
+               IV(UU[gV[0]] = gV[1], UU[gV[53]] = function(...oU) {
+                 return IV(oU[gV[0]] = gV[9], oU[gV[9]] = {}), oU[gV[16]].length !== oU[gV[1]].length + oU[gV[2]].length ? gV[65] : UU[gV[5]](oU[gV[1]], oU[gV[2]], oU[gV[16]], gV[1], gV[1], gV[1], oU[gV[9]])
+               }, UU[gV[5]] = function(oU, yU, qU, RU, DU, VU, kU) {
+                 var MU = gV[65];
+                 return VU >= qU.length ? gV[75] : kU["" + RU + DU + VU] !== gV[17] ? kU["" + RU + DU + VU] : (qU[VU] === oU[RU] && qU[VU] === yU[DU] ? MU = UU[gV[5]](oU, yU, qU, RU + gV[2], DU, VU + gV[2], kU) || UU[gV[5]](oU, yU, qU, RU, DU + gV[2], VU + gV[2], kU) : qU[VU] ===  … [truncated]
+               }, console.log(UU[gV[53]]))
+             }
+             return "EYYHzwF" in LV && oU(), UU[gV[1]]()
```

#### 480. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4590` → after: `L4818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4818) · [Before (L4590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4590)

```diff
-             return OC[7]
+             return gV[17]
```

#### 481. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4594` → after: `L4822-L4832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4822-L4832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4822-L4832) · [Before (L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4594)

```diff
-           rr[OC[0]] = OC[3];
+           UU[gV[0]] = gV[2], "j7EQ7O" in LV && function(...UU) {
+             IV(UU[gV[0]] = gV[1], UU[gV[7]] = function(oU, yU) {
+               var qU, RU = [];
+               return IV(qU = oU.length, oU.sort(((UU, oU) => UU - oU)), UU[gV[84]](RU, [], gV[1], qU, oU, yU)), RU
+             }, UU[gV[84]] = function(...oU) {
+               if (IV(oU[gV[0]] = gV[35], oU[gV[85]] = gV[18]), !(oU[gV[34]] < gV[1])) {
+                 if (oU[gV[34]] === gV[1]) return oU[gV[1]].push(oU[gV[2]]);
+                 for (oU[gV[7]] = oU[gV[16]]; oU[gV[7]] < oU[gV[9]] && !(oU[gV[6]][oU[gV[7]]] > oU[gV[34]]); oU[gV[7]]++) oU[gV[7]] > oU[gV[16]] && oU[gV[6]][oU[gV[7]]] === oU[gV[6]][oU[gV[7]] - gV[2]] || IV(oU[gV[85]] = Array.from(oU[gV[2]]), oU[gV[85]].push(oU[gV[6]][oU[gV[7]]]) … [truncated]
+               }
+             }, console.log(UU[gV[7]]))
+           }();
```

#### 482. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4596` → after: `L4834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4834) · [Before (L4596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4596)

```diff
-             return rr[OC[1]](), OC[14]
+             return UU[gV[1]](), gV[75]
```

#### 483. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4598` → after: `L4836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4836) · [Before (L4598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4598)

```diff
-             return OC[4]
+             return gV[65]
```

#### 484. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4601-L4606` → after: `L4839-L4844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4839-L4844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4839-L4844) · [Before (L4601-L4606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4601-L4606)

```diff
-         fr = (0, ms[OC[10]])("a29qbzYzb25i"),
-         ur = (0, ms[OC[63]])(OC[8]);
-       let Hr = OC[8],
-         Er = OC[4],
-         Yr = OC[4];
-       const Fr = (0, ms[OC[63]])(OC[8]);
+         OU = (gV[1], dR[gV[19]])("a29qbzYzb25i"),
+         JU = (gV[1], dR[gV[86]])(gV[18]);
+       let GU = gV[18],
+         YU = gV[65],
+         QU = gV[65];
+       const AU = (gV[1], dR[gV[86]])(gV[18]);
```

#### 485. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4608` → after: `L4846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4846) · [Before (L4608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4608)

```diff
-       const nr = (0, ms[OC[63]])(OC[8]);
+       const bU = (gV[1], dR[gV[86]])(gV[18]);
```

#### 486. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4610-L4612` → after: `L4848-L4850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4848-L4850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4848-L4850) · [Before (L4610-L4612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4610-L4612)

```diff
-       const Tr = (0, ms[OC[63]])(OC[8]);
-       let Jr = OC[4],
-         Wr = OC[4];
+       const NU = (gV[1], dR[gV[86]])(gV[18]);
+       let zU = gV[65],
+         vU = gV[65];
```

#### 487. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4614-L4625` → after: `L4852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4852) · [Before (L4614-L4625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4614-L4625)

```diff
-           if (Lr[OC[0]] = OC[2], "fDUtwUY" in AC && function() {
-               var rr = function(rr) {
-                 var Lr, tr, pr, sr, Kr, Cr, br = OC[1];
-                 for (dC(Lr = {}, tr = OC[1], pr = OC[1], sr = OC[1], Kr = rr.length), Cr = OC[1]; Cr < Kr; Cr++) {
-                   var kr;
-                   for (dC(Lr = {}, tr = OC[1], pr = OC[3]), kr = Cr + OC[3]; kr < Kr; kr++) rr[Cr].x !== rr[kr].x || rr[Cr].y !== rr[kr].y ? (Lr[sr = rr[Cr].y === rr[kr].y ? Number.MAX_SAFE_INTEGER : (rr[Cr].x - rr[kr].x) / (rr[Cr].y - rr[kr].y)] || (Lr[sr] = OC[1]), dC(Lr[sr]++, … [truncated]
-                   dC(tr += pr, br = Math.max(br, tr))
-                 }
-                 return br
-               };
-               console.log(rr)
-             }(), Lr[OC[1]] === rr) {
+           if (oU[gV[0]] = gV[16], oU[gV[1]] === UU) {
```

#### 488. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4629-L4630` → after: `L4856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4856) · [Before (L4629-L4630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4629-L4630)

```diff
-             if ("dZdKAT" in AC && Kr(), Hr === OC[8]) Hr = typeof Lr[OC[3]] === OC[137] ? Lr[OC[3]] : -OC[3];
-             else {
+             if ("q1zcVV" in LV && RU(), GU === gV[18]) {
```

#### 489. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4632-L4638` → after: `L4858-L4874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4858-L4874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4858-L4874) · [Before (L4632-L4638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4632-L4638)

```diff
-                 dC(rr[OC[0]] = OC[1], rr[OC[38]] = function(...rr) {
-                   if (dC(rr[OC[0]] = OC[3], rr[OC[3]] = rr[OC[1]].length), rr[OC[3]] < OC[2]) return OC[1];
-                   if (dC(rr[OC[45]] = Math.max(...rr[OC[1]]), rr[OC[6]] = Math.min(...rr[OC[1]])), rr[OC[45]] === rr[OC[6]]) return OC[1];
-                   for (dC(rr[OC[61]] = Array(rr[OC[3]] - OC[3]).fill(Number.MAX_SAFE_INTEGER), rr[-OC[71]] = Array(rr[OC[3]] - OC[3]).fill(Number.MIN_SAFE_INTEGER), rr[OC[46]] = Math.ceil((rr[OC[45]] - rr[OC[6]]) / (rr[OC[3]] - OC[3])), rr[OC[69]] = OC[1]), rr[OC[70]] = OC[1]; rr … [truncated]
-                   for (dC(rr[OC[72]] = Number.MIN_SAFE_INTEGER, rr[OC[26]] = rr[OC[6]]), rr[OC[24]] = OC[1]; rr[OC[24]] < rr[OC[3]] - OC[3]; rr[OC[24]]++) rr[OC[61]][rr[OC[24]]] === Number.MAX_SAFE_INTEGER && rr[-OC[71]][rr[OC[24]]] === Number.MIN_SAFE_INTEGER || dC(rr[OC[72]] =  … [truncated]
-                   return rr[OC[72]] = Math.max(rr[OC[72]], rr[OC[45]] - rr[OC[26]]), rr[OC[72]]
-                 }, console.log(rr[OC[38]]))
+                 function oU(...UU) {
+                   return UU[gV[0]] = gV[2], UU[gV[1]][gV[2]] * gV[88] + (UU[gV[1]][gV[1]] < gV[1] ? gV[87] | UU[gV[1]][gV[1]] : UU[gV[1]][gV[1]])
+                 }
+ 
+                 function yU(UU) {
+                   switch (((UU & gV[87]) !== gV[1]) * gV[2] + (UU < gV[1]) * gV[16]) {
+                     case gV[1]:
+                       return [UU % gV[87], Math.trunc(UU / gV[88])];
+                     case gV[2]:
+                       return [UU % gV[87] - gV[87], Math.trunc(UU / gV[88]) + gV[2]];
+                     case gV[16]:
+                       return [((UU + gV[87]) % gV[87] + gV[87]) % gV[87], Math.round(UU / gV[88])];
+                     case gV[9]:
+                       return [UU % gV[87], Math.trunc(UU / gV[88])]
+                   }
+                 }
+ ... (1 more added lines; see GitHub link above)
```

#### 490. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4640-L4641` → after: `L4876-L4877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4876-L4877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4876-L4877) · [Before (L4640-L4641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4640-L4641)

```diff
-               "Bn0wKSL" in AC && Cr(), Er = OC[14]
-             }
+               "_iv6_n" in LV && DU(), GU = typeof oU[gV[2]] === gV[116] ? oU[gV[2]] : -gV[2]
+             } else YU = gV[75];
```

#### 491. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4645-L4794` → after: `L4881-L4888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4881-L4888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4881-L4888) · [Before (L4645-L4794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4645-L4794)

```diff
-           if (!Lr[OC[3]]) {
-             function br(...rr) {
-               dC(rr[OC[0]] = OC[1], rr[OC[13]] = function(...rr) {
-                 for (dC(rr[OC[0]] = OC[3], rr[-OC[73]] = rr[OC[1]].length, rr[OC[2]] = [], rr[OC[6]] = OC[1]), rr[OC[61]] = OC[1]; rr[OC[61]] < rr[-OC[73]]; rr[OC[61]]++) rr[OC[2]].push(rr[OC[61]] !== OC[1] && rr[OC[1]][rr[OC[61]]] > rr[OC[1]][rr[OC[61]] - OC[3]] ? rr[OC[2]][rr[O … [truncated]
-                 for (rr[-OC[74]] = rr[-OC[73]] - OC[3]; rr[-OC[74]] >= OC[1]; rr[-OC[74]]--) rr[-OC[74]] !== rr[-OC[73]] - OC[3] && rr[OC[1]][rr[-OC[74]]] > rr[OC[1]][rr[-OC[74]] + OC[3]] && (rr[OC[2]][rr[-OC[74]]] = Math.max(rr[OC[2]][rr[-OC[74]]], rr[OC[2]][rr[-OC[74]] + OC[3]] … [truncated]
-                 return rr[OC[6]]
-               }, console.log(rr[OC[13]]))
-             }
-             return "A0D6Oz" in AC && br(), void(tr && (Yr = OC[14]))
-           }
-           if (Lr[OC[1]] !== fr) return void(ur[Lr[OC[1]]] = Lr[OC[3]]);
-           ur[Lr[OC[1]]] = OC[14];
-           const sr = typeof Lr[OC[3]] === OC[41] ? Lr[OC[3]] : "" + Lr[OC[3]];
-           if (!Tr[sr])
-             if ((0, KC[OC[75]])(sr)) Wr = OC[14];
-             else if ((0, KC[OC[119]])(sr))
- ... (134 more removed lines; see GitHub link above)
+           if (!oU[gV[2]]) return void(yU && (QU = gV[75]));
+           if (oU[gV[1]] !== OU) return void(JU[oU[gV[1]]] = oU[gV[2]]);
+           JU[oU[gV[1]]] = gV[75];
+           const qU = typeof oU[gV[2]] === gV[64] ? oU[gV[2]] : "" + oU[gV[2]];
+           if (!NU[qU]) {
+             if ((gV[1], RV[gV[86]])(qU)) {
+               function VU(...UU) {
+                 UU[gV[0]] = gV[1]
```

#### 492. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4796-L4802` → after: `L4890-L4891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4890-L4891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4890-L4891) · [Before (L4796-L4802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4796-L4802)

```diff
-               "ihSU1OV" in AC && kr(), !Jr && (0, KC[OC[104]])(sr) && dC(Tr[sr] = OC[14], Fr[8 - OC[3]] = sr, Jr = OC[14])
-             }
-           else {
-             function Sr(...rr) {
-               rr[OC[0]] = OC[1]
-             }
-             "HfM1WZ" in AC && Sr(), Dr < 4 && dC(Tr[sr] = OC[14], nr[Dr++] = sr)
+               return "cOtiNDB" in LV && VU(), void(vU = gV[75])
+             }(gV[1], RV[gV[101]])(qU) ? HU < 8 ? IV(NU[qU] = gV[75], AU[HU++] = qU, zU ||= (gV[1], RV[gV[90]])(qU)) : !zU && (gV[1], RV[gV[90]])(qU) && IV(NU[qU] = gV[75], AU[8 - gV[2]] = qU, zU = gV[75]): xU < 4 && IV(NU[qU] = gV[75], bU[xU++] = qU)
```

#### 493. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4805` → after: `L4894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4894) · [Before (L4805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4805)

```diff
-         or = (0, bC[OC[134]])(rr),
+         gU = (gV[1], VV[gV[91]])(UU),
```

#### 494. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4808-L4824` → after: `L4897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4897) · [Before (L4808-L4824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4808-L4824)

```diff
-             function Lr() {
-               var rr = function(...rr) {
-                 dC(rr[OC[0]] = OC[3], this.Ky = rr[OC[1]], this.length = OC[1], this.map = {}, this.head = OC[8], this.tail = OC[8])
-               };
-               dC(rr.prototype.get = function(...rr) {
-                 var Lr;
-                 return dC(rr[OC[0]] = OC[3], Lr = this.map[rr[OC[1]]]), Lr ? (this.remove(Lr), this.insert(Lr.key, Lr.val), Lr.val) : -OC[3]
-               }, rr.prototype.put = function(rr, Lr) {
-                 this.map[rr] ? (this.remove(this.map[rr]), this.insert(rr, Lr)) : this.length === this.Ky ? (this.remove(this.head), this.insert(rr, Lr)) : (this.insert(rr, Lr), this.length++)
-               }, rr.prototype.remove = function(rr) {
-                 var Lr, tr = rr.prev;
-                 (Lr = rr.next) && (Lr.prev = tr), tr && (tr.next = Lr), this.head === rr && (this.head = Lr), this.tail === rr && (this.tail = tr), delete this.map[rr.key]
-               }, rr.prototype.insert = function(...rr) {
-                 dC(rr[OC[0]] = OC[2], rr[OC[2]] = new List(rr[OC[1]], rr[OC[3]]), this.tail ? (this.tail.next = rr[OC[2]], rr[OC[2]].prev = this.tail, this.tail = rr[OC[2]]) : (this.tail = rr[OC[2]], this.head = rr[OC[2]]), this.map[rr[OC[1]]] = rr[OC[2]])
-               }, console.log(rr))
-             }
- ... (1 more removed lines; see GitHub link above)
+             return RU[UU]
```

#### 495. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4826` → after: `L4899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4899) · [Before (L4826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4826)

```diff
-             return OC[7]
+             return gV[17]
```

#### 496. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4829-L4835` → after: `L4902-L4904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4902-L4904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4902-L4904) · [Before (L4829-L4835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4829-L4835)

```diff
-       if (lr(((...Lr) => {
-           Lr[OC[0]] = OC[1], sr[rr] = Pr
-         })), typeof Or === OC[109] + OC[110]) {
-         function mL(...rr) {
-           rr[OC[0]] = OC[1]
-         }
-         "tvdR8i" in AC && mL();
+       if (aU((() => {
+           RU[UU] = tU
+         })), typeof LU === gV[92] + gV[93]) {
```

#### 497. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4838-L4844` → after: `L4907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4907) · [Before (L4838-L4844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4838-L4844)

```diff
-           "vS2Pnl" + OC[38] in AC && function(...rr) {
-             dC(rr[OC[0]] = OC[1], rr[OC[13]] = function(...rr) {
-               for (dC(rr[OC[0]] = OC[3], rr[-OC[72]] = rr[OC[1]].length, rr[OC[38]] = [], rr[OC[9]] = OC[1]), rr[OC[61]] = OC[1]; rr[OC[61]] < rr[-OC[72]]; rr[OC[61]]++) rr[OC[38]].push(rr[OC[61]] !== OC[1] && rr[OC[1]][rr[OC[61]]] > rr[OC[1]][rr[OC[61]] - OC[3]] ? rr[OC[38]][rr[ … [truncated]
-               for (rr[-OC[26]] = rr[-OC[72]] - OC[3]; rr[-OC[26]] >= OC[1]; rr[-OC[26]]--) rr[-OC[26]] !== rr[-OC[72]] - OC[3] && rr[OC[1]][rr[-OC[26]]] > rr[OC[1]][rr[-OC[26]] + OC[3]] && (rr[OC[38]][rr[-OC[26]]] = Math.max(rr[OC[38]][rr[-OC[26]]], rr[OC[38]][rr[-OC[26]] + OC[3] … [truncated]
-               return rr[OC[9]]
-             }, console.log(rr[OC[13]]))
-           }(), GL(Pr)
+           UU(tU)
```

#### 498. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4850` → after: `L4913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4913) · [Before (L4850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4850)

```diff
-           for (const Lr in QL)(0, ms[OC[111]])(ms[OC[122]], QL, [Lr]) && Lr !== rr && Pr(Lr, QL[Lr])
+           for (const yU in oU)(gV[1], dR[gV[57]])(dR[gV[104]], oU, [yU]) && yU !== UU && tU(yU, oU[yU])
```

#### 499. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4853-L4860` → after: `L4916-L4924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4916-L4924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4916-L4924) · [Before (L4853-L4860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4853-L4860)

```diff
-       const Ar = or ? OC[2] : OC[3];
-       let dr = OC[4];
-       const Ir = (...Lr) => (Lr[OC[0]] = OC[1], Er ? OC[14] : (dC(Lr[OC[112]] = OC[4], dr = !lr((() => {
-           Lr[OC[112]] = sr[rr] !== Pr
-         }))), Lr[OC[112]])),
-         Xr = xr((() => {
-           const Lr = (0, ms[OC[80]])(sr, rr);
-           return (Lr === OC[8] || void 0 === Lr ? void 0 : Lr.configurable) !== OC[4] || typeof Lr[OC[139]] !== OC[109] + OC[110] || Hr !== Ar
+       const IU = gU ? gV[16] : gV[2];
+       let BU = gV[65];
+       const jU = (...oU) => (oU[gV[0]] = gV[1], YU ? gV[75] : (IV(oU[gV[8]] = gV[65], BU = !aU((() => {
+           oU[gV[8]] = RU[UU] !== tU
+         }))), oU[gV[8]])),
+         SU = eU(((...oU) => {
+           oU[gV[0]] = gV[1];
+           const yU = (gV[1], dR.N)(RU, UU);
+           return (yU === gV[18] || yU === void gV[1] ? void gV[1] : yU.configurable) !== gV[65] || typeof yU[gV[118]] !== gV[92] + gV[93] || GU !== IU
```

#### 500. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4865` → after: `L4929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4929) · [Before (L4865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4865)

```diff
-             return navigator[OC[132] + "tSub"]
+             return navigator[gV[113] + "tSub"]
```

#### 501. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4872-L4876` → after: `L4936-L4939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4936-L4939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4936-L4939) · [Before (L4872-L4876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4872-L4876)

```diff
-         Qr = Gr === OC[8] ? (() => {
-           const rr = OC[55];
-           let Lr = OC[4],
-             tr = rr - OC[3];
-           const pr = TextDecoder[OC[113] + OC[114]][OC[115]],
+         WU = EU === gV[18] ? ((...UU) => {
+           UU[gV[0]] = gV[1];
+           IV(UU[-gV[95]] = gV[65], UU[-gV[94]] = 60 - gV[2]);
+           const oU = TextDecoder[gV[96] + gV[97]][gV[98]],
```

#### 502. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4878` → after: `L4941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4941) · [Before (L4878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4878)

```diff
-               tr++, tr === rr && (iC((() => qr(OC[4], OC[14]))) && (Lr = OC[14]), tr = OC[1]);
+               UU[-gV[94]]++, 60 === UU[-gV[94]] && (AV((() => PU(gV[65], gV[75]))) && (UU[-gV[95]] = gV[75]), UU[-gV[94]] = gV[1]);
```

#### 503. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4880` → after: `L4943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4943) · [Before (L4880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4880)

```diff
-               return (0, ms[OC[111]])(pr, this, Kr)
+               return (gV[1], dR[gV[57]])(oU, this, qU)
```

#### 504. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4883-L4888` → after: `L4946-L4951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4946-L4951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4946-L4951) · [Before (L4883-L4888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4883-L4888)

```diff
-             TextDecoder[OC[113] + OC[114]][OC[115]] = sr
-           })), () => Lr ? OC[2] : DC((() => TextDecoder[OC[113] + OC[114]][OC[115]] !== sr ? OC[46] : OC[1]))
-         })() : () => DC((() => Gr[OC[130] + OC[131]]())),
-         Vr = (0, rt[OC[25]])(),
-         zr = (0, ms[OC[63]])(OC[8]),
-         Ur = (0, ms[OC[63]])(OC[8]);
+             TextDecoder[gV[96] + gV[97]][gV[98]] = yU
+           })), () => UU[-gV[95]] ? gV[16] : bV((() => TextDecoder[gV[96] + gV[97]][gV[98]] !== yU ? gV[35] : gV[1]))
+         })() : () => bV((() => EU[gV[111] + gV[112]]())),
+         cU = (gV[1], yy.i)(),
+         iU = (gV[1], dR[gV[86]])(gV[18]),
+         fU = (gV[1], dR[gV[86]])(gV[18]);
```

#### 505. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4892-L4895` → after: `L4955-L4958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4955-L4958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4955-L4958) · [Before (L4892-L4895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4892-L4895)

```diff
-       const pL = (0, ms[OC[63]])(OC[8]),
-         sL = (0, ms[OC[63]])(OC[8]);
-       let KL = OC[8],
-         CL = (0, ms[OC[63]])(OC[8]);
+       const qo = (gV[1], dR[gV[86]])(gV[18]),
+         Ro = (gV[1], dR[gV[86]])(gV[18]);
+       let Do = gV[18],
+         Vo = (gV[1], dR[gV[86]])(gV[18]);
```

#### 506. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4897` → after: `L4960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4960) · [Before (L4897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4897)

```diff
-           dC(rr[OC[0]] = OC[2], zr[rL] = rr[OC[1]], Ur[rL] = rr[OC[3]], rL++)
+           IV(UU[gV[0]] = gV[16], iU[Uo] = UU[gV[1]], fU[Uo] = UU[gV[2]], Uo++)
```

#### 507. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4899-L4901` → after: `L4962-L4964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4962-L4964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4962-L4964) · [Before (L4899-L4901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4899-L4901)

```diff
-         kL = (...rr) => (dC(rr[OC[0]] = OC[3], rr[-OC[116]] = OC[7]), (rr[-OC[116]] = (Ur[rr[OC[1]]] ? sL : pL)[zr[rr[OC[1]]]]) !== OC[8] && void 0 !== rr[-OC[116]] ? rr[-OC[116]] : -OC[3]),
-         SL = (0, ms[OC[10]])("d2lvNjQz"),
-         RL = (0, ms[OC[10]])("amtsa2plZndu"),
+         Mo = (...UU) => (IV(UU[gV[0]] = gV[2], UU[gV[2]] = gV[17]), (UU[gV[2]] = (fU[UU[gV[1]]] ? Ro : qo)[iU[UU[gV[1]]]]) !== gV[18] && UU[gV[2]] !== void gV[1] ? UU[gV[2]] : -gV[2]),
+         Zo = (gV[1], dR[gV[19]])("d2lvNjQz"),
+         no = (gV[1], dR[gV[19]])("amtsa2plZndu"),
```

#### 508. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4903-L4905` → after: `L4966-L4968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4966-L4968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4966-L4968) · [Before (L4903-L4905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4903-L4905)

```diff
-           [(0, ms[OC[10]])("aW9qZndlODNq"), "2"],
-           [(0, ms[OC[10]])("a3Bq"), "4"],
-           [(0, ms[OC[10]])("dXJocmZm"), "5"]
+           [(gV[1], dR[gV[19]])("aW9qZndlODNq"), "2"],
+           [(gV[1], dR[gV[19]])("a3Bq"), "4"],
+           [(gV[1], dR[gV[19]])("dXJocmZm"), "5"]
```

#### 509. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4908-L4909` → after: `L4971-L4972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4971-L4972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4971-L4972) · [Before (L4908-L4909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4908-L4909)

```diff
-           [(0, ms[OC[10]])(OC[118] + OC[117]), OC[63]],
-           [(0, ms[OC[10]])(OC[118] + "w="), OC[133]]
+           [(gV[1], dR[gV[19]])(gV[100] + gV[99]), gV[86]],
+           [(gV[1], dR[gV[19]])(gV[100] + "w="), gV[57]]
```

#### 510. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4911-L4913` → after: `L4974-L4976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4974-L4976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4974-L4976) · [Before (L4911-L4913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4911-L4913)

```diff
-         qL = (0, ms[OC[10]])("eTR5bnM="),
-         BL = (0, ms[OC[10]])("aHRleWpldA=="),
-         aL = (0, ms[OC[10]])("c2RmbGpneGxmY2pr"),
+         Po = (gV[1], dR[gV[19]])("eTR5bnM="),
+         po = (gV[1], dR[gV[19]])("aHRleWpldA=="),
+         mo = (gV[1], dR[gV[19]])("c2RmbGpneGxmY2pr"),
```

#### 511. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4915-L4919` → after: `L4978-L4982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4978-L4982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4978-L4982) · [Before (L4915-L4919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4915-L4919)

```diff
-           [(0, ms[OC[10]])("a3NhZmR1"), OC[121]],
-           [(0, ms[OC[10]])("ZGZnYWFzZGFz"), OC[10]],
-           [aL, OC[75]],
-           [(0, ms[OC[10]])("bGFzZWRraGFz"), "u"],
-           [(0, ms[OC[10]])("cW16ZjhrM24="), OC[13]]
+           [(gV[1], dR[gV[19]])("a3NhZmR1"), gV[19]],
+           [(gV[1], dR[gV[19]])("ZGZnYWFzZGFz"), gV[106]],
+           [mo, gV[101]],
+           [(gV[1], dR[gV[19]])("bGFzZWRraGFz"), "u"],
+           [(gV[1], dR[gV[19]])("cW16ZjhrM24="), gV[8]]
```

#### 512. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4923-L4924` → after: `L4987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4987) · [Before (L4923-L4924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4923-L4924)

```diff
-           [BL, OC[104]],
-           [(0, ms[OC[10]])("bmI3ZnEy"), OC[38]]
+           [(gV[1], dR[gV[19]])("bmI3ZnEy"), gV[7]]
```

#### 513. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4926-L4927` → after: `L4989-L4990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4989-L4990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4989-L4990) · [Before (L4926-L4927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4926-L4927)

```diff
-         vL = (0, ms[OC[10]])("bGtxM20="),
-         wL = (0, ms[OC[10]])("bWtxN3" + OC[117]),
+         Ko = (gV[1], dR[gV[19]])("bGtxM20="),
+         Fo = (gV[1], dR[gV[19]])("bWtxN3" + gV[99]),
```

#### 514. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4929-L4930` → after: `L4992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4992) · [Before (L4929-L4930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4929-L4930)

```diff
-         jL = ((...rr) => {
-           rr[OC[0]] = OC[1];
+         so = (() => {
```

#### 515. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4932` → after: `L4994-L4995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4994-L4995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4994-L4995) · [Before (L4932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4932)

```diff
-             return rr[-OC[120]] = OC[7], (rr[-OC[120]] = sr[(0, ms[OC[10]])("V2ViU29ja2V0")]) === OC[8] || void 0 === rr[-OC[120]] ? void 0 : rr[-OC[120]][OC[113] + OC[114]]
+             var UU;
+             return (UU = RU[(gV[1], dR[gV[19]])("V2ViU29ja2V0")]) === gV[18] || UU === void gV[1] ? void gV[1] : UU[gV[96] + gV[97]]
```

#### 516. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4934` → after: `L4997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4997) · [Before (L4934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4934)

```diff
-             return OC[7]
+             return gV[17]
```

#### 517. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4937-L4941` → after: `L5000-L5003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5000-L5003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5000-L5003) · [Before (L4937-L4941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4937-L4941)

```diff
-         gL = ["send", "close", "addEventListener", "removeEventListener", OC[126] + OC[125] + OC[75]],
-         cL = ["onmessage", "onopen", "onclos" + OC[140], "onerro" + OC[121]];
-       let lL = OC[4];
-       const fL = (...rr) => {
-           rr[OC[0]] = OC[1];
+         ro = ["send", "close", "addEventListener", "removeEventListener", gV[108] + gV[107] + gV[101]],
+         ao = ["onmessage", "onopen", "onclos" + gV[13], "onerro" + gV[19]];
+       let Oo = gV[65];
+       const Jo = () => {
```

#### 518. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4943-L4944` → after: `L5005-L5006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5005-L5006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5005-L5006) · [Before (L4943-L4944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4943-L4944)

```diff
-           tr === OC[8] || lL || (lL = xr((() => {
-             if (jL !== OC[7] && (0, ms.M)(tr) !== jL) return OC[14];
+           UU === gV[18] || Oo || (Oo = eU((() => {
+             if (so !== gV[17] && (gV[1], dR[gV[103]])(UU) !== so) return gV[75];
```

#### 519. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4946` → after: `L5008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5008) · [Before (L4946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4946)

```diff
-               if ((0, ms[OC[111]])(ms[OC[122]], tr, [gL[rr]])) return OC[14];
+               if ((gV[1], dR[gV[57]])(dR[gV[104]], UU, [ro[oU]])) return gV[75];
```

#### 520. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4948-L4949` → after: `L5010-L5011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5010-L5011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5010-L5011) · [Before (L4948-L4949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4948-L4949)

```diff
-               if (tr[cL[rr]] !== OC[8] && tr[cL[rr]] !== OC[7]) return OC[14];
-             return OC[4]
+               if (UU[ao[oU]] !== gV[18] && UU[ao[oU]] !== gV[17]) return gV[75];
+             return gV[65]
```

#### 521. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4952-L4953` → after: `L5014-L5015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5014-L5015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5014-L5015) · [Before (L4952-L4953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4952-L4953)

```diff
-         uL = (0, ms[OC[10]])("RXZlbnQ=");
-       let HL = Et[OC[123]][OC[145]],
+         Go = (gV[1], dR[gV[19]])("RXZlbnQ=");
+       let Yo = Qy[gV[105]][gV[124]],
```

#### 522. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4955-L4956` → after: `L5017-L5018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5017-L5018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5017-L5018) · [Before (L4955-L4956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4955-L4956)

```diff
-       const YL = () => EL++ === OC[45] ? (EL = OC[1], qr(OC[4]) ? Et[OC[148]].CheckFuncHit : OC[1]) : OC[1],
-         FL = (0, ms[OC[63]])(OC[8]),
+       const Ao = () => Qo++ === gV[34] ? (Qo = gV[1], PU(gV[65]) ? Qy[gV[71]].CheckFuncHit : gV[1]) : gV[1],
+         Ho = (gV[1], dR[gV[86]])(gV[18]),
```

#### 523. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4959-L4960` → after: `L5021-L5022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5021-L5022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5021-L5022) · [Before (L4959-L4960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4959-L4960)

```diff
-         const zL = (0, ms[OC[111]])(ms.hb, pr, [VL]);
-         FL[VL] = zL >= 99 && zL <= 122 ? zL : OC[1]
+         const UU = (gV[1], dR[gV[57]])(dR.hb, qU, [MU]);
+         Ho[MU] = UU >= 99 && UU <= 122 ? UU : gV[1]
```

#### 524. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4963` → after: `L5025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5025) · [Before (L4963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4963)

```diff
-           return rr[OC[0]] = OC[2], typeof rr[OC[1]] === OC[109] + OC[110] && (0, ms[OC[111]])(ms[OC[124]], rr[OC[3]], [(Lr = rr[OC[1]], (0, ms.m)(ms.w, Lr, []))]) !== OC[8];
+           return UU[gV[0]] = gV[16], typeof UU[gV[1]] === gV[92] + gV[93] && (gV[1], dR[gV[57]])(dR.Y, UU[gV[2]], [(oU = UU[gV[1]], (0, dR.o)(dR.C, oU, []))]) !== gV[18];
```

#### 525. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4969-L4971` → after: `L5031-L5033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5031-L5033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5031-L5033) · [Before (L4969-L4971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4969-L4971)

```diff
-           [WC["Dispat" + OC[125] + OC[75]], () => !nL(EventTarget[OC[113] + OC[114]][OC[126] + OC[125] + OC[75]], DL)],
-           [WC.PerformanceNow, () => !nL(performance[OC[127]], TL)],
-           [WC.DateNow, () => !nL(Date[OC[127]], TL)]
+           [zV["Dispat" + gV[107] + gV[101]], () => !xo(EventTarget[gV[96] + gV[97]][gV[108] + gV[107] + gV[101]], No)],
+           [zV.PerformanceNow, () => !xo(performance[gV[109]], zo)],
+           [zV.DateNow, () => !xo(Date[gV[109]], zo)]
```

#### 526. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4973` → after: `L5035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5035) · [Before (L4973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4973)

```diff
-         WL = (0, ms[OC[63]])(OC[8]);
+         to = (gV[1], dR[gV[86]])(gV[18]);
```

#### 527. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4977-L4978` → after: `L5039-L5040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5039-L5040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5039-L5040) · [Before (L4977-L4978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4977-L4978)

```diff
-           dC(rr[OC[0]] = OC[1], rr[-OC[129]] = OC[8]);
-           const Lr = iC((() => (rr[-OC[129]] = yr(OC[14]), rr[-OC[129]] !== OC[8])));
+           IV(UU[gV[0]] = gV[1], UU[-gV[110]] = gV[18]);
+           const oU = AV((() => (UU[-gV[110]] = hU(gV[75]), UU[-gV[110]] !== gV[18])));
```

#### 528. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4980` → after: `L5042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5042) · [Before (L4980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4980)

```diff
-           return rr[-OC[129]] !== OC[8] && Br === OC[8] && (tr = rr[-OC[129]][OC[42]], pr = rr[-OC[129]][OC[43]], Br = (0, KC.G)(cC(tr, pr))), Lr
+           return UU[-gV[110]] !== gV[18] && pU === gV[18] && (yU = UU[-gV[110]][gV[67]], qU = UU[-gV[110]][gV[68]], pU = (0, RV.A)(sV(yU, qU))), oU
```

#### 529. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4982` → after: `L5044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5044) · [Before (L4982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4982)

```diff
-         [OC[130] + OC[131]]: (...rr) => {
+         [gV[111] + gV[112]]: (...UU) => {
```

#### 530. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4985` → after: `L5047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5047) · [Before (L4985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4985)

```diff
-           if (Lr === OC[2]) return OC[2];
+           if (oU === gV[16]) return gV[16];
```

#### 531. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4987-L4988` → after: `L5049-L5050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5049-L5050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5049-L5050) · [Before (L4987-L4988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/wasmPlay.js#L4987-L4988)

```diff
-           const tr = DC((() => sr[RL] ? OC[47] : OC[1]));
-           return tr !== OC[1] ? tr === OC[47] ? OC[47] : OC[1] : Lr === nC ? OC[1] : Lr === OC[46] ? OC[46] : (gr(), pr = Function[OC[113] + OC[114]], Kr = OC[138], Cr = (...rr) => (rr[OC[0]] = OC[3], rr[OC[1]].writable !== OC[14]), iC((() => {
+           const yU = bV((() => RU[no] ? gV[6] : gV[1]));
+           return yU !== gV[1] ? yU === gV[6] ? gV[6] : gV[1] : oU === HV ? gV[1] : oU === gV[35] ? gV[35] : (sU(), qU = Function[gV[96] + gV[97]], DU = gV[117], VU = (...UU) => (UU[gV[0]] = gV[2], UU[gV[1]].writable !== gV[75]), AV((() => {
```
