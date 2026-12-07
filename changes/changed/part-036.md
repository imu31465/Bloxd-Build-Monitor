# Changed — Bundle Modifications Report (Part 036 / 082)

- **Updated at**: `2026-12-08T00:22 JST`
- **Part**: `36 / 82` (**420** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 035](part-035.md) · [Part 037 →](part-037.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (g2svyd.62c6887b → c6caxy.bad429cd · continued)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c)

#### 29. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L228` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L254) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L228)

```diff
-       return `${Math.floor(ss/60)}:${String(ss%60).padStart(2,"0")}`
+       return `${Math.floor(bb/60)}:${String(bb%60).padStart(2,"0")}`
```

#### 30. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L237` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L263) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L237)

```diff
-           ts((Cs => (null === Cs || void 0 === Cs ? void 0 : Cs.endsAt) === ss && Cs.value === ks ? Cs : {
+           Qb((Lb => (null === Lb || void 0 === Lb ? void 0 : Lb.endsAt) === bb && Lb.value === Yb ? Lb : {
```

#### 31. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L256-L258` → after: `L282-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L282-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L282-L284) · [Before (L256-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L256-L258)

```diff
-   10901: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Es,
+   10909: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Hb,
```

#### 32. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L276` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L302) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L276)

```diff
-   41683: (ss, Cs, ts) => {
+   42185: (bb, Lb, Qb) => {
```

#### 33. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L282` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L308) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L282)

```diff
-       } = ts, Ps = null !== (ks = ss.text) && void 0 !== ks ? ks : ss, Os = (Ps.x / 100 - .5) * os, zs = (Ps.y / 100 - .5) * Es, hs = os / 2 - Cs.x;
+       } = Qb, Sb = null !== (Yb = bb.text) && void 0 !== Yb ? Yb : bb, rb = (Sb.x / 100 - .5) * Vb, fb = (Sb.y / 100 - .5) * Hb, mb = Vb / 2 - Lb.x;
```

#### 34. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L287` → after: `L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L313) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L287)

```diff
-       const ps = Math.min(0 === Os ? 1 / 0 : hs / Math.abs(Os), zs > 0 ? (Es / 2 - Cs.bottom) / zs : zs < 0 ? (Cs.top - Es / 2) / zs : 1 / 0);
+       const Ab = Math.min(0 === rb ? 1 / 0 : mb / Math.abs(rb), fb > 0 ? (Hb / 2 - Lb.bottom) / fb : fb < 0 ? (Lb.top - Hb / 2) / fb : 1 / 0);
```

#### 35. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L300-L305` → after: `L326-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L326-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L326-L331) · [Before (L300-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L300-L305)

```diff
-   39702: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => os,
-       d: () => Es
-     });
-     var ks = ts(49);
+   39712: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Vb,
+       f: () => Hb
+     });
+     var Yb = Qb(73);
```

#### 36. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L338` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L364) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L338)

```diff
-   41629: (ss, Cs, ts) => {
+   42103: (bb, Lb, Qb) => {
```

#### 37. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L341` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L367) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L341)

```diff
-       f: () => Es
+       h: () => Hb
```

#### 38. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L361` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L387) · [Before (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L361)

```diff
-       ks.x === Cs && ks.y === ts || (ks.x = Cs, ks.y = ts, ss.style.translate = `${Cs}vw ${ts}vh`)
+       Yb.x === Lb && Yb.y === Qb || (Yb.x = Lb, Yb.y = Qb, bb.style.translate = `${Lb}vw ${Qb}vh`)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L4)

```diff
-   42918: (ss, Cs, ts) => {
+   43448: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L8)

```diff
-     var ks = ts(36585);
+     var Yb = Qb(36869);
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L12-L14` → after: `L12-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L12-L14) · [Before (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L12-L14)

```diff
-       if ("parenthetical-seconds" === Cs) return ` (${ss}s)`;
-       const ks = `${Math.floor(ss/60)}:${(ss%60).toString().padStart(2,"0")}`;
-       return ts ? `${ts}${ks}` : ks
+       if ("parenthetical-seconds" === Lb) return ` (${bb}s)`;
+       const Yb = `${Math.floor(bb/60)}:${(bb%60).toString().padStart(2,"0")}`;
+       return Qb ? `${Qb}${Yb}` : Yb
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L22` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L22) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L22)

```diff
-       Os.content = [...null !== (Ps = os.baseNametag.content) && void 0 !== Ps ? Ps : [], {
+       rb.content = [...null !== (Sb = Vb.baseNametag.content) && void 0 !== Sb ? Sb : [], {
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L27)

```diff
-         str: `: ${(0,ks.e)(Es)}`
+         str: `: ${(0,Yb.e)(Hb)}`
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L42) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L42)

```diff
-         kD: ss => {
+         pF: bb => {
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L57` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L57) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L57)

```diff
-             if ("content" === os.location) xs.content = [...null !== (ts = os.baseNametag.content) && void 0 !== ts ? ts : [], ps];
+             if ("content" === Vb.location) Fb.content = [...null !== (Qb = Vb.baseNametag.content) && void 0 !== Qb ? Qb : [], Ab];
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L108)

```diff
-   36585: (ss, Cs, ts) => {
+   36869: (bb, Lb, Qb) => {
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L302)

```diff
-           return ts >= 10 ? `${Cs}${ts.toFixed(1).replace(/\.0$/,"")}` : `${Cs}${ts.toFixed(2).replace(/\.?0+$/,"")}`
+           return Qb >= 10 ? `${Lb}${Qb.toFixed(1).replace(/\.0$/,"")}` : `${Lb}${Qb.toFixed(2).replace(/\.?0+$/,"")}`
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L306) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L306)

```diff
-       const os = Cs < 0n ? -Cs : Cs,
+       const Vb = Lb < 0n ? -Lb : Lb,
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L309` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L309) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L309)

```diff
-       if (Ps.length <= ts) return `${Es}${Ps}`;
+       if (Sb.length <= Qb) return `${Hb}${Sb}`;
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L311` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L311) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L311)

```diff
-       if (Os < 3) return `${Es}${Ps}`;
+       if (rb < 3) return `${Hb}${Sb}`;
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L315` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L315) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L315)

```diff
-         return `${Es}${Cs?`${ss}.${Cs}`:ss}e${Ps.length-1}`
+         return `${Hb}${Lb?`${bb}.${Lb}`:bb}e${Sb.length-1}`
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L322` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L322) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L322)

```diff
-       return qs = Ds >= 100 ? Math.floor(Ds).toString() : Ds >= 10 ? Ds.toFixed(1).replace(/\.0$/, "") : Ds.toFixed(2).replace(/\.?0+$/, ""), `${Es}${qs}${hs}`
+       return Xb = wb >= 100 ? Math.floor(wb).toString() : wb >= 10 ? wb.toFixed(1).replace(/\.0$/, "") : wb.toFixed(2).replace(/\.?0+$/, ""), `${Hb}${Xb}${mb}`
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L350` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L350) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L350)

```diff
-           if (ss >= 1e3) return `${ts}${Cs.toExponential(2).replace("e+","e")}`;
+           if (bb >= 1e3) return `${Qb}${Lb.toExponential(2).replace("e+","e")}`;
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L352-L353` → after: `L352-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L352-L353) · [Before (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L352-L353)

```diff
-           return Es = ss >= 100 ? Math.floor(ss).toString() : ss >= 10 ? ss.toFixed(1).replace(/\.0$/, "") : ss.toFixed(2).replace(/\.?0+$/, ""), `${ts}${Es}${os}`
-         } return `${ts}${Cs}`
+           return Hb = bb >= 100 ? Math.floor(bb).toString() : bb >= 10 ? bb.toFixed(1).replace(/\.0$/, "") : bb.toFixed(2).replace(/\.?0+$/, ""), `${Qb}${Hb}${Vb}`
+         } return `${Qb}${Lb}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (117 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844)

#### 1. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L4)

```diff
-   41140: (ss, Cs, ts) => {
+   41641: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L6-L8` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L6-L7) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L6-L8)

```diff
-       c: () => Ds,
-       d: () => ks,
-       h: () => ps,
+       e: () => wb,
+       i: () => Yb,
```

#### 3. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L11)

```diff
-       p: () => Os,
+       o: () => rb,
```

#### 4. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L47)

```diff
-   42349: (ss, Cs, ts) => {
+   42849: (bb, Lb, Qb) => {
```

#### 5. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L75)

```diff
-       b: () => os
+       e: () => Vb
```

#### 6. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L78` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L78) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L78)

```diff
-   42341: (ss, Cs, ts) => {
+   42845: (bb, Lb, Qb) => {
```

#### 7. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L80-L81` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L80-L81) · [Before (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L80-L81)

```diff
-       c: () => os,
-       f: () => ks
+       d: () => Vb,
+       g: () => Yb
```

#### 8. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L197` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L197-L198) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L197)

```diff
-           hat_41: 144
+           hat_41: 144,
+           hat_42: 162
```

#### 9. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L238` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L239) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L238)

```diff
-   40348: (ss, Cs, ts) => {
+   40830: (bb, Lb, Qb) => {
```

#### 10. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L240-L241` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L241-L242) · [Before (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L240-L241)

```diff
-       c: () => Es,
-       g: () => hs,
+       b: () => Hb,
+       e: () => mb,
```

#### 11. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L245-L246` → after: `L246-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L246-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L246-L247) · [Before (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L245-L246)

```diff
-     var ks = ts(110);
-     const os = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0.06},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2 … [truncated]
+     var Yb = Qb(134);
+     const Vb = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2]," … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L254` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L255) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L254)

```diff
-       return null !== (Cs = (0, ks.b)(Ps, ss)) && void 0 !== Cs ? Cs : null
+       return null !== (Lb = (0, Yb.b)(Sb, bb)) && void 0 !== Lb ? Lb : null
```

#### 13. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L259` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L260) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L259)

```diff
-       return null !== (Cs = (0, ks.b)(Os, ss)) && void 0 !== Cs ? Cs : null
+       return null !== (Lb = (0, Yb.b)(rb, bb)) && void 0 !== Lb ? Lb : null
```

#### 14. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L262` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L263) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L262)

```diff
-   42335: (ss, Cs, ts) => {
+   42837: (bb, Lb, Qb) => {
```

#### 15. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L266-L267` → after: `L267-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L267-L268) · [Before (L266-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L266-L267)

```diff
-       g: () => zs,
-       j: () => xs
+       h: () => fb,
+       l: () => Fb
```

#### 16. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L269-L271` → after: `L270-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L270-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L270-L272) · [Before (L269-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L269-L271)

```diff
-     var ks = ts(110),
-       os = ts(3507),
-       Es = ts(42341);
+     var Yb = Qb(134),
+       Vb = Qb(2891),
+       Hb = Qb(42845);
```

#### 17. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L283` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L284) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L283)

```diff
-         }, this.WT = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
+         }, this.Xk = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
```

#### 18. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L293` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L294) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L293)

```diff
-           WT: Os,
+           Xk: rb,
```

#### 19. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L318` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L319) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L318)

```diff
-         return this.started ? Ps.yaw += ((ws = Ms - Ps.yaw) - 2 * Math.PI * Math.round(ws / (2 * Math.PI))) * Math.min(8 * Es, 1) : Ps.yaw = Ms, this.started = !0, Ps.seated = "perched" === Ds && this.perchLocked, Ps.clip = null === (Cs = os.clips) || void 0 === Cs ? void 0 : Cs[ … [truncated]
+         return this.started ? Sb.yaw += ((ab = ib - Sb.yaw) - 2 * Math.PI * Math.round(ab / (2 * Math.PI))) * Math.min(8 * Hb, 1) : Sb.yaw = ib, this.started = !0, Sb.seated = "perched" === wb && this.perchLocked, Sb.clip = null === (Lb = Vb.clips) || void 0 === Lb ? void 0 : Lb[ … [truncated]
```

#### 20. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L351` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L352) · [Before (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L351)

```diff
-       let ts = Es.f;
+       let Qb = Hb.g;
```

#### 21. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L355` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L356) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L355)

```diff
-         const zs = (0, ks.b)(Es.c[Os], Ps);
+         const fb = (0, Yb.b)(Hb.d[rb], Sb);
```

#### 22. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L358` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L359) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L358)

```diff
-       return (ts - Es.f) / 64
+       return (Qb - Hb.g) / 64
```

#### 23. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L363` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L364) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L363)

```diff
-       const ks = null !== (ts = null === ss || void 0 === ss ? void 0 : ss.attachments) && void 0 !== ts ? ts : [];
+       const Yb = null !== (Qb = null === bb || void 0 === bb ? void 0 : bb.attachments) && void 0 !== Qb ? Qb : [];
```

#### 24. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L375` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L376) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L375)

```diff
-   6714: (ss, Cs, ts) => {
+   6870: (bb, Lb, Qb) => {
```

#### 25. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L377-L378` → after: `L378-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L378-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L378-L379) · [Before (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L377-L378)

```diff
-       c: () => Ks,
-       g: () => cs
+       e: () => Ib,
+       h: () => jb
```

#### 26. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L380-L381` → after: `L381-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L381-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L381-L382) · [Before (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L380-L381)

```diff
-     var ks = ts(6716),
-       os = ts(392);
+     var Yb = Qb(6878),
+       Vb = Qb(430);
```

#### 27. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L392-L394` → after: `L393-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L393-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L393-L395) · [Before (L392-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L392-L394)

```diff
-       Hs = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${fs}$`),
-       Ts = new RegExp(`[?\uff1f]${fs}$`),
-       Ms = new RegExp(`[!\uff01]${fs}$`),
+       Tb = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Gb}$`),
+       kb = new RegExp(`[?\uff1f]${Gb}$`),
+       ib = new RegExp(`[!\uff01]${Gb}$`),
```

#### 28. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L397-L398` → after: `L398-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L398-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L398-L399) · [Before (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L397-L398)

```diff
-       As = new RegExp(`[${Xs}]`),
-       Ss = new RegExp(`[${Xs}]|[^${Xs}]+`, "g"),
+       Nb = new RegExp(`[${lb}]`),
+       sb = new RegExp(`[${lb}]|[^${lb}]+`, "g"),
```

#### 29. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L413` → after: `L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L414) · [Before (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L413)

```diff
-       const os = null !== (Cs = ts.match(us)) && void 0 !== Cs ? Cs : [];
+       const Vb = null !== (Lb = Qb.match(xb)) && void 0 !== Lb ? Lb : [];
```

#### 30. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L416` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L417) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L416)

```diff
-         const ss = null !== (Es = null === (Ps = ts.match(/\p{L}/gu)) || void 0 === Ps ? void 0 : Ps.length) && void 0 !== Es ? Es : 0;
+         const bb = null !== (Hb = null === (Sb = Qb.match(/\p{L}/gu)) || void 0 === Sb ? void 0 : Sb.length) && void 0 !== Hb ? Hb : 0;
```

#### 31. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L435-L436` → after: `L436-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L436-L437) · [Before (L435-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L435-L436)

```diff
-       const qs = Cs && (0, ks.h)(Cs),
-         fs = null !== (ts = null === qs || void 0 === qs ? void 0 : qs.syllableMs) && void 0 !== ts ? ts : ks.e,
+       const Xb = Lb && (0, Yb.l)(Lb),
+         Gb = null !== (Qb = null === Xb || void 0 === Xb ? void 0 : Xb.syllableMs) && void 0 !== Qb ? Qb : Yb.e,
```

#### 32. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L439` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L440) · [Before (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L439)

```diff
-           for (const ks of (0, os.pc)(ss))
+           for (const Yb of (0, Vb.lc)(bb))
```

#### 33. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L459` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L460) · [Before (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L459)

```diff
-                 for (const os of null !== (ts = ss.match(Ss)) && void 0 !== ts ? ts : []) {
+                 for (const Vb of null !== (Qb = bb.match(sb)) && void 0 !== Qb ? Qb : []) {
```

#### 34. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L482` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L483) · [Before (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L482)

```diff
-       const as = [];
+       const Kb = [];
```

#### 35. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L486` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L487) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L486)

```diff
-         const ss = null !== (Bs = null === (bs = ks.at(-1)) || void 0 === bs ? void 0 : bs.text) && void 0 !== Bs ? Bs : "",
+         const bb = null !== (Mb = null === (ob = Yb.at(-1)) || void 0 === ob ? void 0 : ob.text) && void 0 !== Mb ? Mb : "",
```

#### 36. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L500` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L501) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L500)

```diff
-             Ps += ns(`${ls(Ms.text)}|${os}`) * Es.variationSemitones;
+             Sb += zb(`${gb(ib.text)}|${Vb}`) * Hb.variationSemitones;
```

#### 37. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L504` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L505) · [Before (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L504)

```diff
-             ts && (Ps += Es.exclaimLiftSemitones, As *= Os), Cs && Ts === Xs && (Ps += Es.questionRiseSemitones * (ks > 1 ? .5 + .5 * os / (ks - 1) : 1), os === ks - 1 && (ws = Math.abs(ws) + Es.questionRiseSemitones / 2)), ss && Vs(Ms.text) && (Ps += hs * Hs, As *= zs), ks > 1 & … [truncated]
+             Qb && (Sb += Hb.exclaimLiftSemitones, Nb *= rb), Lb && kb === lb && (Sb += Hb.questionRiseSemitones * (Yb > 1 ? .5 + .5 * Vb / (Yb - 1) : 1), Vb === Yb - 1 && (ab = Math.abs(ab) + Hb.questionRiseSemitones / 2)), bb && Jb(ib.text) && (Sb += mb * Tb, Nb *= fb), Yb > 1 & … [truncated]
```

#### 38. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L512` → after: `L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L513) · [Before (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L512)

```diff
-           Fs += ks * fs + (Hs.test(Ms.text) ? Ps : ws.test(Ms.text) ? Es : 0)
+           pb += Yb * Gb + (Tb.test(ib.text) ? Sb : ab.test(ib.text) ? Hb : 0)
```

#### 39. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L516` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L517) · [Before (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L516)

```diff
-         pieces: Xs.map((ss => "space" === ss.kind ? ss : "icon" === ss.kind ? {
+         pieces: lb.map((bb => "space" === bb.kind ? bb : "icon" === bb.kind ? {
```

#### 40. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L525` → after: `L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L526) · [Before (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L525)

```diff
-         blips: as
+         blips: Kb
```

#### 41. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L528-L530` → after: `L529-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L529-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L529-L531) · [Before (L528-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L528-L530)

```diff
-     var as = ts(1428),
-       Fs = ts(1464),
-       Bs = ts(2354);
+     var Kb = Qb(1477),
+       pb = Qb(1518),
+       Mb = Qb(2421);
```

#### 42. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L534-L535` → after: `L535-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L535-L536) · [Before (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L534-L535)

```diff
-       const Cs = Fs.g.get().getCurrentLanguageCode();
-       return (0, as.v)(Cs, ss.translationKey, (0, as.s)(ss.params, Bs.c.shown))
+       const Lb = pb.f.get().getCurrentLanguageCode();
+       return (0, Kb.w)(Lb, bb.translationKey, (0, Kb.t)(bb.params, Mb.c.shown))
```

#### 43. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L539-L540` → after: `L540-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L540-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L540-L541) · [Before (L539-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L539-L540)

```diff
-       const Cs = void 0 === ss.voice ? null : (0, ks.l)(ss.voice),
-         ts = Cs && (0, ks.h)(Cs);
+       const Lb = void 0 === bb.voice ? null : (0, Yb.o)(bb.voice),
+         Qb = Lb && (0, Yb.l)(Lb);
```

#### 44. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L557` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L558) · [Before (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L557)

```diff
-   6722: (ss, Cs, ts) => {
+   6885: (bb, Lb, Qb) => {
```

#### 45. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L559-L560` → after: `L560-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L560-L561) · [Before (L559-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L559-L560)

```diff
-       e: () => ps,
-       i: () => xs
+       b: () => Ab,
+       c: () => Fb
```

#### 46. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L562-L563` → after: `L563-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L563-L564) · [Before (L562-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L562-L563)

```diff
-     var ks = ts(6727),
-       os = ts(12);
+     var Yb = Qb(6887),
+       Vb = Qb(23);
```

#### 47. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L628` → after: `L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L629) · [Before (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L628)

```diff
-   42321: (ss, Cs, ts) => {
+   42834: (bb, Lb, Qb) => {
```

#### 48. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L633` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L634) · [Before (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L633)

```diff
-     var ks = ts(404);
+     var Yb = Qb(445);
```

#### 49. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L652` → after: `L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L653) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L652)

```diff
-               color: ks.I.redUiText
+               color: Yb.G.redUiText
```

#### 50. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L658-L659` → after: `L659-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L659-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L659-L660) · [Before (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L658-L659)

```diff
-     var Es = ts(3402),
-       Ps = ts(727);
+     var Hb = Qb(3524),
+       Sb = Qb(773);
```

#### 51. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L771` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L772) · [Before (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L771)

```diff
-           if (ss !== Ps.F) return;
+           if (bb !== Sb.z) return;
```

#### 52. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L793-L794` → after: `L794-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L794-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L794-L795) · [Before (L793-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L793-L794)

```diff
-     var ws = ts(6722),
-       Xs = ts(6714);
+     var ab = Qb(6885),
+       lb = Qb(6870);
```

#### 53. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L815-L816` → after: `L816-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L816-L817) · [Before (L815-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L815-L816)

```diff
-           } = (0, Xs.g)(Es);
-           Os && (ks = (0, ws.i)(Os, Ps.blips))
+           } = (0, lb.h)(Hb);
+           rb && (Yb = (0, ab.c)(rb, Sb.blips))
```

#### 54. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L821` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L822) · [Before (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L821)

```diff
-     var Ss = ts(42327);
+     var sb = Qb(42176);
```

#### 55. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L835` → after: `L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L836) · [Before (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L835)

```diff
-       const Os = ((null !== (ks = ss.getMetaInfo(ts).rot) && void 0 !== ks ? ks : 1) - 1) * Math.PI / 2,
+       const rb = ((null !== (Yb = bb.getMetaInfo(Qb).rot) && void 0 !== Yb ? Yb : 1) - 1) * Math.PI / 2,
```

#### 56. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L861` → after: `L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L862) · [Before (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L861)

```diff
-     const as = [.12, .025, .12],
+     const Kb = [.12, .025, .12],
```

#### 57. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L905` → after: `L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L906) · [Before (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L905)

```diff
-         let os = this.smokes.find((ss => ss.pos[0] === Cs[0] && ss.pos[1] === Cs[1] && ss.pos[2] === Cs[2] && ss.Yp === ts));
+         let Vb = this.smokes.find((bb => bb.pos[0] === Lb[0] && bb.pos[1] === Lb[1] && bb.pos[2] === Lb[2] && bb.wA === Qb));
```

#### 58. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L908` → after: `L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L909) · [Before (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L908)

```diff
-             Yp: ts,
+             wA: Qb,
```

#### 59. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L914` → after: `L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L915) · [Before (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L914)

```diff
-           const Cs = this.smokes.reduce(((ss, Cs) => Cs.endMs < ss.endMs ? Cs : ss));
+           const Lb = this.smokes.reduce(((bb, Lb) => Lb.endMs < bb.endMs ? Lb : bb));
```

#### 60. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L926` → after: `L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L927) · [Before (L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L926)

```diff
-           const [ks, os, Es] = Cs.pos, Ps = ts < Cs.endMs && ss.getBlockId(ks, os, Es) === Cs.Yp;
+           const [Yb, Vb, Hb] = Lb.pos, Sb = Qb < Lb.endMs && bb.getBlockId(Yb, Vb, Hb) === Lb.wA;
```

#### 61. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L957` → after: `L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L958) · [Before (L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L957)

```diff
-         for (const ts of null !== (Cs = this.puffers) && void 0 !== Cs ? Cs : []) {
+         for (const Qb of null !== (Lb = this.puffers) && void 0 !== Lb ? Lb : []) {
```

#### 62. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L970` → after: `L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L971) · [Before (L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L970)

```diff
-           return new Ss.h(Cs, Math.ceil(4 * ks), as)
+           return new sb.e(Lb, Math.ceil(4 * Yb), Kb)
```

#### 63. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L987` → after: `L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L988) · [Before (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L987)

```diff
-           ts === Ps.J && Cs.start(ss, ks)
+           Qb === Sb.C && Lb.start(bb, Yb)
```

#### 64. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L997-L1000` → after: `L998-L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L998-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L998-L1001) · [Before (L997-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L997-L1000)

```diff
-     var Ks = ts(831),
-       Rs = ts(40348),
-       Ls = ts(42335),
-       gs = ts(42349);
+     var Ib = Qb(901),
+       Eb = Qb(40830),
+       Ob = Qb(42837),
+       Bb = Qb(42849);
```

#### 65. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1019-L1020` → after: `L1020-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1020-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1020-L1021) · [Before (L1019-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1019-L1020)

```diff
-         this.model.setPose(ks.pos, ks.yaw + Math.PI), this.model.setClip(null !== (Cs = ks.clip) && void 0 !== Cs ? Cs : null);
-         const os = ks.seated ? ts : null;
+         this.model.setPose(Yb.pos, Yb.yaw + Math.PI), this.model.setClip(null !== (Lb = Yb.clip) && void 0 !== Lb ? Lb : null);
+         const Vb = Yb.seated ? Qb : null;
```

#### 66. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1037` → after: `L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1038) · [Before (L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1037)

```diff
-         return this.trailAllowed && null !== (Cs = ss.trail) && void 0 !== Cs ? Cs : null
+         return this.trailAllowed && null !== (Lb = bb.trail) && void 0 !== Lb ? Lb : null
```

#### 67. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1053` → after: `L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1054) · [Before (L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1053)

```diff
-           ss: this.wearer,
+           RY: this.wearer,
```

#### 68. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1072` → after: `L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1073) · [Before (L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1072)

```diff
-           if ((0, Ls.j)(ks, Cs, ss.offset, Math.sin(ts), Math.cos(ts)), this.particles) this.particles.moveTo(ks, this.half);
+           if ((0, Ob.l)(Yb, Lb, bb.offset, Math.sin(Qb), Math.cos(Qb)), this.particles) this.particles.moveTo(Yb, this.half);
```

#### 69. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1074` → after: `L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1075) · [Before (L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1074)

```diff
-             const Cs = (0, gs.b)(ss);
+             const Lb = (0, Bb.e)(bb);
```

#### 70. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1094` → after: `L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1095) · [Before (L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1094)

```diff
-         const Cs = (0, Rs.g)(this.name),
+         const Lb = (0, Eb.e)(this.name),
```

#### 71. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1161` → after: `L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1162) · [Before (L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1161)

```diff
-                 zs = void 0 !== Es.aura && (0, Rs.g)(Es.aura) ? Es.aura : null;
+                 fb = void 0 !== Hb.aura && (0, Eb.e)(Hb.aura) ? Hb.aura : null;
```

#### 72. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1170-L1171` → after: `L1171-L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1171-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1171-L1172) · [Before (L1170-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1170-L1171)

```diff
-                 petDist: null === Os ? 1 / 0 : hs - (null !== ps && void 0 !== ps && ps.pet ? Zs : 0),
-                 auraDist: null === zs ? 1 / 0 : hs - (null !== ps && void 0 !== ps && ps.aura ? Zs : 0)
+                 petDist: null === rb ? 1 / 0 : mb - (null !== Ab && void 0 !== Ab && Ab.pet ? cb : 0),
+                 auraDist: null === fb ? 1 / 0 : mb - (null !== Ab && void 0 !== Ab && Ab.aura ? cb : 0)
```

#### 73. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1190` → after: `L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1191) · [Before (L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1190)

```diff
-               const ts = null !== (xs = Cs.get(os)) && void 0 !== xs ? xs : {
+               const Qb = null !== (Fb = Lb.get(Vb)) && void 0 !== Fb ? Fb : {
```

#### 74. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1195-L1196` → after: `L1196-L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1196-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1196-L1197) · [Before (L1195-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1195-L1196)

```diff
-                 ks = Es.has(os) ? Ps : null,
-                 Os = zs.has(os) ? Xs : null;
+                 Yb = Hb.has(Vb) ? Sb : null,
+                 rb = fb.has(Vb) ? lb : null;
```

#### 75. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1210` → after: `L1211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1211) · [Before (L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1210)

```diff
-     var sC = ts(10912);
+     var Rb = Qb(10924);
```

#### 76. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1213` → after: `L1214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1214) · [Before (L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1213)

```diff
-     var kC = ts(2009);
+     var LL = Qb(2081);
```

#### 77. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1304` → after: `L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1305) · [Before (L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1304)

```diff
-           Ps.seen = !0, zs[0] = Os[0], zs[1] = Os[1], zs[2] = Os[2], hs && (Ps.lastMovingAt = Cs), null !== Ps.particles && (!ps || Cs - Ps.lastMovingAt > 500) && (Ps.particles.stop(), Ps.particles = null, ks--), hs && ps && null === Ps.particles && ks < 32 && (Ps.particles = ss. … [truncated]
+           Sb.seen = !0, fb[0] = rb[0], fb[1] = rb[1], fb[2] = rb[2], mb && (Sb.lastMovingAt = Lb), null !== Sb.particles && (!Ab || Lb - Sb.lastMovingAt > 500) && (Sb.particles.stop(), Sb.particles = null, Yb--), mb && Ab && null === Sb.particles && Yb < 32 && (Sb.particles = bb. … [truncated]
```

#### 78. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1327` → after: `L1328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1328) · [Before (L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1327)

```diff
-           if (ts === CC) Cs.sD(ss, ks);
+           if (Qb === db) Lb.JF(bb, Yb);
```

#### 79. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1330-L1331` → after: `L1331-L1332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1331-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1331-L1332) · [Before (L1330-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1330-L1331)

```diff
-               Cs = `${ss.id}|${ss.value}`;
-             DC.has(Cs) || (DC.add(Cs), (0, kC.f)({
+               Lb = `${bb.id}|${bb.value}`;
+             AL.has(Lb) || (AL.add(Lb), (0, LL.e)({
```

#### 80. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1337-L1493` → after: `L1338-L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1338-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1338-L1339) · [Before (L1337-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1337-L1493)

```diff
-         kD() {
-           Cs.kD(ss)
-         },
-         onClose() {
-           Cs.dispose()
-         }
-       }
-     }
-     var fC = ts(40858);
-     const HC = 17,
-       TC = Math.ceil(4.25),
-       MC = 64,
-       wC = {
-         colours: [
-           [255, 205, 95],
-           [255, 120, 35]
- ... (141 more removed lines; see GitHub link above)
+         pF() {
+           Lb.pF(bb)
```

#### 81. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1500` → after: `L1346-L1347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1346-L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1346-L1347) · [Before (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1500)

```diff
-     var bC = ts(39982);
+     var wL = Qb(42169),
+       XL = Qb(40424);
```

#### 82. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1502-L1503` → after: `L1349-L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1349-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1349-L1350) · [Before (L1502-L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1502-L1503)

```diff
-     var KC = ts(41140),
-       RC = ts(41655);
+     var TL = Qb(41641),
+       kL = Qb(42140);
```

#### 83. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1515-L1516` → after: `L1362-L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1362-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1362-L1363) · [Before (L1515-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1515-L1516)

```diff
-       WC = (KC.j + gC) / KC.j,
-       iC = (0, KC.c)().map((ss => {
+       sL = (TL.m + aL) / TL.m,
+       xL = (0, TL.e)().map((bb => {
```

#### 84. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1539` → after: `L1386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1386) · [Before (L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1539)

```diff
-         }) : ks && (ts[Cs] = (0, RC.q)(ss, iC, rC[Cs], ks))
+         }) : Yb && (Qb[Lb] = (0, kL.p)(bb, xL, zL[Lb], Yb))
```

#### 85. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1553-L1554` → after: `L1400-L1401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1400-L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1400-L1401) · [Before (L1553-L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1553-L1554)

```diff
-               } = (0, ks.sc)(Es, Ps), Os = [os[0] + 1, os[1] + 1, os[2] + 1], zs = [(ts[0] + Os[0]) / 2, (ts[1] + Os[1]) / 2, (ts[2] + Os[2]) / 2], hs = [Os[0] - ts[0] + 2 * gC, Os[1] - ts[1] + 2 * gC, Os[2] - ts[2] + 2 * gC];
-               Cs = [(0, RC.m)(ss, [
+               } = (0, Yb.hc)(Hb, Sb), rb = [Vb[0] + 1, Vb[1] + 1, Vb[2] + 1], fb = [(Qb[0] + rb[0]) / 2, (Qb[1] + rb[1]) / 2, (Qb[2] + rb[2]) / 2], mb = [rb[0] - Qb[0] + 2 * aL, rb[1] - Qb[1] + 2 * aL, rb[2] - Qb[2] + 2 * aL];
+               Lb = [(0, kL.n)(bb, [
```

#### 86. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1556` → after: `L1403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1403) · [Before (L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1556)

```diff
-               ], yC), (0, RC.m)(ss, (0, RC.r)(ts, Os, LC), UC)]
+               ], NL), (0, kL.n)(bb, (0, kL.r)(Qb, rb, iL), lL)]
```

#### 87. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1558` → after: `L1405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1405) · [Before (L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1558)

```diff
-             os(0, Es), os(1, (0, bC.f)(Es, Ps) ? null : Ps)
+             Vb(0, Hb), Vb(1, (0, XL.g)(Hb, Sb) ? null : Sb)
```

#### 88. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1571` → after: `L1418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1418) · [Before (L1571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1571)

```diff
-         lavaParticles: BC(ks.localPlayerId),
+         lavaParticles: (0, wL.d)(Yb.localPlayerId),
```

#### 89. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1579` → after: `L1426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1426) · [Before (L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1579)

```diff
-       for (const os of [ss, ...null !== Cs && void 0 !== Cs ? Cs : []]) try {
+       for (const Vb of [bb, ...null !== Lb && void 0 !== Lb ? Lb : []]) try {
```

#### 90. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1587` → after: `L1434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1434) · [Before (L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1587)

```diff
-   41655: (ss, Cs, ts) => {
+   42140: (bb, Lb, Qb) => {
```

#### 91. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1589-L1590` → after: `L1436-L1437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1436-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1436-L1437) · [Before (L1589-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1589-L1590)

```diff
-       b: () => zs,
-       d: () => Ps,
+       c: () => fb,
+       f: () => Sb,
```

#### 92. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1592-L1594` → after: `L1439-L1441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1439-L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1439-L1441) · [Before (L1592-L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1592-L1594)

```diff
-       k: () => hs,
-       m: () => xs,
-       q: () => Ds,
+       j: () => mb,
+       n: () => Fb,
+       p: () => wb,
```

#### 93. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1686` → after: `L1533-L1848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1533-L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1533-L1848) · [Before (L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1686)

```diff
-   10912: (ss, Cs, ts) => {
+   42169: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => cb
+     });
+     var Yb = Qb(954),
+       Vb = Qb(111),
+       Hb = Qb(3524),
+       Sb = Qb(41369),
+       rb = Qb(42176),
+       fb = Qb(901),
+       mb = Qb(39763),
+       Ab = Qb(30);
+     const Fb = [.5, .75],
+       wb = [.9, 1.1],
+       Xb = fb.f.Xi * fb.f.playerEyeToHeightRatio;
+     class Gb {
+ ... (300 more added lines; see GitHub link above)
```

#### 94. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1691` → after: `L1853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1853) · [Before (L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1691)

```diff
-     var ks = ts(14);
+     var Yb = Qb(30);
```

#### 95. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1697` → after: `L1859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1859) · [Before (L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1697)

```diff
-           "Air" === Os && ks.j.vx(os)
+           "Air" === rb && Yb.i.YF(Vb)
```

#### 96. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1702` → after: `L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1864) · [Before (L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1702)

```diff
-   42327: (ss, Cs, ts) => {
+   42176: (bb, Lb, Qb) => {
```

#### 97. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1704-L1705` → after: `L1866-L1867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1866-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1866-L1867) · [Before (L1704-L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1704-L1705)

```diff
-       e: () => ks,
-       h: () => Es
+       d: () => Yb,
+       e: () => Hb
```

#### 98. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1713` → after: `L1875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1875) · [Before (L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1713)

```diff
-         this.style = ss, this.capacity = Cs, this.half = ts, this.particles = null, this.lastFrame = -1
+         this.style = bb, this.capacity = Lb, this.half = Qb, this.particles = null, this.lastFrame = -1, this.hidden = !1
```

#### 99. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1717` → after: `L1879-L1880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1879-L1880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1879-L1880) · [Before (L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1717)

```diff
-         return ts !== this.lastFrame && (this.lastFrame = ts, this.particles || (this.particles = ss.createParticles(function(ss, Cs) {
+         return Qb !== this.lastFrame && (this.lastFrame = Qb, this.hidden || (this.particles || (this.particles = bb.createParticles(function(bb, Lb) {
+           var Qb;
```

#### 100. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1721` → after: `L1884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1884) · [Before (L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1721)

```diff
-           ] = ss.colours;
+           ] = bb.colours, [Fb, wb] = "number" === typeof bb.alpha ? [bb.alpha, bb.alpha] : bb.alpha;
```

#### 101. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1723` → after: `L1886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1886) · [Before (L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1723)

```diff
-             texture: ss.soft ? os : "square_particle",
+             texture: null !== (Qb = bb.texture) && void 0 !== Qb ? Qb : bb.soft ? Vb : "square_particle",
```

#### 102. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1737-L1738` → after: `L1900-L1901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1900-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1900-L1901) · [Before (L1737-L1738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1737-L1738)

```diff
-               minColor: [ts, Es, Ps, ss.alpha],
-               maxColor: [Os, zs, hs, ss.alpha]
+               minColor: [Hb, Sb, rb, Fb],
+               maxColor: [fb, mb, Ab, wb]
```

#### 103. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1749` → after: `L1912-L1915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1912-L1915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1912-L1915) · [Before (L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1749)

```diff
-         })), this.particles.moveTo(Cs, this.half), this.particles.emit(Es), !0)
+         })), this.particles.moveTo(Lb, this.half), this.particles.emit(Hb)), !0)
+       }
+       hide() {
+         this.hidden = !0, this.dispose()
```

#### 104. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1757` → after: `L1923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1923) · [Before (L1757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1757)

```diff
-   39982: (ss, Cs, ts) => {
+   40424: (bb, Lb, Qb) => {
```

#### 105. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1759` → after: `L1925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1925) · [Before (L1759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1759)

```diff
-       return null === ss || null === Cs ? ss === Cs : ss[0] === Cs[0] && ss[1] === Cs[1] && ss[2] === Cs[2]
+       return null === bb || null === Lb ? bb === Lb : bb[0] === Lb[0] && bb[1] === Lb[1] && bb[2] === Lb[2]
```

#### 106. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1766-L1767` → after: `L1932-L1933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1932-L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1932-L1933) · [Before (L1766-L1767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1766-L1767)

```diff
-       e: () => os,
-       f: () => ks
+       c: () => Vb,
+       g: () => Yb
```

#### 107. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1770` → after: `L1936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1936) · [Before (L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1770)

```diff
-   40858: (ss, Cs, ts) => {
+   41369: (bb, Lb, Qb) => {
```

#### 108. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1775-L1780` → after: `L1945-L1946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1945-L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1945-L1946) · [Before (L1775-L1780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1775-L1780)

```diff
-       o: () => qs,
-       r: () => xs,
-       v: () => Os,
-       w: () => Ms,
-       y: () => zs,
-       z: () => Ds
+       l: () => fb,
+       o: () => wb
```

#### 109. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1782-L1785` → after: `L1948-L1951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1948-L1951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1948-L1951) · [Before (L1782-L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1782-L1785)

```diff
-     var ks = ts(11656),
-       os = ts(11557);
-     const Es = ks.l.map((ss => {
-         const Cs = (0, ks.h)(ss.source, ss.reach).map((ss => os.g[ss].id)),
+     var Yb = Qb(11577),
+       Vb = Qb(11506);
+     const Hb = Yb.s.map((bb => {
+         const Lb = (0, Yb.l)(bb.source, bb.reach).map((bb => Vb.f[bb].id)),
```

#### 110. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1793-L1794` → after: `L1959-L1960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1959-L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1959-L1960) · [Before (L1793-L1794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1793-L1794)

```diff
-           sourceId: os.g[ss.source].id,
-           fallingId: os.g[(0, ks.g)(ss.source)].id,
+           sourceId: Vb.f[bb.source].id,
+           fallingId: Vb.f[(0, Yb.i)(bb.source)].id,
```

#### 111. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1797` → after: `L1963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1963) · [Before (L1797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1797)

```diff
-           stillId: os.g[ss.still].id
+           stillId: Vb.f[bb.still].id
```

#### 112. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1831` → after: `L1997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1997) · [Before (L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1831)

```diff
-       return null !== (Cs = null === (ts = zs(ss)) || void 0 === ts ? void 0 : ts.kind.family) && void 0 !== Cs ? Cs : Ds(ss)
+       return null !== (Lb = null === (Qb = fb(bb)) || void 0 === Qb ? void 0 : Qb.kind.family) && void 0 !== Lb ? Lb : wb(bb)
```

#### 113. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1836` → after: `L2002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R2002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L2002) · [Before (L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1836)

```diff
-       return null === ss ? null : null !== (Cs = ps.get(ss)) && void 0 !== Cs ? Cs : null
+       return null === bb ? null : null !== (Lb = Ab.get(bb)) && void 0 !== Lb ? Lb : null
```

#### 114. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1838` → after: `L2004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R2004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L2004) · [Before (L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1838)

```diff
-     os.g.Obsidian.id, os.g["Messy Stone"].id;
+     Vb.f.Obsidian.id, Vb.f["Messy Stone"].id;
```

#### 115. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1868` → after: `L2034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R2034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L2034) · [Before (L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1868)

```diff
-   6716: (ss, Cs, ts) => {
+   6878: (bb, Lb, Qb) => {
```

#### 116. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1873-L1874` → after: `L2038-L2040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R2038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L2038-L2040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L2038-L2040) · [Before (L1873-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1873-L1874)

```diff
-       h: () => zs,
-       l: () => Ps
+       k: () => Hb,
+       l: () => fb,
+       o: () => Sb
```

#### 117. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L2018` → after: `L2184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R2184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L2184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L2184) · [Before (L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L2018)

```diff
-       return "string" !== typeof ss ? ss : Object.hasOwn(Es, ss) ? Es[ss] : null
+       return "string" !== typeof bb ? bb : Object.hasOwn(Hb, bb) ? Hb[bb] : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/controller.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/controller.js` (973 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2)

#### 1. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6-L8` → after: `L102-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L102-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L102-L104) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L6-L8)

```diff
-       e: () => bs,
-       h: () => Gs,
-       k: () => as
+       d: () => Gb,
+       g: () => Xb,
+       i: () => wb
```

#### 2. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L10-L24` → after: `L106-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L106-L107) · [Before (L10-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L10-L24)

```diff
-     var ks = ts(49),
-       os = ts(5982),
-       Es = ts(1343),
-       Ps = ts(1762),
-       Os = ts(14),
-       zs = ts(5345),
-       hs = ts(3516),
-       ps = ts(727),
-       xs = ts(4059),
-       Ds = ts(2347),
-       qs = ts(2418),
-       fs = ts(1428),
-       Hs = ts(12),
-       Ts = ts(1974),
-       Ms = ts(1325),
+     Qb(73);
+     var Yb = Qb(1385),
```

#### 3. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L26-L27` → after: `L109-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L109-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L109-L221) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L26-L27)

```diff
-       Xs = ts(10985),
-       As = ts(10988),
+       Hb = Qb(773),
+       Sb = Qb(2896),
+       rb = Qb(1477),
+       fb = Qb(4397),
+       mb = Qb(10987),
+       Ab = Qb(1569);
+ 
+     function Fb(bb) {
+       return (0, mb.s)(bb, Hb.m, mb.e, mb.h, mb.k)
+     }
+ 
+     function wb(bb) {
+       const Lb = [];
+       for (let Yb = 0; Yb < Hb.m; Yb++) {
+         var Qb;
+         Lb.push(null !== (Qb = bb[Yb]) && void 0 !== Qb ? Qb : null)
+ ... (97 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L29-L32` → after: `L223-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L223-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L223-L228) · [Before (L29-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L29-L32)

```diff
-       us = ts(10897),
-       ns = ts(11001),
-       vs = ts(4434),
-       ls = (ts(11004), ts(1516));
+       Nb = Qb(10987),
+       sb = Qb(10999),
+       xb = Qb(10907),
+       zb = Qb(11005),
+       Pb = Qb(4055),
+       gb = (Qb(11007), Qb(1569));
```

#### 5. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L39` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L235) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L39)

```diff
-     function as() {
+     function Kb() {
```

#### 6. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L44-L48` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L240) · [Before (L44-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L44-L48)

```diff
-       return "inGame" === Hs.c.get("gameState") && !(0, Ts.p)()
-     }
- 
-     function Bs(ss) {
-       return (0, As.v)(ss, ps.p, As.g, As.j, As.m)
+       return "inGame" === Gb.c.get("gameState") && !(0, Tb.o)()
```

#### 7. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L55-L56` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L247-L248) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L55-L56)

```diff
-       } = (0, Es.b)(), [ts, Hs] = (0, ks.useState)(null), [Ms, Gs] = (0, ks.useState)(null), as = (0, ks.useRef)(null), bs = (0, ks.useCallback)((ss => {
-         as.current = ss, Gs(ss)
+       } = (0, Hb.e)(), [Qb, Gb] = (0, Yb.useState)(null), [kb, eb] = (0, Yb.useState)(null), Kb = (0, Yb.useRef)(null), Mb = (0, Yb.useCallback)((bb => {
+         Kb.current = bb, eb(bb)
```

#### 8. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L60-L67` → after: `L252-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L252-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L252-L255) · [Before (L60-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L60-L67)

```diff
-       }), [Ls, gs] = (0, ks.useState)(0), Us = (0, ks.useMemo)((() => function(ss) {
-         const Cs = [];
-         for (let ks = 0; ks < ps.p; ks++) {
-           var ts;
-           Cs.push(null !== (ts = ss[ks]) && void 0 !== ts ? ts : null)
-         }
-         return Cs
-       }((0, xs.m)(Cs.getPlayerCosmetics().emote))), [Cs, Ls]);
+       }), [Eb, Ob] = (0, Yb.useState)(0), Bb = (0, Yb.useMemo)((() => {
+         const bb = (0, Pb.n)(Lb);
+         return (0, ab.i)(bb)
+       }), [Lb, Eb, Lb.getOwnedCosmeticPacks(), Lb.dailyDrop]);
```

#### 9. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L69` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L257) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L69)

```diff
-         ss.some((ss => ss.local && "emote" === ss.sk)) && gs((ss => ss + 1))
+         bb.some((bb => bb.local && "emote" === bb.qV)) && Ob((bb => bb + 1))
```

#### 10. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L74` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L262) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L74)

```diff
-           "pad" === ss && (0, Ss.g)(), ys.current = Cs, Rs.current = {
+           "pad" === bb && (0, sb.h)(), hb.current = Lb, Ib.current = {
```

#### 11. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L87` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L275) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L87)

```diff
-           const Cs = (0, hs.j)(ss),
+           const Lb = (0, mb.e)(bb),
```

#### 12. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L89` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L277) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L89)

```diff
-             ks = ts ? 600 : Math.ceil(1e3 * Cs.animation.animation_length / hs.d) + 200;
+             Yb = Qb ? 600 : Math.ceil(1e3 * Lb.animation.animation_length / mb.b) + 200;
```

#### 13. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L94` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L282) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L94)

```diff
-       (0, Ps.e)("requestToggleEmoteWheel", (() => {
+       (0, Sb.d)("requestToggleEmoteWheel", (() => {
```

#### 14. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L96-L101` → after: `L284-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L284-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L284-L289) · [Before (L96-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L96-L101)

```diff
-       })), (0, Ps.e)("requestEmoteWheelHoldOpen", (() => {
-         null === ts && Fs() && Ws((0, Xs.c)() ? "hold" : "click")
-       })), (0, Ps.e)("requestEmoteWheelPadOpen", (ss => {
-         null !== ts || !Fs() || (0, us.e)() || (0, ns.o)() || Ws("pad", ss)
-       })), (0, Ps.e)("requestEmoteRepeatLast", (() => {
-         if (null !== ts || !Fs() || (0, us.e)() || (0, ns.o)()) return;
+       })), (0, Sb.d)("requestEmoteWheelHoldOpen", (() => {
+         null === Qb && pb() && tb((0, lb.b)() ? "hold" : "click")
+       })), (0, Sb.d)("requestEmoteWheelPadOpen", (bb => {
+         null !== Qb || !pb() || (0, xb.d)() || (0, zb.k)() || tb("pad", bb)
+       })), (0, Sb.d)("requestEmoteRepeatLast", (() => {
+         if (null !== Qb || !pb() || (0, xb.d)() || (0, zb.k)()) return;
```

#### 15. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L106` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L294) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L106)

```diff
-         const ss = as.current,
+         const bb = Kb.current,
```

#### 16. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L110` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L298) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L110)

```diff
-       (0, Ps.e)("emoteWheelPadAim", (ss => {
+       (0, Sb.d)("emoteWheelPadAim", (bb => {
```

#### 17. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L112-L114` → after: `L300-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L300-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L300-L302) · [Before (L112-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L112-L114)

```diff
-         const Cs = (0, As.D)(ss, ps.p, as.current);
-         bs(null !== Cs && null !== Us[Cs] ? Cs : null)
-       })), (0, Ps.e)("requestEmoteWheelPadCommit", (ss => {
+         const Lb = (0, Nb.E)(bb, Ab.m, Kb.current);
+         Mb(null !== Lb && null !== Bb[Lb] ? Lb : null)
+       })), (0, Sb.d)("requestEmoteWheelPadCommit", (bb => {
```

#### 18. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L116` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L304) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L116)

```diff
-       })), (0, Ps.e)("appManagerUpdated|activeInputDevice", (ss => {
+       })), (0, Sb.d)("appManagerUpdated|activeInputDevice", (bb => {
```

#### 19. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L118-L120` → after: `L306-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L306-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L306-L308) · [Before (L118-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L118-L120)

```diff
-       })), (0, ks.useLayoutEffect)((() => (Vs = ts, (0, zs.o)("emoteWheel", "pad" === ts), Os.j.vx(zs.l), () => {
-         Vs = null, (0, zs.o)("emoteWheel", !1), Os.j.vx(zs.l)
-       })), [ts]), (0, Ps.e)("requestEmoteWheelHoldRelease", (() => {
+       })), (0, Yb.useLayoutEffect)((() => (Jb = Qb, (0, fb.w)("emoteWheel", "pad" === Qb), rb.i.YF(fb.p), () => {
+         Jb = null, (0, fb.w)("emoteWheel", !1), rb.i.YF(fb.p)
+       })), [Qb]), (0, Sb.d)("requestEmoteWheelHoldRelease", (() => {
```

#### 20. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L122` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L310) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L122)

```diff
-       })), (0, Ps.e)("requestEmoteWheelClose", (() => {
+       })), (0, Sb.d)("requestEmoteWheelClose", (() => {
```

#### 21. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L124` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L312) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L124)

```diff
-       })), (0, Ps.e)("appManagerUpdated|gameState", (ss => {
+       })), (0, Sb.d)("appManagerUpdated|gameState", (bb => {
```

#### 22. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L128` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L316) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L128)

```diff
-         (0, Ts.p)() && is()
+         (0, Tb.o)() && Cb()
```

#### 23. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L130` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L318) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L130)

```diff
-       if ((0, Ps.e)("appManagerUpdated|openEverythingMenuName", Qs), (0, Ps.e)("appManagerUpdated|openInGameMenuName", Qs), (0, Ps.e)("pointerLockUpdate", (ss => {
+       if ((0, Sb.d)("appManagerUpdated|openEverythingMenuName", cb), (0, Sb.d)("appManagerUpdated|openInGameMenuName", cb), (0, Sb.d)("pointerLockUpdate", (bb => {
```

#### 24. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L140` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L328) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L140)

```diff
-         }), [ts, is]), (0, os.e)(!0, "click" === ts, "EmoteWheelOverlay"), (0, ks.useEffect)((() => {
+         }), [Qb, Cb]), (0, Vb.c)(!0, "click" === Qb, "EmoteWheelOverlay"), (0, Yb.useEffect)((() => {
```

#### 25. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L147-L148` → after: `L335-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L335-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L335-L336) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L147-L148)

```diff
-             Cs = As.r * ss,
-             ks = As.q * ss,
+             Lb = Nb.p * bb,
+             Yb = Nb.n * bb,
```

#### 26. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L162` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L350) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L162)

```diff
-                 const os = (0, As.x)(ss, Cs, ps.p);
+                 const Vb = (0, Nb.v)(bb, Lb, Ab.m);
```

#### 27. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L171-L172` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L359) · [Before (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L171-L172)

```diff
-         Ys = null !== Ms ? Us[Ms] : null,
-         ds = null !== Ys ? (0, hs.j)(Ys).displayName : ss("emotes:pickEmote");
+         Wb = (0, ab.g)(Bb, kb, bb);
```

#### 28. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L180-L240` → after: `L367-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L367-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L367-L373) · [Before (L180-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L180-L240)

```diff
-         children: (0, ls.jsxs)("div", {
-           className: "EmoteWheel",
-           style: {
-             width: 2 * As.r + "rem",
-             height: 2 * As.r + "rem"
-           },
-           children: [(0, ls.jsxs)("svg", {
-             className: "EmoteWheelSvg",
-             viewBox: `0 0 ${As.p} ${As.p}`,
-             children: [Us.map(((Cs, ts) => {
-               const ks = null !== Cs,
-                 os = Is && ts === Ms;
-               return (0, ls.jsx)("path", {
-                 d: Bs(ts),
-                 className: ws()("EmoteWheelWedge", {
-                   EmoteWheelWedgeHighlighted: os,
- ... (45 more removed lines; see GitHub link above)
+         children: (0, gb.jsx)(ab.d, {
+           slots: Bb,
+           highlightedSlotIdx: yb ? kb : null,
+           centreLabel: Wb,
+           onSelect: bb => {
+             Cb(), qb(bb)
+           }
```

#### 29. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L245` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L378) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L245)

```diff
-   6876: (ss, Cs, ts) => {
+   7026: (bb, Lb, Qb) => {
```

#### 30. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L247-L248` → after: `L380-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L380-L381) · [Before (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L247-L248)

```diff
-       d: () => fs,
-       f: () => As,
+       c: () => Gb,
+       g: () => Nb,
```

#### 31. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L252-L257` → after: `L385-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L385-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L385-L390) · [Before (L252-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L252-L257)

```diff
-     var ks = ts(49),
-       os = ts(6885),
-       Es = ts(5747),
-       Ps = ts(1649),
-       Os = ts(4910),
-       zs = ts(1325),
+     var Yb = Qb(73),
+       Vb = Qb(7034),
+       Hb = Qb(5878),
+       Sb = Qb(1710),
+       rb = Qb(4449),
+       fb = Qb(1385),
```

#### 32. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L259-L262` → after: `L392-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L392-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L392-L395) · [Before (L259-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L259-L262)

```diff
-       ps = ts(1636),
-       xs = ts(2083),
-       Ds = ts(6905),
-       qs = ts(1516);
+       Ab = Qb(1694),
+       Fb = Qb(2169),
+       wb = Qb(7060),
+       Xb = Qb(1569);
```

#### 33. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L288` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L421) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L288)

```diff
-             children: (0, qs.jsx)(Es.d, {
+             children: (0, Xb.jsx)(Hb.c, {
```

#### 34. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L330` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L465) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L330)

```diff
-       const [us, ns] = (0, ks.useState)(zs), vs = (0, ks.useRef)(zs);
+       const [Pb, gb] = (0, Yb.useState)(fb), Jb = (0, Yb.useRef)(fb), [eb, Kb] = (0, Yb.useState)(!1);
```

#### 35. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L332` → after: `L467-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L467-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L467-L469) · [Before (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L332)

```diff
-         vs.current = zs, ns(zs)
+         fb !== Jb.current && Kb(!1), Jb.current = fb, gb(fb)
+       }), [fb]), (0, Yb.useEffect)((() => {
+         Kb(!1)
```

#### 36. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L338-L339` → after: `L475-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L475-L476) · [Before (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L338-L339)

```diff
-         Gs = ls && Ms ? Ms : Xs,
-         as = (0, qs.jsxs)("div", {
+         ob = pb && lb && (!Nb || eb) ? lb : sb,
+         jb = (0, Xb.jsxs)("div", {
```

#### 37. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L341` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L478) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L341)

```diff
-           children: [`${Cs}: ${xs?xs(us):us}`, ps && (0, qs.jsx)(Ps.c, {
+           children: [`${Lb}: ${wb?wb(Pb):Pb}`, Ab && (0, Xb.jsx)(Sb.c, {
```

#### 38. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L353` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L490) · [Before (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L353)

```diff
-         children: [void 0 === Ss && as, void 0 !== Ss && (0, qs.jsxs)("div", {
+         children: [void 0 === zb && jb, void 0 !== zb && (0, Xb.jsxs)("div", {
```

#### 39. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L355` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L492) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L355)

```diff
-           children: [as, Ss]
+           children: [jb, zb]
```

#### 40. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L364` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L501) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L364)

```diff
-               if (ls && ss >= Ts && us === Ts) return;
+               if (pb && bb > ib && Kb(!0), pb && bb >= ib && Pb === ib) return;
```

#### 41. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L366` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L503) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L366)

```diff
-               vs.current = Cs, ns(Cs), ts(Cs)
+               pb && Lb < ib && Kb(!1), Jb.current = Lb, gb(Lb), Qb(Lb)
```

#### 42. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L385` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L522) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L385)

```diff
-       return (null !== (Cs = String(ss).split(".")[1]) && void 0 !== Cs ? Cs : "").length
+       return (null !== (Lb = String(bb).split(".")[1]) && void 0 !== Lb ? Lb : "").length
```

#### 43. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L411` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L548) · [Before (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L411)

```diff
-         const ks = null !== (ss = null === (Cs = ns.current) || void 0 === Cs ? void 0 : Cs.querySelector(".rangeslider")) && void 0 !== ss ? ss : null;
+         const Yb = null !== (bb = null === (Lb = zb.current) || void 0 === Lb ? void 0 : Lb.querySelector(".rangeslider")) && void 0 !== bb ? bb : null;
```

#### 44. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L436` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L573) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L436)

```diff
-       const as = (0, ks.useRef)(null),
+       const Kb = (0, Yb.useRef)(null),
```

#### 45. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L441` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L578) · [Before (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L441)

```diff
-         const ss = as.current,
+         const bb = Kb.current,
```

#### 46. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L461` → after: `L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L598) · [Before (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L461)

```diff
-       return (0, Ds.h)(vs, {
+       return (0, wb.g)(Pb, {
```

#### 47. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L464` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L601) · [Before (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L464)

```diff
-           const ks = null !== Ss && void 0 !== Ss ? Ss : Math.max(Ps, Math.round((Es - ts) / 20 / Ps) * Ps),
+           const Yb = null !== sb && void 0 !== sb ? sb : Math.max(Sb, Math.round((Hb - Qb) / 20 / Sb) * Sb),
```

#### 48. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L470` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L607) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L470)

```diff
-           const ks = Vs(ts + (hs ? 1 - ss : ss) * (Es - ts));
+           const Yb = Jb(Qb + (mb ? 1 - bb : bb) * (Hb - Qb));
```

#### 49. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L481-L482` → after: `L618-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L618-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L618-L619) · [Before (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L481-L482)

```diff
-         children: (0, qs.jsx)(os.e, {
-           ref: as,
+         children: (0, Xb.jsx)(Vb.b, {
+           ref: Kb,
```

#### 50. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L489-L490` → after: `L626-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L626-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L626-L627) · [Before (L489-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L489-L490)

```diff
-               if ("mousemove" === Cs.type && 0 === Cs.buttons) return void as.current.handleEnd();
-               if (as.current.state.limit <= 0) return
+               if ("mousemove" === Lb.type && 0 === Lb.buttons) return void Kb.current.handleEnd();
+               if (Kb.current.state.limit <= 0) return
```

#### 51. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L537` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L674) · [Before (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L537)

```diff
-         }), (0, qs.jsx)(Os.c, {
+         }), (0, Xb.jsx)(rb.d, {
```

#### 52. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L546` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L683) · [Before (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L546)

```diff
-   10930: (ss, Cs, ts) => {
+   10932: (bb, Lb, Qb) => {
```

#### 53. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L549` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L686) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L549)

```diff
-       e: () => Es
+       f: () => Hb
```

#### 54. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L551` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L688) · [Before (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L551)

```diff
-     var ks = ts(2324);
+     var Yb = Qb(2395);
```

#### 55. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L554` → after: `L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L691) · [Before (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L554)

```diff
-       Ps = ss => "Space" === ss ? "_" : ks.f[ss]
+       Sb = bb => "Space" === bb ? "_" : Yb.i[bb]
```

#### 56. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L556` → after: `L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L693) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L556)

```diff
-   10985: (ss, Cs, ts) => {
+   10996: (bb, Lb, Qb) => {
```

#### 57. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L558` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L695) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L558)

```diff
-       c: () => os
+       b: () => Vb
```

#### 58. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L560` → after: `L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L697) · [Before (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L560)

```diff
-     var ks = ts(12);
+     var Yb = Qb(23);
```

#### 59. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L566` → after: `L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L703) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L566)

```diff
-   10988: (ss, Cs, ts) => {
+   10987: (bb, Lb, Qb) => {
```

#### 60. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L568` → after: `L705-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L705-L706) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L568)

```diff
-       D: () => qs,
+       A: () => wb,
+       E: () => Xb,
```

#### 61. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L570-L571` → after: `L708-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L708-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L708-L710) · [Before (L570-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L570-L571)

```diff
-       g: () => Os,
-       j: () => hs,
+       e: () => rb,
+       h: () => mb,
+       k: () => fb,
```

#### 62. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L574-L575` → after: `L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L714) · [Before (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L574-L575)

```diff
-       q: () => os,
-       r: () => ks,
+       s: () => Gb,
```

#### 63. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L577-L579` → after: `L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L716) · [Before (L577-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L577-L579)

```diff
-       x: () => xs,
-       y: () => ps,
-       z: () => Ds
+       w: () => Ab
```

#### 64. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L594` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L731) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L594)

```diff
-       qs = (ss, Cs, ts) => Math.hypot(ss.x, ss.y) < Ds ? ts : xs(ss.x, ss.y, Cs),
+       Xb = (bb, Lb, Qb) => Math.hypot(bb.x, bb.y) < wb ? Qb : Fb(bb.x, bb.y, Lb),
```

#### 65. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L600-L601` → after: `L737-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L737-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L737-L738) · [Before (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L600-L601)

```diff
-           hs = (ss, Cs) => `${ts+ss*Math.cos(Cs)} ${ts+ss*Math.sin(Cs)}`;
-         return [`M ${hs(ks,Os)}`, `L ${hs(os,Os)}`, `A ${os} ${os} 0 0 1 ${hs(os,zs)}`, `L ${hs(ks,zs)}`, `A ${ks} ${ks} 0 0 0 ${hs(ks,Os)}`, "Z"].join(" ")
+           mb = (bb, Lb) => `${Qb+bb*Math.cos(Lb)} ${Qb+bb*Math.sin(Lb)}`;
+         return [`M ${mb(Yb,rb)}`, `L ${mb(Vb,rb)}`, `A ${Vb} ${Vb} 0 0 1 ${mb(Vb,fb)}`, `L ${mb(Yb,fb)}`, `A ${Yb} ${Yb} 0 0 0 ${mb(Yb,rb)}`, "Z"].join(" ")
```

#### 66. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L604` → after: `L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L741) · [Before (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L604)

```diff
-   11024: (ss, Cs, ts) => {
+   11016: (bb, Lb, Qb) => {
```

#### 67. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L606` → after: `L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L743) · [Before (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L606)

```diff
-       e: () => Ps
+       b: () => Sb
```

#### 68. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L608-L610` → after: `L745-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L745-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L745-L747) · [Before (L608-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L608-L610)

```diff
-     var ks = ts(49),
-       os = ts(10954),
-       Es = ts(3846);
+     var Yb = Qb(73),
+       Vb = Qb(10951),
+       Hb = Qb(3813);
```

#### 69. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L613-L617` → after: `L750-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L750-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L750-L754) · [Before (L613-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L613-L617)

```diff
-       const ss = (0, Es.i)("shopInfo"),
-         [, Cs] = (0, ks.useState)((() => (0, os.d)(ss)));
-       return (0, Es.f)("shopInfo", (ss => {
-         Cs((0, os.d)(ss))
-       })), !(0, os.d)(ss)
+       const bb = (0, Hb.j)("shopInfo"),
+         [, Lb] = (0, Yb.useState)((() => (0, Vb.c)(bb)));
+       return (0, Hb.i)("shopInfo", (bb => {
+         Lb((0, Vb.c)(bb))
+       })), !(0, Vb.c)(bb)
```

#### 70. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L620` → after: `L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L757) · [Before (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L620)

```diff
-   10350: (ss, Cs, ts) => {
+   10920: (bb, Lb, Qb) => {
```

#### 71. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L627-L628` → after: `L802-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L802-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L802-L803) · [Before (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L627-L628)

```diff
-       l: () => Ds,
-       p: () => xs,
+       m: () => wb,
+       n: () => Fb,
```

#### 72. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L630-L631` → after: `L805-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L805-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L805-L806) · [Before (L630-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L630-L631)

```diff
-       v: () => Os,
-       y: () => ks
+       s: () => rb,
+       w: () => Yb
```

#### 73. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L699` → after: `L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L874) · [Before (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L699)

```diff
-         return null !== (Cs = Ps.find((Cs => Cs.includes(ss)))) && void 0 !== Cs ? Cs : [ss]
+         return null !== (Lb = Sb.find((Lb => Lb.includes(bb)))) && void 0 !== Lb ? Lb : [bb]
```

#### 74. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L718` → after: `L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L893) · [Before (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L718)

```diff
-         return [hs(ss), ...null !== (Cs = ps[ss]) && void 0 !== Cs ? Cs : []]
+         return [mb(bb), ...null !== (Lb = Ab[bb]) && void 0 !== Lb ? Lb : []]
```

#### 75. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L742` → after: `L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L917) · [Before (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L742)

```diff
-   10342: (ss, Cs, ts) => {
+   10394: (bb, Lb, Qb) => {
```

#### 76. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L745-L746` → after: `L920-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L920-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L920-L922) · [Before (L745-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L745-L746)

```diff
-       E: () => Xs,
-       I: () => Vs,
+       D: () => lb,
+       G: () => Jb,
+       J: () => Ab,
```

#### 77. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L749-L755` → after: `L925-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L925-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L925-L930) · [Before (L749-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L749-L755)

```diff
-       R: () => Fs,
-       d: () => ws,
-       g: () => Ss,
-       j: () => Ds,
-       l: () => qs,
-       n: () => bs,
-       r: () => as,
+       b: () => ab,
+       f: () => sb,
+       h: () => wb,
+       k: () => Xb,
+       m: () => ob,
+       q: () => Kb,
```

#### 78. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L757-L758` → after: `L932-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L932-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L932-L933) · [Before (L757-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L757-L758)

```diff
-       w: () => As,
-       y: () => Bs
+       y: () => Nb,
+       z: () => Mb
```

#### 79. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L760-L763` → after: `L935-L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L935-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L935-L938) · [Before (L760-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L760-L763)

```diff
-     var ks = ts(10350),
-       os = ts(10353),
-       Es = ts(10330),
-       Ps = ts(10364);
+     var Yb = Qb(10398),
+       Vb = Qb(10404),
+       Hb = Qb(10385),
+       Sb = Qb(10420);
```

#### 80. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L766` → after: `L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L941) · [Before (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L766)

```diff
-         return null !== (Cs = null === (ts = ks.c.find((Cs => {
+         return null !== (Lb = null === (Qb = Yb.d.find((Lb => {
```

#### 81. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L769` → after: `L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L944) · [Before (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L769)

```diff
-         }))) || void 0 === ts ? void 0 : ts[1]) && void 0 !== Cs ? Cs : ss
+         }))) || void 0 === Qb ? void 0 : Qb[1]) && void 0 !== Lb ? Lb : bb
```

#### 82. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L774` → after: `L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L949) · [Before (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L774)

```diff
-         return null !== (ts = ss[os]) && void 0 !== ts ? ts : ks.j[os]
+         return null !== (Qb = bb[Vb]) && void 0 !== Qb ? Qb : Yb.j[Vb]
```

#### 83. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L787-L789` → after: `L962-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L962-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L962-L964) · [Before (L787-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L787-L789)

```diff
-       ps = (ss, Cs) => null !== ss && void 0 !== ss ? ss : "nintendo" === Cs,
-       xs = ss => ps((0, os.m)().swapConfirmBack, (0, os.p)()) && hs.get(ss) || ss,
-       Ds = ss => zs((0, os.m)().bindings, xs(ss)),
+       Ab = (bb, Lb) => null !== bb && void 0 !== bb ? bb : "nintendo" === Lb,
+       Fb = bb => Ab((0, Vb.f)().swapConfirmBack, (0, Vb.i)()) && mb.get(bb) || bb,
+       wb = bb => fb((0, Vb.f)().bindings, Fb(bb)),
```

#### 84. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L792` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L967) · [Before (L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L792)

```diff
-       Hs = ss => "gameplay" === (0, ks.r)(ss) ? ["gameplay"] : (0, ks.p)(ss),
+       Tb = bb => "gameplay" === (0, Yb.r)(bb) ? ["gameplay"] : (0, Yb.n)(bb),
```

#### 85. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L799` → after: `L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L974) · [Before (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L799)

```diff
-           Ps = new Set((0, ks.v)(Cs)),
+           Sb = new Set((0, Yb.s)(Lb)),
```

#### 86. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L810-L812` → after: `L985-L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L985-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L985-L987) · [Before (L810-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L810-L812)

```diff
-           const Cs = zs(ss, xs) === os ? ts : os,
-             Ps = (0, ks.p)(xs).some((ss => ks.l.has(ss)));
-           if ((0, Es.B)(Cs) && Ps) return null;
+           const Lb = fb(bb, Fb) === Vb ? Qb : Vb,
+             Sb = (0, Yb.n)(Fb).some((bb => Yb.m.has(bb)));
+           if ((0, Hb.D)(Lb) && Sb) return null;
```

#### 87. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L818` → after: `L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L993) · [Before (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L818)

```diff
-       ws = (ss, Cs) => null !== Ms((0, os.m)().bindings, xs(ss), Cs),
+       ab = (bb, Lb) => null !== ib((0, Vb.f)().bindings, Fb(bb), Lb),
```

#### 88. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L821-L822` → after: `L996-L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L996-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L996-L997) · [Before (L821-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L821-L822)

```diff
-         const ts = Ms((0, os.m)().bindings, xs(ss), Cs);
-         return !!ts && ((0, os.r)({
+         const Qb = ib((0, Vb.f)().bindings, Fb(bb), Lb);
+         return !!Qb && ((0, Vb.k)({
```

#### 89. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L827` → after: `L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1002) · [Before (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L827)

```diff
-         const ts = (0, ks.v)(Cs);
+         const Qb = (0, Yb.s)(Lb);
```

#### 90. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L844` → after: `L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1019) · [Before (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L844)

```diff
-         const ts = (0, os.m)();
+         const Qb = (0, Vb.f)();
```

#### 91. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L850-L851` → after: `L1025-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1025-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1025-L1026) · [Before (L850-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L850-L851)

```diff
-         return (0, os.r)({
-           swapSticks: "southpaw" === ss ? Cs : ts.swapSticks,
+         return (0, Vb.k)({
+           swapSticks: "southpaw" === bb ? Lb : Qb.swapSticks,
```

#### 92. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L856` → after: `L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1031) · [Before (L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L856)

```diff
-         (0, os.r)({
+         (0, Vb.k)({
```

#### 93. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L861-L864` → after: `L1036-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1036-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1036-L1039) · [Before (L861-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L861-L864)

```diff
-       Gs = () => (0, os.m)().swapSticks ? "RightStick" : "LeftStick",
-       as = () => (0, os.m)().swapSticks ? "LeftStick" : "RightStick",
-       Fs = ss => (0, os.m)().swapSticks && (0, Es.B)(ss),
-       Bs = ss => Fs(ss) ? Gs() : as(),
+       eb = () => (0, Vb.f)().swapSticks ? "RightStick" : "LeftStick",
+       Kb = () => (0, Vb.f)().swapSticks ? "LeftStick" : "RightStick",
+       pb = bb => (0, Vb.f)().swapSticks && (0, Hb.D)(bb),
+       Mb = bb => pb(bb) ? eb() : Kb(),
```

#### 94. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L866-L867` → after: `L1041-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1041-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1041-L1042) · [Before (L866-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L866-L867)

```diff
-         if (ks.D.has(ss)) return Gs();
-         const Cs = ks.B[ss];
+         if (Yb.E.has(bb)) return eb();
+         const Lb = Yb.A[bb];
```

#### 95. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L871` → after: `L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1046) · [Before (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L871)

```diff
-   10320: (ss, Cs, ts) => {
+   10379: (bb, Lb, Qb) => {
```

#### 96. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L880-L882` → after: `L1055-L1057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1055-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1055-L1057) · [Before (L880-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L880-L882)

```diff
-       getBoundButton: () => ps.j,
-       getControllerSettings: () => Ds.m,
-       getGlyphForNoaAction: () => ps.n,
+       getBoundButton: () => Ab.h,
+       getControllerSettings: () => wb.f,
+       getGlyphForNoaAction: () => Ab.m,
```

#### 97. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L887` → after: `L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1062) · [Before (L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L887)

```diff
-       getPadRepeatTiming: () => Hs.d,
+       getPadRepeatTiming: () => Tb.h,
```

#### 98. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L893-L906` → after: `L1068-L1081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1068-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1068-L1081) · [Before (L893-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L893-L906)

```diff
-     var os = ts(1428),
-       Es = ts(1717),
-       Ps = ts(10328),
-       Os = ts(66),
-       zs = ts(12),
-       hs = ts(14),
-       ps = ts(10342),
-       xs = ts(10368),
-       Ds = ts(10353),
-       qs = ts(10372),
-       fs = ts(10330),
-       Hs = ts(10836),
-       Ts = ts(10844),
-       Ms = ts(2018);
+     var Vb = Qb(1477),
+       Hb = Qb(1763),
+       Sb = Qb(10383),
+       rb = Qb(90),
+       fb = Qb(23),
+       mb = Qb(30),
+       Ab = Qb(10394),
+       Fb = Qb(10423),
+       wb = Qb(10404),
+       Xb = Qb(10427),
+       Gb = Qb(10385),
+       Tb = Qb(10859),
+       kb = Qb(10861),
+       ib = Qb(2087);
```

#### 99. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L926` → after: `L1101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1101) · [Before (L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L926)

```diff
-           Es = (0, fs.f)(Cs.stick, As(Cs.moveDeadzone)),
+           Hb = (0, Gb.i)(Lb.stick, Nb(Lb.moveDeadzone)),
```

#### 100. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L985` → after: `L1160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1160) · [Before (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L985)

```diff
-         const Cs = (0, fs.f)(ss, .2);
+         const Lb = (0, Gb.i)(bb, .2);
```

#### 101. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L989` → after: `L1164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1164) · [Before (L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L989)

```diff
-         const ts = (0, fs.f)(ss, .2),
+         const Qb = (0, Gb.i)(bb, .2),
```

#### 102. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1010` → after: `L1185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1185) · [Before (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1010)

```diff
-         for (let Es = ss instanceof HTMLElement ? ss : null !== (ks = null === ss || void 0 === ss ? void 0 : ss.parentElement) && void 0 !== ks ? ks : null; Es; Es = Es.parentElement) {
+         for (let Hb = bb instanceof HTMLElement ? bb : null !== (Yb = null === bb || void 0 === bb ? void 0 : bb.parentElement) && void 0 !== Yb ? Yb : null; Hb; Hb = Hb.parentElement) {
```

#### 103. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1017` → after: `L1192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1192) · [Before (L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1017)

```diff
-         return os instanceof HTMLElement && ls(os, Cs) ? os : null
+         return Vb instanceof HTMLElement && gb(Vb, Lb) ? Vb : null
```

#### 104. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1019` → after: `L1194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1194) · [Before (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1019)

```diff
-       as = new WeakMap,
+       Kb = new WeakMap,
```

#### 105. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1022` → after: `L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1197) · [Before (L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1022)

```diff
-           ks = as.get(ss);
+           Yb = Kb.get(bb);
```

#### 106. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1025` → after: `L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1200) · [Before (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1025)

```diff
-         return as.set(ss, {
+         return Kb.set(bb, {
```

#### 107. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1032` → after: `L1207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1207) · [Before (L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1032)

```diff
-         let ts = Vs(ss, Cs) ? ss : null,
+         let Qb = Jb(bb, Lb) ? bb : null,
```

#### 108. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1058-L1059` → after: `L1233-L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1233-L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1233-L1234) · [Before (L1058-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1058-L1059)

```diff
-     var Ls = ts(49),
-       gs = ts(1325),
+     var Ob = Qb(73),
+       Bb = Qb(1385),
```

#### 109. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1061` → after: `L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1236) · [Before (L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1061)

```diff
-       ys = ts(1516);
+       tb = Qb(1569);
```

#### 110. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1075` → after: `L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1250) · [Before (L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1075)

```diff
-           ks = ts ? `${ts.left},${ts.top},${ts.width},${ts.height}` : "";
+           Yb = Qb ? `${Qb.left},${Qb.top},${Qb.width},${Qb.height}` : "";
```

#### 111. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1078` → after: `L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1253) · [Before (L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1078)

```diff
-         this.shownKey = ks, Cs.classList.toggle("Visible", null !== ts), ts && (Cs.classList.toggle("Snap", os), Cs.style.width = `${ts.width}px`, Cs.style.height = `${ts.height}px`, Cs.style.transform = `translate(${ts.left}px, ${ts.top}px)`, os && (Cs.offsetWidth, Cs.classList. … [truncated]
+         this.shownKey = Yb, Lb.classList.toggle("Visible", null !== Qb), Qb && (Lb.classList.toggle("Snap", Vb), Lb.style.width = `${Qb.width}px`, Lb.style.height = `${Qb.height}px`, Lb.style.transform = `translate(${Qb.left}px, ${Qb.top}px)`, Vb && (Lb.offsetWidth, Lb.classList. … [truncated]
```

#### 112. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1085` → after: `L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1260) · [Before (L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1085)

```diff
-         const ks = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!is){is=!0;const ss=document.createElement("div");ss.setAttribute("aria-hidden","true"),ss.style.cssText="po … [truncated]
+         const Yb = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!qb){qb=!0;const bb=document.createElement("div");bb.setAttribute("aria-hidden","true"),bb.style.cssText="po … [truncated]
```

#### 113. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1095` → after: `L1270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1270) · [Before (L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1095)

```diff
-         return Os <= Es || zs <= Ps ? Cs : {
+         return rb <= Hb || fb <= Sb ? Lb : {
```

#### 114. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1117` → after: `L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1292) · [Before (L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1117)

```diff
-     var Qs = ts(10850);
+     var yb = Qb(10867);
```

#### 115. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1147` → after: `L1322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1322) · [Before (L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1147)

```diff
-     var ds = ts(10861);
+     var Ub = Qb(10873);
```

#### 116. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1251-L1252` → after: `L1426-L1427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1426-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1426-L1427) · [Before (L1251-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1251-L1252)

```diff
-     var ms = ts(10867),
-       sC = ts(3755);
+     var vb = Qb(10881),
+       Rb = Qb(2778);
```

#### 117. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1349` → after: `L1524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1524) · [Before (L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1349)

```diff
-         return null !== os && void 0 !== os ? os : ks
+         return null !== Vb && void 0 !== Vb ? Vb : Yb
```

#### 118. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1424` → after: `L1599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1599) · [Before (L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1424)

```diff
-       aC = ss => ss.hasAttribute("data-inven-idx") ? "slot" : ss.hasAttribute("data-recipe-key") ? "recipe" : ss.hasAttribute("data-craft-ingredient") || (0, sC.r)(ss) ? "info" : (0, Qs.R)(ss) ? "textField" : "button",
+       JL = bb => bb.hasAttribute("data-inven-idx") ? "slot" : bb.hasAttribute("data-recipe-key") ? "recipe" : bb.hasAttribute("data-craft-ingredient") || (0, Rb.q)(bb) ? "info" : (0, yb.P)(bb) ? "textField" : "button",
```

#### 119. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1431` → after: `L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1606) · [Before (L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1431)

```diff
-           recipe: null !== (Cs = ss && (null === (ts = BC(ss)) || void 0 === ts ? void 0 : ts.getAttribute("data-recipe-key"))) && void 0 !== Cs ? Cs : null
+           recipe: null !== (Lb = bb && (null === (Qb = KL(bb)) || void 0 === Qb ? void 0 : Qb.getAttribute("data-recipe-key"))) && void 0 !== Lb ? Lb : null
```

#### 120. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1487` → after: `L1662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1662) · [Before (L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1487)

```diff
-           Ms = null !== (ws = Os.get(ss)) && void 0 !== ws ? ws : null, Ms || (Ms = {
+           ib = null !== (ab = rb.get(bb)) && void 0 !== ab ? ab : null, ib || (ib = {
```

#### 121. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1508` → after: `L1683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1683) · [Before (L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1508)

```diff
-             scrollGroup: null !== (As = null === Ts || void 0 === Ts ? void 0 : Ts.group) && void 0 !== As ? As : null,
+             scrollGroup: null !== (Nb = null === kb || void 0 === kb ? void 0 : kb.group) && void 0 !== Nb ? Nb : null,
```

#### 122. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1510` → after: `L1685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1685) · [Before (L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1510)

```diff
-             clip: null !== (Ss = null === Ts || void 0 === Ts ? void 0 : Ts.box) && void 0 !== Ss ? Ss : null,
+             clip: null !== (sb = null === kb || void 0 === kb ? void 0 : kb.box) && void 0 !== sb ? sb : null,
```

#### 123. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1514` → after: `L1689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1689) · [Before (L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1514)

```diff
-             scrollContainer: null !== (us = null === Ts || void 0 === Ts ? void 0 : Ts.container) && void 0 !== us ? us : null
+             scrollContainer: null !== (xb = null === kb || void 0 === kb ? void 0 : kb.container) && void 0 !== xb ? xb : null
```

#### 124. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1542` → after: `L1717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1717) · [Before (L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1542)

```diff
-         return null !== (ss = null === (Cs = this.latched) || void 0 === Cs ? void 0 : Cs.hold) && void 0 !== ss ? ss : null
+         return null !== (bb = null === (Lb = this.latched) || void 0 === Lb ? void 0 : Lb.hold) && void 0 !== bb ? bb : null
```

#### 125. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1548` → after: `L1723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1723) · [Before (L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1548)

```diff
-     var WC = ts(10874);
+     var hL = Qb(10888);
```

#### 126. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1572` → after: `L1747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1747) · [Before (L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1572)

```diff
-           Ps = `${os}|${Math.round(ks.clientX)},${Math.round(ks.clientY)}`,
+           Sb = `${Vb}|${Math.round(Yb.clientX)},${Math.round(Yb.clientY)}`,
```

#### 127. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1580` → after: `L1755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1755) · [Before (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1580)

```diff
-         if (Os) return void("element" === Es.kind ? (0, Qs.t)(Es.element, Es.element, rC(ks)) : ss.hover(null, ks));
+         if (rb) return void("element" === Hb.kind ? (0, yb.q)(Hb.element, Hb.element, CL(Yb)) : bb.hover(null, Yb));
```

#### 128. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1583` → after: `L1758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1758) · [Before (L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1583)

```diff
-         "element" === xs.kind ? (0, Qs.t)(xs.element, Ds, rC(ks)) : Ds && (0, Qs.t)(null, Ds, rC(ks))
+         "element" === Fb.kind ? (0, yb.q)(Fb.element, wb, CL(Yb)) : wb && (0, yb.q)(null, wb, CL(Yb))
```

#### 129. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1593` → after: `L1768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1768) · [Before (L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1593)

```diff
-         "element" === ss.kind && (0, Qs.t)(ss.element, Cs, rC(ts))
+         "element" === bb.kind && (0, yb.q)(bb.element, Lb, CL(Qb))
```

#### 130. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1612` → after: `L1787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1787) · [Before (L1612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1612)

```diff
-         return 0 !== (0, fs.f)(ss, .2).y
+         return 0 !== (0, Gb.i)(bb, .2).y
```

#### 131. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1632` → after: `L1807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1807) · [Before (L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1632)

```diff
-     var YC = ts(10882);
+     var WL = Qb(10895);
```

#### 132. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1665` → after: `L1840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1840) · [Before (L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1665)

```diff
-         return ss = (0, ps.j)("inventory"), !Ct.map(ps.j).includes(ss) && !(0, fs.B)(ss);
+         return bb = (0, Ab.h)("inventory"), !dL.map(Ab.h).includes(bb) && !(0, Gb.D)(bb);
```

#### 133. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1712` → after: `L1887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1887) · [Before (L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1712)

```diff
-               for (const ts of xs.querySelectorAll(`${vC}:first-child`)) {
+               for (const Qb of Fb.querySelectorAll(`${xL}:first-child`)) {
```

#### 134. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1730` → after: `L1905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1905) · [Before (L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1730)

```diff
-                   Ms = Ts && !os.has(Ts.container) ? Ts : null;
+                   ib = kb && !Vb.has(kb.container) ? kb : null;
```

#### 135. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1735` → after: `L1910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1910) · [Before (L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1735)

```diff
-                   scrollGroup: null !== (Os = null === Ms || void 0 === Ms ? void 0 : Ms.group) && void 0 !== Os ? Os : null,
+                   scrollGroup: null !== (rb = null === ib || void 0 === ib ? void 0 : ib.group) && void 0 !== rb ? rb : null,
```

#### 136. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1737` → after: `L1912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1912) · [Before (L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1737)

```diff
-                   clip: null !== (zs = null === Ms || void 0 === Ms ? void 0 : Ms.box) && void 0 !== zs ? zs : null,
+                   clip: null !== (fb = null === ib || void 0 === ib ? void 0 : ib.box) && void 0 !== fb ? fb : null,
```

#### 137. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1741` → after: `L1916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1916) · [Before (L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1741)

```diff
-                   scrollContainer: null !== (hs = null === Ms || void 0 === Ms ? void 0 : Ms.container) && void 0 !== hs ? hs : null
+                   scrollContainer: null !== (mb = null === ib || void 0 === ib ? void 0 : ib.container) && void 0 !== mb ? mb : null
```

#### 138. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1789-L1790` → after: `L1964-L1965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1964-L1965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1964-L1965) · [Before (L1789-L1790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1789-L1790)

```diff
-           this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(fs.w.map((ss => [ss, (0, Hs.b)(fs.z)]))), this.stickRepeat = new fs.b((0, Hs.b)(fs._)), this.pageUpTimer = (0, Hs.b)(fs.V … [truncated]
-             this.endInteraction((0, ms.f)()), (0, ms.h)() || this.forgetSurface()
+           this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(Gb.y.map((bb => [bb, (0, Tb.e)(Gb.z)]))), this.stickRepeat = new Gb.d((0, Tb.e)(Gb.Z)), this.pageUpTimer = (0, Tb.e)(Gb.V … [truncated]
+             this.endInteraction((0, vb.h)()), (0, vb.i)() || this.forgetSurface()
```

#### 139. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1793` → after: `L1968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1968) · [Before (L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1793)

```diff
-             this.reopenSlotIdx = null !== (ss = this.focused ? cC(this.focused).idx : null) && void 0 !== ss ? ss : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, ms.p)(), this.panelMemory.clear(), this. … [truncated]
+             this.reopenSlotIdx = null !== (bb = this.focused ? ML(this.focused).idx : null) && void 0 !== bb ? bb : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, vb.o)(), this.panelMemory.clear(), this. … [truncated]
```

#### 140. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1798-L1799` → after: `L1973-L1974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1973-L1974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1973-L1974) · [Before (L1798-L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1798-L1799)

```diff
-           }, this.shouldBlockRealPointer = ss => ss.isTrusted && !(0, Ms.x)(ss) && this.isShowing(), this.noteRealPointer = ss => {
-             ss instanceof MouseEvent && ss.isTrusted && !(0, Ms.x)(ss) && (this.lastRealPointer ??= {
+           }, this.shouldBlockRealPointer = bb => bb.isTrusted && !(0, ib.v)(bb) && this.isShowing(), this.noteRealPointer = bb => {
+             bb instanceof MouseEvent && bb.isTrusted && !(0, ib.v)(bb) && (this.lastRealPointer ??= {
```

#### 141. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1805` → after: `L1980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1980) · [Before (L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1805)

```diff
-             return ss === (0, ps.j)("inventoryClose") ? !(null !== (Cs = (0, ms.f)()) && void 0 !== Cs && Cs.isHolding()) : !(ss !== (0, ps.j)("inventory") || !tt()) || ((0, fs.B)(ss) ? this.isNavButton(ss) : st.some((Cs => (0, ps.j)(Cs) === ss)))
+             return bb === (0, Ab.h)("inventoryClose") ? !(null !== (Lb = (0, vb.h)()) && void 0 !== Lb && Lb.isHolding()) : !(bb !== (0, Ab.h)("inventory") || !bQ()) || ((0, Gb.D)(bb) ? this.isNavButton(bb) : RL.some((Lb => (0, Ab.h)(Lb) === bb)))
```

#### 142. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1810-L1812` → after: `L1985-L1987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1985-L1987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1985-L1987) · [Before (L1810-L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1810-L1812)

```diff
-           const Ps = (0, ms.f)();
-           if (!(0, qs.h)()) return void(this.wasShowing && (this.endInteraction(Ps), this.rehoverRealPointer()));
-           this.wasShowing = !0, this.applyFocusRequest(), ss.wokeDevice && this.focusWakePointer(!(null === Ps || void 0 === Ps || !Ps.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, Ds.m)().inventoryNavigation || this.pointer || this.engagePointer( … [truncated]
+           const Sb = (0, vb.h)();
+           if (!(0, Xb.i)()) return void(this.wasShowing && (this.endInteraction(Sb), this.rehoverRealPointer()));
+           this.wasShowing = !0, this.applyFocusRequest(), bb.wokeDevice && this.focusWakePointer(!(null === Sb || void 0 === Sb || !Sb.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, wb.f)().inventoryNavigation || this.pointer || this.engagePointer( … [truncated]
```

#### 143. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1819` → after: `L1994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L1994) · [Before (L1819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1819)

```diff
-             fs = null !== (Cs = null === (ts = hs.actionElement) || void 0 === ts ? void 0 : ts.querySelector(".DoCraftItem")) && void 0 !== Cs ? Cs : hs.actionElement;
+             Gb = null !== (Lb = null === (Qb = mb.actionElement) || void 0 === Qb ? void 0 : Qb.querySelector(".DoCraftItem")) && void 0 !== Lb ? Lb : mb.actionElement;
```

#### 144. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1830` → after: `L2005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2005) · [Before (L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1830)

```diff
-             pressed: ss.isHeld((0, ps.j)("inventoryPrimary"))
+             pressed: bb.isHeld((0, Ab.h)("inventoryPrimary"))
```

#### 145. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1846` → after: `L2021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2021) · [Before (L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1846)

```diff
-             pressHints: null !== (ks = null === (os = hs.press) || void 0 === os ? void 0 : os.hints) && void 0 !== ks ? ks : null,
+             pressHints: null !== (Yb = null === (Vb = mb.press) || void 0 === Vb ? void 0 : Vb.hints) && void 0 !== Yb ? Yb : null,
```

#### 146. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1862` → after: `L2037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2037) · [Before (L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1862)

```diff
-           this.setFocus(null !== (Cs = AC(ts, ks)) && void 0 !== Cs ? Cs : ss ? MC(ts, ks, (ss => {
+           this.setFocus(null !== (Lb = aL(Qb, Yb)) && void 0 !== Lb ? Lb : bb ? TL(Qb, Yb, (bb => {
```

#### 147. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1869` → after: `L2044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2044) · [Before (L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1869)

```diff
-           })) : null, !1), "cursor" === (0, Ds.m)().inventoryNavigation && (this.pointer = {
+           })) : null, !1), "cursor" === (0, wb.f)().inventoryNavigation && (this.pointer = {
```

#### 148. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1879` → after: `L2054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2054) · [Before (L1879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1879)

```diff
-           Cs && (0, Qs.t)(null, Cs, ss)
+           Lb && (0, yb.q)(null, Lb, bb)
```

#### 149. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1884` → after: `L2059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2059) · [Before (L1884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1884)

```diff
-           this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(ss), this.ring.hide(), this.releasePointer(), this.publishState(WC.d)
+           this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(bb), this.ring.hide(), this.releasePointer(), this.publishState(hL.b)
```

#### 150. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1892` → after: `L2067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2067) · [Before (L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1892)

```diff
-           return this.focused && null !== (ss = this.getTargets().byElement.get(this.focused)) && void 0 !== ss ? ss : null
+           return this.focused && null !== (bb = this.getTargets().byElement.get(this.focused)) && void 0 !== bb ? bb : null
```

#### 151. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1920` → after: `L2095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2095) · [Before (L1920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1920)

```diff
-               })(Cs, (0, ms.f)()),
+               })(Lb, (0, vb.h)()),
```

#### 152. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1923` → after: `L2098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2098) · [Before (L1923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1923)

```diff
-             os = null !== ss || void 0 !== Os, ks = null !== (Es = null !== (Ps = null !== ss && void 0 !== ss ? ss : Os) && void 0 !== Ps ? Ps : zs && ts.get(zs)) && void 0 !== Es ? Es : SC(Cs)
+             Vb = null !== bb || void 0 !== rb, Yb = null !== (Hb = null !== (Sb = null !== bb && void 0 !== bb ? bb : rb) && void 0 !== Sb ? Sb : fb && Qb.get(fb)) && void 0 !== Hb ? Hb : lL(Lb)
```

#### 153. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1938` → after: `L2113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2113) · [Before (L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1938)

```diff
-             if ("cursor" === (0, Ds.m)().inventoryNavigation) {
+             if ("cursor" === (0, wb.f)().inventoryNavigation) {
```

#### 154. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1966` → after: `L2141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2141) · [Before (L1966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1966)

```diff
-           this.focusTarget = Cs, (null === Cs || void 0 === Cs ? void 0 : Cs.element) !== this.focused && (this.focused = null !== (ss = null === Cs || void 0 === Cs ? void 0 : Cs.element) && void 0 !== ss ? ss : null, Cs && (this.panelMemory.set(Cs.panel, Cs.element), this.lastR … [truncated]
+           this.focusTarget = Lb, (null === Lb || void 0 === Lb ? void 0 : Lb.element) !== this.focused && (this.focused = null !== (bb = null === Lb || void 0 === Lb ? void 0 : Lb.element) && void 0 !== bb ? bb : null, Lb && (this.panelMemory.set(Lb.panel, Lb.element), this.lastR … [truncated]
```

#### 155. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1970` → after: `L2145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2145) · [Before (L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1970)

```diff
-             ks = ts && (0, Ds.m)().cursorMagnetism ? hC(wC(ts)) : null;
+             Yb = Qb && (0, wb.f)().cursorMagnetism ? rL(kL(Qb)) : null;
```

#### 156. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1973` → after: `L2148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2148) · [Before (L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1973)

```diff
-             moveDeadzone: (0, Ds.m)().moveDeadzone,
+             moveDeadzone: (0, wb.f)().moveDeadzone,
```

#### 157. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1976` → after: `L2151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2151) · [Before (L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L1976)

```diff
-             cursorSpeedPercent: (0, Ds.m)().cursorSpeed,
+             cursorSpeedPercent: (0, wb.f)().cursorSpeed,
```

#### 158. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2009` → after: `L2184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2184) · [Before (L2009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2009)

```diff
-             return null !== (ks = TC(os, Cs, ts)) && void 0 !== ks ? ks : MC(ss, Cs)
+             return null !== (Yb = GL(Vb, Lb, Qb)) && void 0 !== Yb ? Yb : TL(bb, Lb)
```

#### 159. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2014` → after: `L2189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2189) · [Before (L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2014)

```diff
-           return !jC.some((Cs => (0, ps.j)(Cs) === ss)) && !(ss === (0, ps.j)("inventory") && tt())
+           return !vL.some((Lb => (0, Ab.h)(Lb) === bb)) && !(bb === (0, Ab.h)("inventory") && bQ())
```

#### 160. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2017` → after: `L2192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2192) · [Before (L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2017)

```diff
-           const ts = (0, Ds.m)().inventoryNavigation,
+           const Qb = (0, wb.f)().inventoryNavigation,
```

#### 161. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2023` → after: `L2198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2198) · [Before (L2023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2023)

```diff
-           for (const zs of fs.w) {
+           for (const fb of Gb.y) {
```

#### 162. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2027` → after: `L2202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2202) · [Before (L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2027)

```diff
-           const Es = this.stickGate.update(ss.leftStick, (0, Ds.m)().moveDeadzone);
+           const Hb = this.stickGate.update(bb.leftStick, (0, wb.f)().moveDeadzone);
```

#### 163. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2029-L2030` → after: `L2204-L2205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2204-L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2204-L2205) · [Before (L2029-L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2029-L2030)

```diff
-             const Cs = ((ss, Cs, ts, ks) => "hybrid" !== ss ? "cursor" === ss : !ks && (Cs || ts))(ts, null !== this.pointer, Es, null !== os);
-             return Cs && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(ss, "cursor" === ts ? ks : {
+             const Lb = ((bb, Lb, Qb, Yb) => "hybrid" !== bb ? "cursor" === bb : !Yb && (Lb || Qb))(Qb, null !== this.pointer, Hb, null !== Vb);
+             return Lb && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(bb, "cursor" === Qb ? Yb : {
```

#### 164. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2035-L2036` → after: `L2210-L2211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2210-L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2210-L2211) · [Before (L2035-L2036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2035-L2036)

```diff
-           const Ps = (0, fs.f)(ss.leftStick, (0, Ds.m)().moveDeadzone),
-             Os = this.stickRepeat.update(Es ? (0, fs.cb)(Ps) : null, Cs);
+           const Sb = (0, Gb.i)(bb.leftStick, (0, wb.f)().moveDeadzone),
+             rb = this.stickRepeat.update(Hb ? (0, Gb._)(Sb) : null, Lb);
```

#### 165. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2047-L2048` → after: `L2222-L2223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2222-L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2222-L2223) · [Before (L2047-L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2047-L2048)

```diff
-           const ss = (0, ms.p)();
-           ss && (this.targets.invalidate(), this.setFocus((0, ms.c)(this.getTargets().targets, ss)))
+           const bb = (0, vb.o)();
+           bb && (this.targets.invalidate(), this.setFocus((0, vb.e)(this.getTargets().targets, bb)))
```

#### 166. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2052-L2053` → after: `L2227-L2228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2227-L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2227-L2228) · [Before (L2052-L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2052-L2053)

```diff
-           const os = ss.wasPressed((0, ps.j)("inventoryPanelPrevious")),
-             Es = ss.wasPressed((0, ps.j)("inventoryPanelNext"));
+           const Vb = bb.wasPressed((0, Ab.h)("inventoryPanelPrevious")),
+             Hb = bb.wasPressed((0, Ab.h)("inventoryPanelNext"));
```

#### 167. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2065` → after: `L2240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2240) · [Before (L2065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2065)

```diff
-           })(Ps, GC), hs = null !== (Cs = null === (ts = this.focusTarget) || void 0 === ts ? void 0 : ts.panel) && void 0 !== Cs ? Cs : null, xs = Es ? 1 : -1, 0 === zs.length ? null : zs[pC(null === hs ? -1 : zs.indexOf(hs), zs.length, xs)]);
+           })(Sb, gL), mb = null !== (Lb = null === (Qb = this.focusTarget) || void 0 === Qb ? void 0 : Qb.panel) && void 0 !== Lb ? Lb : null, Fb = Hb ? 1 : -1, 0 === fb.length ? null : fb[fL(null === mb ? -1 : fb.indexOf(mb), fb.length, Fb)]);
```

#### 168. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2070` → after: `L2245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2245) · [Before (L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2070)

```diff
-             fs = null !== (ks = qs.find((ss => ss.element === Ds && ss.visible))) && void 0 !== ks ? ks : ot(qs, (0, ms.f)());
+             Gb = null !== (Yb = Xb.find((bb => bb.element === wb && bb.visible))) && void 0 !== Yb ? Yb : QQ(Xb, (0, vb.h)());
```

#### 169. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2074-L2075` → after: `L2249-L2250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2249-L2250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2249-L2250) · [Before (L2074-L2075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2074-L2075)

```diff
-           const ts = (0, ps.j)("menuPageUp"),
-             ks = (0, ps.j)("menuPageDown"),
+           const Qb = (0, Ab.h)("menuPageUp"),
+             Yb = (0, Ab.h)("menuPageDown"),
```

#### 170. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2080` → after: `L2255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2255) · [Before (L2080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2080)

```diff
-           if (!ss.wasPressed(Es ? ks : ts) && this.hasCategories) return;
+           if (!bb.wasPressed(Hb ? Yb : Qb) && this.hasCategories) return;
```

#### 171. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2086` → after: `L2261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2261) · [Before (L2086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2086)

```diff
-               return (0, Qs.q)(ks, (0, Qs.E)(ks)), !0
+               return (0, yb.n)(Yb, (0, yb.A)(Yb)), !0
```

#### 172. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2090` → after: `L2265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2265) · [Before (L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2090)

```diff
-             const ss = null !== (Os = null === (zs = this.focusTarget) || void 0 === zs ? void 0 : zs.scrollGroup) && void 0 !== Os ? Os : null,
+             const bb = null !== (rb = null === (fb = this.focusTarget) || void 0 === fb ? void 0 : fb.scrollGroup) && void 0 !== rb ? rb : null,
```

#### 173. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2099` → after: `L2274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2274) · [Before (L2099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2099)

```diff
-           } = this.getTargets(), xs = this.currentTarget(), Ds = xs && UC(xs) ? xs : hs.find((ss => UC(ss) && ss.visible));
+           } = this.getTargets(), Fb = this.currentTarget(), wb = Fb && OL(Fb) ? Fb : mb.find((bb => OL(bb) && bb.visible));
```

#### 174. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2105` → after: `L2280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2280) · [Before (L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2105)

```diff
-               Ps = os.y + ("Down" === ts ? ks : -ks);
+               Sb = Vb.y + ("Down" === Qb ? Yb : -Yb);
```

#### 175. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2117` → after: `L2292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2292) · [Before (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2117)

```diff
-           this.setFocus(null !== qs && void 0 !== qs ? qs : Ds)
+           this.setFocus(null !== Xb && void 0 !== Xb ? Xb : wb)
```

#### 176. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2124` → after: `L2299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2299) · [Before (L2124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2124)

```diff
-           } = this.getTargets(), zs = this.pointer, hs = !zs && this.focusTarget && UC(this.focusTarget) ? this.focusTarget.scrollContainer : null, ps = zs && (null === (Cs = Os.find((ss => ss.clip && XC(ss.clip, zs)))) || void 0 === Cs ? void 0 : Cs.scrollContainer), xs = null ! … [truncated]
+           } = this.getTargets(), fb = this.pointer, mb = !fb && this.focusTarget && OL(this.focusTarget) ? this.focusTarget.scrollContainer : null, Ab = fb && (null === (Lb = rb.find((bb => bb.clip && iL(bb.clip, fb)))) || void 0 === Lb ? void 0 : Lb.scrollContainer), Fb = null ! … [truncated]
```

#### 177. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2144` → after: `L2319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2319) · [Before (L2144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2144)

```diff
-           }, ks = this.focused ? BC(this.focused) : null, os = ks ? (0, YC.c)(ks) : null;
+           }, Yb = this.focused ? KL(this.focused) : null, Vb = Yb ? (0, WL.e)(Yb) : null;
```

#### 178. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2160` → after: `L2335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2335) · [Before (L2160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2160)

```diff
-               const Es = (0, ps.j)(os);
+               const Hb = (0, Ab.h)(Vb);
```

#### 179. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2173-L2174` → after: `L2348-L2349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2348-L2349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2348-L2349) · [Before (L2173-L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2173-L2174)

```diff
-           const ks = ss.wasPressed((0, ps.j)("inventoryPrimary")) || ss.wasPressed((0, ps.j)("inventoryHotbarSwap"));
-           if (!ks && !ss.wasPressed((0, ps.j)("inventoryClose")) && !Cs.isHolding()) return !(ss.wasPressed((0, ps.j)("inventory")) && tt());
+           const Yb = bb.wasPressed((0, Ab.h)("inventoryPrimary")) || bb.wasPressed((0, Ab.h)("inventoryHotbarSwap"));
+           if (!Yb && !bb.wasPressed((0, Ab.h)("inventoryClose")) && !Lb.isHolding()) return !(bb.wasPressed((0, Ab.h)("inventory")) && bQ());
```

#### 180. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2185` → after: `L2360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2360) · [Before (L2185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2185)

```diff
-           } = this.getTargets(), os = document.querySelector(eC), Es = null !== (Cs = os && ks.get(os)) && void 0 !== Cs ? Cs : ts.find((ss => "hotbar" === ss.panel));
+           } = this.getTargets(), Vb = document.querySelector(UL), Hb = null !== (Lb = Vb && Yb.get(Vb)) && void 0 !== Lb ? Lb : Qb.find((bb => "hotbar" === bb.panel));
```

#### 181. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2195` → after: `L2370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2370) · [Before (L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2195)

```diff
-           const ks = (0, ps.j)("inventoryDrop");
+           const Yb = (0, Ab.h)("inventoryDrop");
```

#### 182. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2198` → after: `L2373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2373) · [Before (L2198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2198)

```diff
-               kind: "hO"
+               kind: "zA"
```

#### 183. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2203` → after: `L2378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2378) · [Before (L2203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2203)

```diff
-             return void(ss && (this.dropFrom(ss, !1, ts), this.dropLatch.press(ss, this.focusKey(), Cs, Ts.b[(0, Ds.m)().tapHoldTime].dropStackMs), this.afterAction()))
+             return void(bb && (this.dropFrom(bb, !1, Qb), this.dropLatch.press(bb, this.focusKey(), Lb, kb.e[(0, wb.f)().tapHoldTime].dropStackMs), this.afterAction()))
```

#### 184. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2207` → after: `L2382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2382) · [Before (L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2207)

```diff
-           Es && ((ss, Cs, ts) => "hO" === ss.kind ? Cs : !Cs && ts(ss.idx))(Es, ts.isHolding(), ts.hasItemAt) && (this.dropFrom(Es, !0, ts), this.afterAction())
+           Hb && ((bb, Lb, Qb) => "zA" === bb.kind ? Lb : !Lb && Qb(bb.idx))(Hb, Qb.isHolding(), Qb.hasItemAt) && (this.dropFrom(Hb, !0, Qb), this.afterAction())
```

#### 185. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2210` → after: `L2385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2385) · [Before (L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2210)

```diff
-           "hO" === ss.kind ? ts.dropHeld(Cs, this.slotPoint()) : ts.dropSlot(ss.idx, Cs)
+           "zA" === bb.kind ? Qb.dropHeld(Lb, this.slotPoint()) : Qb.dropSlot(bb.idx, Lb)
```

#### 186. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2230` → after: `L2405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2405) · [Before (L2230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2230)

```diff
-           switch (Es && kt.has(ss) && (0, Ms.C)(Es), ss) {
+           switch (Hb && LQ.has(bb) && (0, ib.z)(Hb), bb) {
```

#### 187. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2248` → after: `L2423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2423) · [Before (L2248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2248)

```diff
-               (0, Qs.q)(Es, (0, Qs.E)(Es));
+               (0, yb.n)(Hb, (0, yb.A)(Hb));
```

#### 188. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2251` → after: `L2426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2426) · [Before (L2251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2251)

```diff
-               (0, Qs.R)(Es) && (0, Qs.N)(Es);
+               (0, yb.P)(Hb) && (0, yb.N)(Hb);
```

#### 189. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2282` → after: `L2457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2457) · [Before (L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2282)

```diff
-           })(ss, this.state) || (this.state = ss, hs.j.vx(WC.e, ss))
+           })(bb, this.state) || (this.state = bb, mb.i.YF(hL.d, bb))
```

#### 190. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2286-L2289` → after: `L2461-L2464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2461-L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2461-L2464) · [Before (L2286-L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2286-L2289)

```diff
-     var zt = ts(10886),
-       ht = ts(392),
-       pt = ts(1974),
-       xt = ts(10350);
+     var SQ = Qb(10899),
+       rQ = Qb(430),
+       fQ = Qb(2025),
+       mQ = Qb(10398);
```

#### 191. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2291` → after: `L2466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2466) · [Before (L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2291)

```diff
-       qt = ss => ss instanceof HTMLElement && (0, sC.n)(ss) && !(0, sC.r)(ss),
+       FQ = bb => bb instanceof HTMLElement && (0, Rb.n)(bb) && !(0, Rb.q)(bb),
```

#### 192. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2295` → after: `L2470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2470) · [Before (L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2295)

```diff
-         for (const os of null !== (ts = null === (ks = ss.parentElement) || void 0 === ks ? void 0 : ks.children) && void 0 !== ts ? ts : []) {
+         for (const Vb of null !== (Qb = null === (Yb = bb.parentElement) || void 0 === Yb ? void 0 : Yb.children) && void 0 !== Qb ? Qb : []) {
```

#### 193. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2354` → after: `L2529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2529) · [Before (L2354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2354)

```diff
-           ks[ts] && !(os ? Es : Ps) || Os.add(ts)
+           Yb[Qb] && !(Vb ? Hb : Sb) || rb.add(Qb)
```

#### 194. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2423-L2432` → after: `L2598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2598) · [Before (L2423-L2432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2423-L2432)

```diff
-     var Bt = ts(2028),
-       bt = ts(10893),
-       ct = ts(10897);
-     const Kt = ss => {
-         if ("death" !== ss || "inGame" !== zs.c.get("gameState") || "off" === (0, Ds.m)().quickChat || null === (0, Bt.e)()) return !1;
-         const Cs = (0, ps.j)("chat");
-         return Cs !== (0, ps.j)("menuConfirm") && Cs !== (0, ps.j)("menuBack")
-       },
-       Rt = new bt.b;
-     var Lt = ts(5602),
+     var eQ = Qb(2109),
```

#### 195. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2434` → after: `L2600-L2609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2600-L2609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2600-L2609) · [Before (L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2434)

```diff
-       Ut = ts(10910);
+       pQ = Qb(10907);
+     const MQ = bb => {
+         if ("death" !== bb || "inGame" !== fb.c.get("gameState") || "off" === (0, wb.f)().quickChat || null === (0, eQ.d)()) return !1;
+         const Lb = (0, Ab.h)("chat");
+         return Lb !== (0, Ab.h)("menuConfirm") && Lb !== (0, Ab.h)("menuBack")
+       },
+       oQ = new KQ.d;
+     var jQ = Qb(5719),
+       IQ = Qb(10909),
+       EQ = Qb(10911);
```

#### 196. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2446` → after: `L2621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2621) · [Before (L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2446)

```diff
-               for (const ks of (0, sC.f)(Cs)) {
+               for (const Yb of (0, Rb.h)(Lb)) {
```

#### 197. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2462` → after: `L2637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2637) · [Before (L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2462)

```diff
-         })([...ts.querySelectorAll("[data-pad-tab]")].filter((ss => (0, sC.n)(ss) && !(0, sC.r)(ss))), ks);
+         })([...Qb.querySelectorAll("[data-pad-tab]")].filter((bb => (0, Rb.n)(bb) && !(0, Rb.q)(bb))), Yb);
```

#### 198. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2464` → after: `L2639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2639) · [Before (L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2464)

```diff
-         const Ps = null !== (os = null === ss || void 0 === ss ? void 0 : ss.getFocused()) && void 0 !== os ? os : null,
+         const Sb = null !== (Vb = null === bb || void 0 === bb ? void 0 : bb.getFocused()) && void 0 !== Vb ? Vb : null,
```

#### 199. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2467` → after: `L2642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2642) · [Before (L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2467)

```diff
-         (0, Qs.d)(Es), ss && (zs ? Wt(ss, Cs, zs, ts) : ss.setFocus(Es, {
+         (0, yb.e)(Hb), bb && (fb ? BQ(bb, Lb, fb, Qb) : bb.setFocus(Hb, {
```

#### 200. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2473-L2474` → after: `L2648-L2649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2648-L2649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2648-L2649) · [Before (L2473-L2474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2473-L2474)

```diff
-         const ts = Ks(null !== (Cs = Gs(ss, "x")) && void 0 !== Cs ? Cs : ss),
-           ks = (0, sC.c)(ss).filter((ss => !(0, sC.r)(ss))),
+         const Qb = Ib(null !== (Lb = eb(bb, "x")) && void 0 !== Lb ? Lb : bb),
+           Yb = (0, Rb.d)(bb).filter((bb => !(0, Rb.q)(bb))),
```

#### 201. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2476` → after: `L2651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2651) · [Before (L2476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2476)

```diff
-         return (os.length > 0 ? os : ks).sort(((ss, Cs) => Gt(ss.getBoundingClientRect(), Cs.getBoundingClientRect())))
+         return (Vb.length > 0 ? Vb : Yb).sort(((bb, Lb) => gQ(bb.getBoundingClientRect(), Lb.getBoundingClientRect())))
```

#### 202. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2502` → after: `L2677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2677) · [Before (L2502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2502)

```diff
-         const Es = null !== (ks = null === ss || void 0 === ss ? void 0 : ss.getFocused()) && void 0 !== ks ? ks : null,
+         const Hb = null !== (Yb = null === bb || void 0 === bb ? void 0 : bb.getFocused()) && void 0 !== Yb ? Yb : null,
```

#### 203. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2504` → after: `L2679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2679) · [Before (L2504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2504)

```diff
-           Os = null !== (os = Es ? Gs(Es, Ps, Cs) : null) && void 0 !== os ? os : Fs(Cs, Ps);
+           rb = null !== (Vb = Hb ? eb(Hb, Sb, Lb) : null) && void 0 !== Vb ? Vb : pb(Lb, Sb);
```

#### 204. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2506` → after: `L2681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2681) · [Before (L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2506)

```diff
-         const zs = Es ? (0, Qs.E)(Es) : null;
+         const fb = Hb ? (0, yb.A)(Hb) : null;
```

#### 205. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2523` → after: `L2698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2698) · [Before (L2523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2523)

```diff
-           Os = Vt((0, Qs.E)(Es), Ps.map((ss => ss.getBoundingClientRect()))),
+           rb = PQ((0, yb.A)(Hb), Sb.map((bb => bb.getBoundingClientRect()))),
```

#### 206. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2525` → after: `L2700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2700) · [Before (L2525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2525)

```diff
-         return ss.setFocus(null !== zs && void 0 !== zs && zs.isConnected ? zs : null !== (ks = Ps[Os]) && void 0 !== ks ? ks : null, {
+         return bb.setFocus(null !== fb && void 0 !== fb && fb.isConnected ? fb : null !== (Yb = Sb[rb]) && void 0 !== Yb ? Yb : null, {
```

#### 207. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2530-L2531` → after: `L2705-L2706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2705-L2706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2705-L2706) · [Before (L2530-L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2530-L2531)

```diff
-         const Cs = (0, ps.j)(ss);
-         return (0, fs.B)(Cs) || xt.y.some((ss => (0, ps.j)(ss) === Cs)) ? null : Cs
+         const Lb = (0, Ab.h)(bb);
+         return (0, Gb.D)(Lb) || mQ.w.some((bb => (0, Ab.h)(bb) === Lb)) ? null : Lb
```

#### 208. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2541` → after: `L2716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2716) · [Before (L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2541)

```diff
-             return null !== (Cs = null === (ts = yt(ss)) || void 0 === ts ? void 0 : ts.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== Cs ? Cs : null
+             return null !== (Lb = null === (Qb = OQ(bb)) || void 0 === Qb ? void 0 : Qb.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== Lb ? Lb : null
```

#### 209. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2544` → after: `L2719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2719) · [Before (L2544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2544)

```diff
-         (0, zt.e)(), ts === ht.l.SETTINGS && (0, pt.k)(zs.c.get("openEverythingMenuName")) ? zs.c.set({
+         (0, SQ.e)(), Qb === rQ.p.SETTINGS && (0, fQ.k)(fb.c.get("openEverythingMenuName")) ? fb.c.set({
```

#### 210. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2546` → after: `L2721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2721) · [Before (L2546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2546)

```diff
-         }) : (0, pt.K)((0, Ut.c)("padMenuShortcut"), ts, ks), ss && Es && os && Wt(ss, Cs, Es, os.closest("[data-pad-tabs]"))
+         }) : (0, fQ.D)((0, EQ.c)("padMenuShortcut"), Qb, Yb), bb && Hb && Vb && BQ(bb, Lb, Hb, Vb.closest("[data-pad-tabs]"))
```

#### 211. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2549-L2551` → after: `L2724-L2726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2724-L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2724-L2726) · [Before (L2549-L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2549-L2551)

```diff
-       mt = ss => null !== (0, gt.d)() && "popup" !== ss.layer.kind && !yt(ss.root) && !Nt(ss.root),
-       jt = (0, Hs.b)(fs.V),
-       sk = (0, Hs.b)(fs.V),
+       ZQ = bb => null !== (0, IQ.c)() && "popup" !== bb.layer.kind && !OQ(bb.root) && !UQ(bb.root),
+       nQ = (0, Tb.e)(Gb.V),
+       vQ = (0, Tb.e)(Gb.V),
```

#### 212. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2554-L2555` → after: `L2729-L2730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2729-L2730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2729-L2730) · [Before (L2554-L2555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2554-L2555)

```diff
-             const ts = (0, ps.j)("chat");
-             return Kt(Cs) && ss.isHeld(ts) ? "hold" === Rt.update(ss.wasPressed(ts), ss.isHeld(ts), performance.now(), Ts.b[(0, Ds.m)().tapHoldTime].wheelMs) && (xs.e.consumeButton(ts), hs.j.vx(ct.p), !0) : (Rt.release(), !1)
+             const Qb = (0, Ab.h)("chat");
+             return MQ(Lb) && bb.isHeld(Qb) ? "hold" === oQ.update(bb.wasPressed(Qb), bb.isHeld(Qb), performance.now(), kb.e[(0, wb.f)().tapHoldTime].wheelMs) && (Fb.c.consumeButton(Qb), mb.i.YF(pQ.l), !0) : (oQ.release(), !1)
```

#### 213. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2562` → after: `L2737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2737) · [Before (L2562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2562)

```diff
-           if (Cs.wasPressed((0, ps.j)(Ps))) {
+           if (Lb.wasPressed((0, Ab.h)(Sb))) {
```

#### 214. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2568` → after: `L2743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2743) · [Before (L2568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2568)

```diff
-               null !== (os = (0, gt.d)()) && void 0 !== os && os(Os) && ss && Cs && Wt(ss, ks, Cs, null)
+               null !== (Vb = (0, IQ.c)()) && void 0 !== Vb && Vb(rb) && bb && Lb && BQ(bb, Yb, Lb, null)
```

#### 215. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2575` → after: `L2750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2750) · [Before (L2575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2575)

```diff
-           const ts = (0, ps.j)(Ps);
+           const Qb = (0, Ab.h)(Sb);
```

#### 216. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2579` → after: `L2754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2754) · [Before (L2579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2579)

```diff
-         return dt(Cs, "pause") ? (Es || (0, pt.t)() && "menu" !== ts.layer.kind || et(ss, ks, (0, pt.t)() ? ht.l.SETTINGS : (0, Lt.e)()), !0) : !!dt(Cs, "leaderboard") && ("home" === ts.layer.kind ? (ss => {
+         return WQ(Lb, "pause") ? (Hb || (0, fQ.p)() && "menu" !== Qb.layer.kind || DQ(bb, Yb, (0, fQ.p)() ? rQ.p.SETTINGS : (0, jQ.b)()), !0) : !!WQ(Lb, "leaderboard") && ("home" === Qb.layer.kind ? (bb => {
```

#### 217. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2581-L2582` → after: `L2756-L2757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2756-L2757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2756-L2757) · [Before (L2581-L2582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2581-L2582)

```diff
-           Cs && (0, Qs.d)(Cs)
-         })(ks) : Es || et(ss, ks, ht.l.LOBBY_LEADERBOARD, "inGame" === zs.c.get("gameState")), !0)
+           Lb && (0, yb.e)(Lb)
+         })(Yb) : Hb || DQ(bb, Yb, rQ.p.LOBBY_LEADERBOARD, "inGame" === fb.c.get("gameState")), !0)
```

#### 218. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2587` → after: `L2762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2762) · [Before (L2587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2587)

```diff
-         if (Cs.wasPressed((0, ps.j)("menuSecondary"))) {
+         if (Lb.wasPressed((0, Ab.h)("menuSecondary"))) {
```

#### 219. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2590` → after: `L2765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2765) · [Before (L2590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2590)

```diff
-           if (os) return (0, Qs.d)(os), !0;
+           if (Vb) return (0, yb.e)(Vb), !0;
```

#### 220. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2593` → after: `L2768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2768) · [Before (L2593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2593)

```diff
-             return Cs && (0, sC.q)(Cs, ts.root) ? (ss.setFocus(Cs, {
+             return Lb && (0, Rb.o)(Lb, Qb.root) ? (bb.setFocus(Lb, {
```

#### 221. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2595` → after: `L2770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2770) · [Before (L2595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2595)

```diff
-             }), (0, Qs.d)(Cs)) : zs.c.set({
+             }), (0, yb.e)(Lb)) : fb.c.set({
```

#### 222. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2603` → after: `L2778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2778) · [Before (L2603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2603)

```diff
-           if (!os || !(0, sC.n)(os)) return void(0, pt.K)((0, Ut.c)("padMenuShortcut"), ht.l.SOCIAL);
+           if (!Vb || !(0, Rb.n)(Vb)) return void(0, fQ.D)((0, EQ.c)("padMenuShortcut"), rQ.p.SOCIAL);
```

#### 223. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2605` → after: `L2780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2780) · [Before (L2605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2605)

```diff
-           const Es = null !== (ts = null === (ks = os.querySelector("[data-pad-friends-start]")) || void 0 === ks ? void 0 : ks.getBoundingClientRect().top) && void 0 !== ts ? ts : -1 / 0,
+           const Hb = null !== (Qb = null === (Yb = Vb.querySelector("[data-pad-friends-start]")) || void 0 === Yb ? void 0 : Yb.getBoundingClientRect().top) && void 0 !== Qb ? Qb : -1 / 0,
```

#### 224. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2608` → after: `L2783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2783) · [Before (L2608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2608)

```diff
-             zs = Os.length > 0 ? Os : Ps,
+             fb = rb.length > 0 ? rb : Sb,
```

#### 225. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2617` → after: `L2792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2792) · [Before (L2617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2617)

```diff
-         const os = (0, Qs.G)(ss);
+         const Vb = (0, yb.B)(bb);
```

#### 226. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2619-L2620` → after: `L2794-L2795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2794-L2795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2794-L2795) · [Before (L2619-L2620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2619-L2620)

```diff
-         const Es = (null !== (Cs = null !== (ts = null !== (ks = ss.getAttribute("aria-label")) && void 0 !== ks ? ks : ss.getAttribute("title")) && void 0 !== ts ? ts : ss.textContent) && void 0 !== Cs ? Cs : "").replace(/\s+/g, " ").trim();
-         return Es ? `${ss.tagName}:${Es.slice(0,100)}` : null
+         const Hb = (null !== (Lb = null !== (Qb = null !== (Yb = bb.getAttribute("aria-label")) && void 0 !== Yb ? Yb : bb.getAttribute("title")) && void 0 !== Qb ? Qb : bb.textContent) && void 0 !== Lb ? Lb : "").replace(/\s+/g, " ").trim();
+         return Hb ? `${bb.tagName}:${Hb.slice(0,100)}` : null
```

#### 227. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2641` → after: `L2816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2816) · [Before (L2641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2641)

```diff
-           Es = (0, Qs.G)(Cs),
+           Hb = (0, yb.B)(Lb),
```

#### 228. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2665` → after: `L2840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2840) · [Before (L2665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2665)

```diff
-         return null !== (ts = null !== (ks = Ps[os.ordinal]) && void 0 !== ks ? ks : Ps[0]) && void 0 !== ts ? ts : null
+         return null !== (Qb = null !== (Yb = Sb[Vb.ordinal]) && void 0 !== Yb ? Yb : Sb[0]) && void 0 !== Qb ? Qb : null
```

#### 229. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2671` → after: `L2846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2846) · [Before (L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2671)

```diff
-     var Pk = ts(1489);
+     var QY = Qb(1551);
```

#### 230. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2686` → after: `L2861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2861) · [Before (L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2686)

```diff
-             const ts = (null !== (ks = ss[Es]) && void 0 !== ks ? ks : 0) - (null !== (os = Cs[Es]) && void 0 !== os ? os : 0);
+             const Qb = (null !== (Yb = bb[Hb]) && void 0 !== Yb ? Yb : 0) - (null !== (Vb = Lb[Hb]) && void 0 !== Vb ? Vb : 0);
```

#### 231. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2699` → after: `L2874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2874) · [Before (L2699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2699)

```diff
-         return null !== (ts = zk(ss.root, Cs.root)) && void 0 !== ts ? ts : ss.order > Cs.order
+         return null !== (Qb = VY(bb.root, Lb.root)) && void 0 !== Qb ? Qb : bb.order > Lb.order
```

#### 232. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2708-L2709` → after: `L2883-L2884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2883-L2884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2883-L2884) · [Before (L2708-L2709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2708-L2709)

```diff
-           ts = "number" === typeof Cs ? Cs : null;
-         if (null !== ts && ts === Dk && qk === (0, Pk.c)()) return xk;
+           Qb = "number" === typeof Lb ? Lb : null;
+         if (null !== Qb && Qb === fY && mY === (0, QY.e)()) return rY;
```

#### 233. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2713` → after: `L2888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2888) · [Before (L2713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2713)

```diff
-         for (const Ps of (0, Pk.e)()) {
+         for (const Sb of (0, QY.f)()) {
```

#### 234. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2724-L2725` → after: `L2899-L2900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2899-L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2899-L2900) · [Before (L2724-L2725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2724-L2725)

```diff
-         xk = ks, Dk = ts, qk = (0, Pk.c)();
-         for (const Ps of os)(0, Pk.f)(Ps);
+         rY = Yb, fY = Qb, mY = (0, QY.e)();
+         for (const Sb of Vb)(0, QY.i)(Sb);
```

#### 235. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2734` → after: `L2909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2909) · [Before (L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2734)

```diff
-         return null !== (ss = null === (Cs = fk()) || void 0 === Cs ? void 0 : Cs.root) && void 0 !== ss ? ss : null
+         return null !== (bb = null === (Lb = AY()) || void 0 === Lb ? void 0 : Lb.root) && void 0 !== bb ? bb : null
```

#### 236. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2742` → after: `L2917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2917) · [Before (L2742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2742)

```diff
-       Ak = (0, Ds.m)().menuNavigation,
+       kY = (0, wb.f)().menuNavigation,
```

#### 237. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2746-L2747` → after: `L2921-L2922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2921-L2922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2921-L2922) · [Before (L2746-L2747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2746-L2747)

```diff
-     hs.j.subscribe(Ds.i, (() => {
-       const ss = (0, Ds.m)().menuNavigation;
+     mb.i.subscribe(wb.d, (() => {
+       const bb = (0, wb.f)().menuNavigation;
```

#### 238. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2752` → after: `L2927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2927) · [Before (L2752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2752)

```diff
-         return null !== (ss = wk) && void 0 !== ss ? ss : (0, Ds.m)().menuNavigation
+         return null !== (bb = GY) && void 0 !== bb ? bb : (0, wb.f)().menuNavigation
```

#### 239. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2779` → after: `L2954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2954) · [Before (L2779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2779)

```diff
-           has: (0, sC.g)(ss)
+           has: (0, Rb.l)(bb)
```

#### 240. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2805-L2806` → after: `L2980-L2981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2980-L2981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2980-L2981) · [Before (L2805-L2806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2805-L2806)

```diff
-     var Kk = ts(5991),
-       Rk = ts(6905);
+     var pY = Qb(6119),
+       MY = Qb(7060);
```

#### 241. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2808` → after: `L2983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L2983) · [Before (L2808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2808)

```diff
-       gk = `${Lk}, [data-pad-back]`,
+       jY = `${oY}, [data-pad-back]`,
```

#### 242. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2839-L2840` → after: `L3014-L3015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3014-L3015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L3014-L3015) · [Before (L2839-L2840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2839-L2840)

```diff
-         const ts = ss.querySelector(`${rk}[data-pad-selected='true']`);
-         return ts && Cs.includes(ts) ? ts : null
+         const Qb = bb.querySelector(`${hY}[data-pad-selected='true']`);
+         return Qb && Lb.includes(Qb) ? Qb : null
```

#### 243. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2856` → after: `L3031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L3031) · [Before (L2856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2856)

```diff
-         if (Os && Os !== Ps) return Ps || (this.contentReturn = new WeakRef(ss)), null !== (zs = Zk(Os, ts)) && void 0 !== zs ? zs : Cs;
+         if (rb && rb !== Sb) return Sb || (this.contentReturn = new WeakRef(bb)), null !== (fb = tY(rb, Qb)) && void 0 !== fb ? fb : Lb;
```

#### 244. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2860` → after: `L3035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L3035) · [Before (L2860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2860)

```diff
-         return ps && hs.contains(ps) && ts.includes(ps) ? ps : null !== (Es = this.pickRegionStart(hs, Gs(Cs, "y", ks), ts)) && void 0 !== Es ? Es : Cs
+         return Ab && mb.contains(Ab) && Qb.includes(Ab) ? Ab : null !== (Hb = this.pickRegionStart(mb, eb(Lb, "y", Yb), Qb)) && void 0 !== Hb ? Hb : Lb
```

#### 245. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2868` → after: `L3043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L3043) · [Before (L2868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2868)

```diff
-         return ts.some((ss => Es.contains(ss) && !ss.closest(gk))) || !Cs.closest(gk) ? Es : null
+         return Qb.some((bb => Hb.contains(bb) && !bb.closest(jY))) || !Lb.closest(jY) ? Hb : null
```

#### 246. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2897` → after: `L3072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L3072) · [Before (L2897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2897)

```diff
-         for (const Es of (0, sC.f)(ss)) {
+         for (const Hb of (0, Rb.h)(bb)) {
```

#### 247. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2917` → after: `L3092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L3092) · [Before (L2917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2917)

```diff
-           if (ts) return Cs === ss || Cs.querySelectorAll(sC.b).length <= 1 ? ts : null;
+           if (Qb) return Lb === bb || Lb.querySelectorAll(Rb.b).length <= 1 ? Qb : null;
```

#### 248. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2923` → after: `L3098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L3098) · [Before (L2923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2923)

```diff
-         (0, Qs.t)(ss, Cs, ts);
+         (0, yb.q)(bb, Lb, Qb);
```

#### 249. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2926` → after: `L3101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L3101) · [Before (L2926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2926)

```diff
-         ks !== os && (0, Qs.t)(ks, os, os ? (0, Qs.E)(os) : ts, {
+         Yb !== Vb && (0, yb.q)(Yb, Vb, Vb ? (0, yb.A)(Vb) : Qb, {
```

#### 250. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2941` → after: `L3116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L3116) · [Before (L2941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2941)

```diff
-         this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new Ek, this.tabStripNav = new Jk, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepe … [truncated]
+         this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new LY, this.tabStripNav = new qY, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepe … [truncated]
```

#### 251. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2947` → after: `L3122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L3122) · [Before (L2947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2947)

```diff
-         const ss = xs.e.register({
+         const bb = Fb.c.register({
```

#### 252. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2949` → after: `L3124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L3124) · [Before (L2949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2949)

```diff
-             isActive: () => (0, qs.h)() && "focus" === Bk(),
+             isActive: () => (0, Xb.i)() && "focus" === JY(),
```

#### 253. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2956` → after: `L3131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L3131) · [Before (L2956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2956)

```diff
-             wakePressActs: ss => (0, xs.h)(ss) || ss === (0, ps.j)("menuConfirm") && (0, Qs.M)((0, qs.b)())
+             wakePressActs: bb => (0, Fb.e)(bb) || bb === (0, Ab.h)("menuConfirm") && (0, yb.J)((0, Xb.b)())
```

#### 254. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2958-L2959` → after: `L3133-L3134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3133-L3134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L3133-L3134) · [Before (L2958-L2959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2958-L2959)

```diff
-           Cs = (0, Pk.j)((ss => {
-             const Cs = (0, Pk.m)(ss);
+           Lb = (0, QY.k)((bb => {
+             const Lb = (0, QY.n)(bb);
```

#### 255. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2963-L2964` → after: `L3138-L3139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3138-L3139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L3138-L3139) · [Before (L2963-L2964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2963-L2964)

```diff
-         const ks = Ps.h.onFrame((ss => {
-             (0, qs.h)() || ss.timestampMs - ts < 100 || (ts = ss.timestampMs, fk())
+         const Yb = Sb.f.onFrame((bb => {
+             (0, Xb.i)() || bb.timestampMs - Qb < 100 || (Qb = bb.timestampMs, AY())
```

#### 256. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2967` → after: `L3142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L3142) · [Before (L2967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2967)

```diff
-             ss.isTrusted && ss.target instanceof Element && Ps.h.getActivePad() && this.noteChosenStop(ss.target)
+             bb.isTrusted && bb.target instanceof Element && Sb.f.getActivePad() && this.noteChosenStop(bb.target)
```

#### 257. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2977` → after: `L3152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L3152) · [Before (L2977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2977)

```diff
-         const os = null !== (Cs = null === (ts = ss.closest(".Dropdown-root")) || void 0 === ts ? void 0 : ts.querySelector(".Dropdown-control")) && void 0 !== Cs ? Cs : ss,
+         const Vb = null !== (Lb = null === (Qb = bb.closest(".Dropdown-root")) || void 0 === Qb ? void 0 : Qb.querySelector(".Dropdown-control")) && void 0 !== Lb ? Lb : bb,
```

#### 258. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2980` → after: `L3155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L3155) · [Before (L2980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2980)

```diff
-         const Ps = (0, Pk.m)(ks.layer);
+         const Sb = (0, QY.n)(Yb.layer);
```

#### 259. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2984` → after: `L3159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L3159) · [Before (L2984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L2984)

```diff
-         }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = Es, this.lastFocusedCentre = (0, Qs.E)(Es), this.rememberFocus(Es), this.notify())
+         }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = Hb, this.lastFocusedCentre = (0, yb.A)(Hb), this.rememberFocus(Hb), this.notify())
```

#### 260. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3005` → after: `L3180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L3180) · [Before (L3005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L3005)

```diff
-           this.stickRepeat.reset(), null !== (ss = this.focused) && void 0 !== ss && ss.isConnected && jk(this.focused, null, (0, Qs.E)(this.focused)), this.notify()
+           this.stickRepeat.reset(), null !== (bb = this.focused) && void 0 !== bb && bb.isConnected && ZY(this.focused, null, (0, yb.A)(this.focused)), this.notify()
```

#### 261. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3025-L3027` → after: `L3200-L3202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3200-L3202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L3200-L3202) · [Before (L3025-L3027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L3025-L3027)

```diff
-           const Cs = (0, Qs.E)(ss);
-           this.lastFocusedCentre = Cs, this.movedInLayer && this.rememberFocus(ss), jk(os, ss, Cs), "false" === ss.getAttribute("aria-pressed") && ss.closest("[data-pad-select-on-focus]") && (0, Qs.d)(ss)
-         } else os && jk(os, null, (0, Qs.E)(os));
+           const Lb = (0, yb.A)(bb);
+           this.lastFocusedCentre = Lb, this.movedInLayer && this.rememberFocus(bb), ZY(Vb, bb, Lb), "false" === bb.getAttribute("aria-pressed") && bb.closest("[data-pad-select-on-focus]") && (0, yb.e)(bb)
+         } else Vb && ZY(Vb, null, (0, yb.A)(Vb));
```

#### 262. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3042` → after: `L3217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L3217) · [Before (L3042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L3042)

```diff
-         const Es = (0, Pk.m)(Cs.layer);
+         const Hb = (0, QY.n)(Lb.layer);
```

#### 263. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3061` → after: `L3236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L3236) · [Before (L3061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L3061)

```diff
-         return (0, sC.c)(ss).filter((ss => !(0, sC.r)(ss)))
+         return (0, Rb.d)(bb).filter((bb => !(0, Rb.q)(bb)))
```

#### 264. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3067` → after: `L3242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L3242) · [Before (L3067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L3067)

```diff
-         const ks = null !== (Cs = this.findOpenDropdown(ts)) && void 0 !== Cs ? Cs : ts,
+         const Yb = null !== (Lb = this.findOpenDropdown(Qb)) && void 0 !== Lb ? Lb : Qb,
```

#### 265. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3069` → after: `L3244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L3244) · [Before (L3069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L3069)

```diff
-           Es = (0, Pk.m)(ks.layer);
+           Hb = (0, QY.n)(Yb.layer);
```

#### 266. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3072` → after: `L3247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L3247) · [Before (L3072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L3072)

```diff
-           if (null !== this.layerKey && ks.root === this.layerRoot && Cs && (0, sC.q)(Cs, ks.root)) this.continueLayer(Es, Cs), this.wasActive || this.resume(ks.root, os);
+           if (null !== this.layerKey && Yb.root === this.layerRoot && Lb && (0, Rb.o)(Lb, Yb.root)) this.continueLayer(Hb, Lb), this.wasActive || this.resume(Yb.root, Vb);
```

#### 267. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3077` → after: `L3252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L3252) · [Before (L3077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L3077)

```diff
-             "popup" !== ks.layer.kind || ks !== ts || Os ? "menu" === ks.layer.kind && Ps && "inGame" === zs.c.get("gameState") && !(0, zt.f)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = os + Kk.d) : (this.pressGuardExtends = Cs, this.pressGuardUntilMs = os + (C … [truncated]
+             "popup" !== Yb.layer.kind || Yb !== Qb || rb ? "menu" === Yb.layer.kind && Sb && "inGame" === fb.c.get("gameState") && !(0, SQ.f)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = Vb + pY.c) : (this.pressGuardExtends = Lb, this.pressGuardUntilMs = Vb + (L … [truncated]
```

#### 268. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3080` → after: `L3255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L3255) · [Before (L3080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L3080)

```diff
-         if (this.layerKind = ks.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), ss.wokeDevice && this.focusPointedStop(ks.root), this.validateFocus(ks, os), os < this.pressGuardUntilMs && this.pressGuardExtends && (ss.wasPressed((0, ps.j)("menuConfirm")) || ss … [truncated]
+         if (this.layerKind = Yb.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), bb.wokeDevice && this.focusPointedStop(Yb.root), this.validateFocus(Yb, Vb), Vb < this.pressGuardUntilMs && this.pressGuardExtends && (bb.wasPressed((0, Ab.h)("menuConfirm")) || bb … [truncated]
```

#### 269. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3084-L3085` → after: `L3259-L3260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3259-L3260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L3259-L3260) · [Before (L3084-L3085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L3084-L3085)

```diff
-             return Cs !== nk && (nk = Cs, uk.lock()), uk.update(ss, (0, Ds.m)().moveDeadzone)
-           })(ss.leftStick)) return Os = this.getHandoff(), Sk = Mk(Os), Xk = Tk(), void xs.e.handOffHeldInput();
+             return Lb !== lY && (lY = Lb, aY.lock()), aY.update(bb, (0, wb.f)().moveDeadzone)
+           })(bb.leftStick)) return rb = this.getHandoff(), iY = XY(rb), TY = wY(), void Fb.c.handOffHeldInput();
```

#### 270. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3098` → after: `L3273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L3273) · [Before (L3098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L3098)

```diff
-             (0, Qs.m)(Cs)
+             (0, yb.k)(Lb)
```

#### 271. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3127` → after: `L3302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L3302) · [Before (L3127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L3127)

```diff
-         this.restoredFromMemory = null !== ts, this.setFocus(null !== ts && void 0 !== ts ? ts : this.pickInitial(ss, {
+         this.restoredFromMemory = null !== Qb, this.setFocus(null !== Qb && void 0 !== Qb ? Qb : this.pickInitial(bb, {
```

#### 272. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3139` → after: `L3314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L3314) · [Before (L3139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L3139)

```diff
-         ks && to(ks, ss) ? this.takeOver(ss, ks, Cs) : null !== (ts = this.focused) && void 0 !== ts && ts.isConnected && jk(null, this.focused, (0, Qs.E)(this.focused))
+         Yb && RY(Yb, bb) ? this.takeOver(bb, Yb, Lb) : null !== (Qb = this.focused) && void 0 !== Qb && Qb.isConnected && ZY(null, this.focused, (0, yb.A)(this.focused))
```

#### 273. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3143` → after: `L3318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L3318) · [Before (L3143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L3143)

```diff
-         return null !== (Cs = this.layerKey ? this.findRemembered(ss, this.layerKey) : null) && void 0 !== Cs ? Cs : this.pickInitial(ss, {
+         return null !== (Lb = this.layerKey ? this.findRemembered(bb, this.layerKey) : null) && void 0 !== Lb ? Lb : this.pickInitial(bb, {
```

#### 274. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3155` → after: `L3330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L3330) · [Before (L3155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L3155)

```diff
-           point: ks ? (0, Qs.E)(ks) : null !== (ts = this.lastFocusedCentre) && void 0 !== ts ? ts : this.getLayerStartPoint(os),
+           point: Yb ? (0, yb.A)(Yb) : null !== (Qb = this.lastFocusedCentre) && void 0 !== Qb ? Qb : this.getLayerStartPoint(Vb),
```

#### 275. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3168` → after: `L3343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L3343) · [Before (L3168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L3168)

```diff
-         return (0, Qs.E)(null !== Cs && void 0 !== Cs ? Cs : ss)
+         return (0, yb.A)(null !== Lb && void 0 !== Lb ? Lb : bb)
```

#### 276. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3175` → after: `L3350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L3350) · [Before (L3175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L3175)

```diff
-         } = Cs, Ps = ks instanceof HTMLElement && (0, sC.q)(ks, ss) ? ks : null;
+         } = Lb, Sb = Yb instanceof HTMLElement && (0, Rb.o)(Yb, bb) ? Yb : null;
```

#### 277. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3181` → after: `L3356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/controller.js#L3356) · [Before (L3181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/controller.js#L3181)

```diff
-           }) : this.focusNearest(ss, Es), void(this.focused && this.focused === Cs && this.focused.isConnected && jk(null, this.focused, (0, Qs.E)(this.focused)))
+           }) : this.focusNearest(bb, Hb), void(this.focused && this.focused === Lb && this.focused.isConnected && ZY(null, this.focused, (0, yb.A)(this.focused)))
```
