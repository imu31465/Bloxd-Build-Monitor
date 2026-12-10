# Changed — Bundle Modifications Report (Part 106 / 148)

- **Updated at**: `2026-12-11T03:19 JST`
- **Part**: `106 / 148` (**418** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 105](part-105.md) · [Part 107 →](part-107.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (u5xdw.1043d2f9 → b4ruis.e87503e6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (147 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c)

#### 126. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2353-L2356` → after: `L2353-L2356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2353-L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2353-L2356) · [Before (L2353-L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2353-L2356)

```diff
-       Zr = or(2376),
-       dr = or(3880),
-       Rr = or(1392),
-       gr = or(1425);
+       nf = If(2455),
+       Ef = If(3914),
+       af = If(1440),
+       df = If(1474);
```

#### 127. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2359-L2360` → after: `L2359-L2360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2359-L2360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2359-L2360) · [Before (L2359-L2360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2359-L2360)

```diff
-       const rr = (0, Zr.j)("hiddenPlayerNames");
-       return (0, mr.useCallback)((Wr => "" === Wr ? "" : (0, Rr.e)(Wr, rr)), [rr])
+       const ff = (0, nf.i)("hiddenPlayerNames");
+       return (0, bf.useCallback)((tf => "" === tf ? "" : (0, af.f)(tf, ff)), [ff])
```

#### 128. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2368-L2370` → after: `L2368-L2370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2368-L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2368-L2370) · [Before (L2368-L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2368-L2370)

```diff
-       const mr = null === (Wr = (0, Zr.j)("players").byId[or]) || void 0 === Wr ? void 0 : Wr.cosmetics;
-       return (0, gr.jsx)(dr.e, {
-         cosmetics: null !== mr && void 0 !== mr ? mr : {}
+       const bf = null === (tf = (0, nf.i)("players").byId[If]) || void 0 === tf ? void 0 : tf.cosmetics;
+       return (0, df.jsx)(Ef.b, {
+         cosmetics: null !== bf && void 0 !== bf ? bf : {}
```

#### 129. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2375` → after: `L2375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2375) · [Before (L2375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2375)

```diff
-       return (0, Zr.h)("players", (rr => rr.localId))
+       return (0, nf.g)("players", (ff => ff.localId))
```

#### 130. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2379` → after: `L2379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2379) · [Before (L2379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2379)

```diff
-       return (0, Zr.h)("connectedGame", (rr => rr.replay))
+       return (0, nf.g)("connectedGame", (ff => ff.replay))
```

#### 131. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2403` → after: `L2403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2403) · [Before (L2403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2403)

```diff
-     function Nr(rr) {
+     function of(ff) {
```

#### 132. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2413` → after: `L2413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2413) · [Before (L2413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2413)

```diff
-   64064: (rr, Wr, or) => {
+   64294: (ff, tf, If) => {
```

#### 133. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2415-L2416` → after: `L2415-L2416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2415-L2416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2415-L2416) · [Before (L2415-L2416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2415-L2416)

```diff
-       d: () => Zr,
-       h: () => Vr
+       b: () => nf,
+       d: () => Lf
```

#### 134. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2436` → after: `L2436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2436) · [Before (L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2436)

```diff
-       mr.x === Wr && mr.y === or || (mr.x = Wr, mr.y = or, rr.style.translate = `${Wr}vw ${or}vh`)
+       bf.x === tf && bf.y === If || (bf.x = tf, bf.y = If, ff.style.translate = `${tf}vw ${If}vh`)
```

#### 135. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2439` → after: `L2439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2439) · [Before (L2439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2439)

```diff
-   43316: (rr, Wr, or) => {
+   43329: (ff, tf, If) => {
```

#### 136. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2441` → after: `L2441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2441) · [Before (L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2441)

```diff
-       return void 0 !== rr && null !== rr && rr > 0 ? rr : void 0
+       return void 0 !== ff && null !== ff && ff > 0 ? ff : void 0
```

#### 137. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2449` → after: `L2449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2449) · [Before (L2449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2449)

```diff
-         Rr = null !== dr && void 0 !== dr ? dr : Vr,
+         af = null !== Ef && void 0 !== Ef ? Ef : Lf,
```

#### 138. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2451` → after: `L2451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2451) · [Before (L2451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2451)

```diff
-         Xr = void 0 === gr ? Rr : 60 / gr * 1e3,
+         sf = void 0 === df ? af : 60 / df * 1e3,
```

#### 139. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2453-L2454` → after: `L2453-L2454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2453-L2454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2453-L2454) · [Before (L2453-L2454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2453-L2454)

```diff
-         Sr = null !== (or = null !== (xr = null !== nr && void 0 !== nr ? nr : dr) && void 0 !== xr ? xr : rr.cadenceMs) && void 0 !== or ? or : Vr,
-         Er = void 0 !== (Br = Wr.equipDelay) && null !== Br && Br >= 0 ? Br : void 0;
+         zf = null !== (If = null !== (ef = null !== Df && void 0 !== Df ? Df : Ef) && void 0 !== ef ? ef : ff.cadenceMs) && void 0 !== If ? If : Lf,
+         uf = void 0 !== (Xf = tf.equipDelay) && null !== Xf && Xf >= 0 ? Xf : void 0;
```

#### 140. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2456` → after: `L2456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2456) · [Before (L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2456)

```diff
-       const Nr = Wr => null !== Er && void 0 !== Er ? Er : Wr || void 0 !== nr ? void 0 : rr.equipDelay;
+       const of = tf => null !== uf && void 0 !== uf ? uf : tf || void 0 !== Df ? void 0 : ff.equipDelay;
```

#### 141. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2461-L2462` → after: `L2461-L2462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2461-L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2461-L2462) · [Before (L2461-L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2461-L2462)

```diff
-         mouseEquipDelay: Nr(void 0 !== Zr),
-         touchEquipDelay: Nr(void 0 !== Zr || void 0 !== gr)
+         mouseEquipDelay: of(void 0 !== nf),
+         touchEquipDelay: of(void 0 !== nf || void 0 !== df)
```

#### 142. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2470-L2471` → after: `L2470-L2471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2470-L2471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2470-L2471) · [Before (L2470-L2471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2470-L2471)

```diff
-       d: () => Rr,
-       e: () => dr,
+       b: () => af,
+       c: () => Ef,
```

#### 143. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2474` → after: `L2475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2475) · [Before (L2474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2474)

```diff
-       n: () => Xr,
+       k: () => Df,
```

#### 144. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2476-L2477` → after: `L2477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2477) · [Before (L2476-L2477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2476-L2477)

```diff
-       p: () => Vr,
-       r: () => xr
+       p: () => ef
```

#### 145. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2479` → after: `L2479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2479) · [Before (L2479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2479)

```diff
-     const Zr = 1e3 / or(860).c.clientTicksPerSecond / 2,
+     const nf = 1e3 / If(876).d.clientTicksPerSecond / 2,
```

#### 146. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2499` → after: `L2499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2499) · [Before (L2499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2499)

```diff
-         const mr = this.restart ? rr : function(rr, Wr, or, mr, xr) {
+         const bf = this.restart ? ff : function(ff, tf, If, bf, ef) {
```

#### 147. `bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2513` → after: `L2513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1cR2513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-579467906a3cd24884502bbb78b0447ec1850334cda5bf1f15cd50030601ed1c) · [After (L2513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2513) · [Before (L2513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2513)

```diff
-         firstShotDue: void 0 === xr ? mr + Vr(rr, Wr) + Zr : or + Math.max(xr, Zr),
+         firstShotDue: void 0 === ef ? bf + Lf(ff, tf) + nf : If + Math.max(ef, nf),
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (u5xdw.1043d2f9 → b4ruis.e87503e6)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L4)

```diff
-   64654: (rr, Wr, or) => {
+   64847: (ff, tf, If) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L8)

```diff
-     var mr = or(37464);
+     var bf = If(37455);
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L12-L14` → after: `L12-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L12-L14) · [Before (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L12-L14)

```diff
-       if ("parenthetical-seconds" === Wr) return ` (${rr}s)`;
-       const mr = `${Math.floor(rr/60)}:${(rr%60).toString().padStart(2,"0")}`;
-       return or ? `${or}${mr}` : mr
+       if ("parenthetical-seconds" === tf) return ` (${ff}s)`;
+       const bf = `${Math.floor(ff/60)}:${(ff%60).toString().padStart(2,"0")}`;
+       return If ? `${If}${bf}` : bf
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L22` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L22) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L22)

```diff
-       dr.content = [...null !== (Zr = xr.baseNametag.content) && void 0 !== Zr ? Zr : [], {
+       Ef.content = [...null !== (nf = ef.baseNametag.content) && void 0 !== nf ? nf : [], {
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L27)

```diff
-         str: `: ${(0,mr.c)(Vr)}`
+         str: `: ${(0,bf.b)(Lf)}`
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L42) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L42)

```diff
-         yn: rr => {
+         tD: ff => {
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L57` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L57) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L57)

```diff
-             if ("content" === xr.location) nr.content = [...null !== (or = xr.baseNametag.content) && void 0 !== or ? or : [], Xr];
+             if ("content" === ef.location) Df.content = [...null !== (If = ef.baseNametag.content) && void 0 !== If ? If : [], sf];
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L108)

```diff
-   37464: (rr, Wr, or) => {
+   37455: (ff, tf, If) => {
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L110) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L110)

```diff
-       c: () => xr,
+       b: () => ef,
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L302)

```diff
-           return or >= 10 ? `${Wr}${or.toFixed(1).replace(/\.0$/,"")}` : `${Wr}${or.toFixed(2).replace(/\.?0+$/,"")}`
+           return If >= 10 ? `${tf}${If.toFixed(1).replace(/\.0$/,"")}` : `${tf}${If.toFixed(2).replace(/\.?0+$/,"")}`
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L306) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L306)

```diff
-       const xr = Wr < 0n ? -Wr : Wr,
+       const ef = tf < 0n ? -tf : tf,
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L309` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L309) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L309)

```diff
-       if (Zr.length <= or) return `${Vr}${Zr}`;
+       if (nf.length <= If) return `${Lf}${nf}`;
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L311` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L311) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L311)

```diff
-       if (dr < 3) return `${Vr}${Zr}`;
+       if (Ef < 3) return `${Lf}${nf}`;
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L315` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L315) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L315)

```diff
-         return `${Vr}${Wr?`${rr}.${Wr}`:rr}e${Zr.length-1}`
+         return `${Lf}${tf?`${ff}.${tf}`:ff}e${nf.length-1}`
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L322` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L322) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L322)

```diff
-       return Er = Sr >= 100 ? Math.floor(Sr).toString() : Sr >= 10 ? Sr.toFixed(1).replace(/\.0$/, "") : Sr.toFixed(2).replace(/\.?0+$/, ""), `${Vr}${Er}${gr}`
+       return uf = zf >= 100 ? Math.floor(zf).toString() : zf >= 10 ? zf.toFixed(1).replace(/\.0$/, "") : zf.toFixed(2).replace(/\.?0+$/, ""), `${Lf}${uf}${df}`
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L350` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L350) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L350)

```diff
-           if (rr >= 1e3) return `${or}${Wr.toExponential(2).replace("e+","e")}`;
+           if (ff >= 1e3) return `${If}${tf.toExponential(2).replace("e+","e")}`;
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L352-L353` → after: `L352-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-416ba20e9cce8ac3c3993d9eb6b578abd515142ad67885709d12d7b5741c53f4) · [After (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L352-L353) · [Before (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L352-L353)

```diff
-           return Vr = rr >= 100 ? Math.floor(rr).toString() : rr >= 10 ? rr.toFixed(1).replace(/\.0$/, "") : rr.toFixed(2).replace(/\.?0+$/, ""), `${or}${Vr}${xr}`
-         } return `${or}${Wr}`
+           return Lf = ff >= 100 ? Math.floor(ff).toString() : ff >= 10 ? ff.toFixed(1).replace(/\.0$/, "") : ff.toFixed(2).replace(/\.?0+$/, ""), `${If}${Lf}${ef}`
+         } return `${If}${tf}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (u5xdw.1043d2f9 → b4ruis.e87503e6)

- **File**: `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (98 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844)

#### 1. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L4)

```diff
-   43270: (rr, Wr, or) => {
+   43275: (ff, tf, If) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L6-L8) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L6-L8)

```diff
-       d: () => nr,
-       g: () => mr,
-       h: () => gr,
+       b: () => Df,
+       e: () => bf,
+       f: () => df,
```

#### 3. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L11-L12` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L11-L12) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L11-L12)

```diff
-       p: () => dr,
-       r: () => Rr
+       q: () => Ef,
+       s: () => af
```

#### 4. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L41)

```diff
-   43450: (rr, Wr, or) => {
+   43475: (ff, tf, If) => {
```

#### 5. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L69)

```diff
-       c: () => xr
+       e: () => ef
```

#### 6. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L72` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L72) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L72)

```diff
-   43442: (rr, Wr, or) => {
+   43472: (ff, tf, If) => {
```

#### 7. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L74-L75` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L74-L75) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L74-L75)

```diff
-       c: () => xr,
-       e: () => mr
+       e: () => ef,
+       h: () => bf
```

#### 8. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L233` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L233) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L233)

```diff
-   42612: (rr, Wr, or) => {
+   42592: (ff, tf, If) => {
```

#### 9. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L235-L236` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L235-L236) · [Before (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L235-L236)

```diff
-       d: () => Rr,
-       g: () => dr
+       e: () => af,
+       f: () => Ef
```

#### 10. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L238` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L238) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L238)

```diff
-     var mr = or(128);
+     var bf = If(125);
```

#### 11. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L246` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L246) · [Before (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L246)

```diff
-       return null !== (Wr = (0, mr.d)(Vr, rr)) && void 0 !== Wr ? Wr : null
+       return null !== (tf = (0, bf.c)(Lf, ff)) && void 0 !== tf ? tf : null
```

#### 12. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L251` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L251) · [Before (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L251)

```diff
-       return null !== (Wr = (0, mr.d)(Zr, rr)) && void 0 !== Wr ? Wr : null
+       return null !== (tf = (0, bf.c)(nf, ff)) && void 0 !== tf ? tf : null
```

#### 13. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L254` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L254) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L254)

```diff
-   43437: (rr, Wr, or) => {
+   43465: (ff, tf, If) => {
```

#### 14. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L257-L259` → after: `L257-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L257-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L257-L259) · [Before (L257-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L257-L259)

```diff
-       h: () => Xr,
-       k: () => gr,
-       l: () => Sr
+       e: () => sf,
+       g: () => df,
+       h: () => zf
```

#### 15. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L261-L263` → after: `L261-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L261-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L261-L263) · [Before (L261-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L261-L263)

```diff
-     var mr = or(128),
-       xr = or(2950),
-       Vr = or(43442);
+     var bf = If(125),
+       ef = If(3019),
+       Lf = If(43472);
```

#### 16. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L399` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L399) · [Before (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L399)

```diff
-         }, this.nU = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
+         }, this.uo = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
```

#### 17. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L409` → after: `L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L409) · [Before (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L409)

```diff
-           nU: dr,
+           uo: Ef,
```

#### 18. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L425-L427` → after: `L425-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L425-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L425-L427) · [Before (L425-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L425-L427)

```diff
-           pos: Nr
-         } = Zr, Ur = Math.hypot(Rr[0] - Nr[0], Rr[1] - Nr[1], Rr[2] - Nr[2]);
-         if (!this.started || Ur > 8 || "perched" === nr && (this.perchLocked || Ur < .05)) this.perchLocked = this.started && "perched" === nr, Nr[0] = Rr[0], Nr[1] = Rr[1], Nr[2] = Rr[2], dr[0] = dr[1] = dr[2] = 0;
+           pos: of
+         } = nf, Cf = Math.hypot(af[0] - of [0], af[1] - of [1], af[2] - of [2]);
+         if (!this.started || Cf > 8 || "perched" === Df && (this.perchLocked || Cf < .05)) this.perchLocked = this.started && "perched" === Df, of [0] = af[0], of [1] = af[1], of [2] = af[2], Ef[0] = Ef[1] = Ef[2] = 0;
```

#### 19. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L430` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L430) · [Before (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L430)

```diff
-           for (let Wr = 0; Wr < 3; Wr++) dr[Wr] += (rr * rr * (Rr[Wr] - Nr[Wr]) - 2 * rr * dr[Wr]) * Vr, Nr[Wr] += dr[Wr] * Vr
+           for (let tf = 0; tf < 3; tf++) Ef[tf] += (ff * ff * (af[tf] - of [tf]) - 2 * ff * Ef[tf]) * Lf, of [tf] += Ef[tf] * Lf
```

#### 20. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L434` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L434) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L434)

```diff
-         return this.started ? Zr.yaw += ((Dr = zr - Zr.yaw) - 2 * Math.PI * Math.round(Dr / (2 * Math.PI))) * Math.min(8 * Vr, 1) : Zr.yaw = zr, this.started = !0, Zr.seated = "perched" === nr && this.perchLocked, Zr.clip = null === (Wr = xr.clips) || void 0 === Wr ? void 0 : Wr[ … [truncated]
+         return this.started ? nf.yaw += ((Uf = wf - nf.yaw) - 2 * Math.PI * Math.round(Uf / (2 * Math.PI))) * Math.min(8 * Lf, 1) : nf.yaw = wf, this.started = !0, nf.seated = "perched" === Df && this.perchLocked, nf.clip = null === (tf = ef.clips) || void 0 === tf ? void 0 : tf[ … [truncated]
```

#### 21. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L467` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L467) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L467)

```diff
-       let or = Vr.e;
+       let If = Lf.h;
```

#### 22. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L471-L472` → after: `L471-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L471-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L471-L472) · [Before (L471-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L471-L472)

```diff
-         const Rr = (0, mr.d)(Zr[Vr], dr);
-         void 0 !== Rr && Rr > or && !nr((0, mr.d)(xr.g[Vr], dr), Wr) && (or = Rr)
+         const af = (0, bf.c)(nf[Lf], Ef);
+         void 0 !== af && af > If && !Df((0, bf.c)(ef.e[Lf], Ef), tf) && (If = af)
```

#### 23. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L474` → after: `L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L474) · [Before (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L474)

```diff
-       return (or - Vr.e) / 64
+       return (If - Lf.h) / 64
```

#### 24. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L479` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L479) · [Before (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L479)

```diff
-       const mr = null !== (or = null === rr || void 0 === rr ? void 0 : rr.attachments) && void 0 !== or ? or : [];
+       const bf = null !== (If = null === ff || void 0 === ff ? void 0 : ff.attachments) && void 0 !== If ? If : [];
```

#### 25. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L491` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L491) · [Before (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L491)

```diff
-   7063: (rr, Wr, or) => {
+   7028: (ff, tf, If) => {
```

#### 26. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L493-L494` → after: `L493-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L493-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L493-L494) · [Before (L493-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L493-L494)

```diff
-       e: () => Xr,
-       h: () => nr
+       b: () => sf,
+       c: () => Df
```

#### 27. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L496-L497` → after: `L496-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L496-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L496-L497) · [Before (L496-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L496-L497)

```diff
-     var mr = or(7071),
-       xr = or(20);
+     var bf = If(7033),
+       ef = If(22);
```

#### 28. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L510-L511` → after: `L510-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L510-L511) · [Before (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L510-L511)

```diff
-       } = or, Er = xr + mr.durationMs / 1e3, Br = gr * 2 ** (mr.semitones / 12), Nr = rr.createOscillator();
-       Nr.type = Rr, Nr.frequency.setValueAtTime(Br, xr), Nr.frequency.exponentialRampToValueAtTime(Br * 2 ** (mr.glideSemitones / 12), Er);
+       } = If, uf = ef + bf.durationMs / 1e3, Xf = df * 2 ** (bf.semitones / 12), of = ff.createOscillator();
+       of.type = af, of.frequency.setValueAtTime(Xf, ef), of.frequency.exponentialRampToValueAtTime(Xf * 2 ** (bf.glideSemitones / 12), uf);
```

#### 29. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L515` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L515) · [Before (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L515)

```diff
-       const Dr = [Nr];
+       const Uf = [of];
```

#### 30. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L522` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L522) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L522)

```diff
-       return Nr.onended = () => {
+       return of.onended = () => {
```

#### 31. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L525` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L525) · [Before (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L525)

```diff
-       }, Nr.start(xr), Nr.stop(Er), Nr
+       }, of.start(ef), of.stop(uf), of
```

#### 32. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L554` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L554) · [Before (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L554)

```diff
-       if (!Vr || !Zr || !xr.d.get("soundOnFromAd")) return () => {};
+       if (!Lf || !nf || !ef.c.get("soundOnFromAd")) return () => {};
```

#### 33. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L556` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L556) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L556)

```diff
-       return null === (or = dr._autoResume) || void 0 === or || or.call(dr), Xr(Vr, Zr, rr, Wr, xr.d.get("soundVolume"), (() => {
+       return null === (If = Ef._autoResume) || void 0 === If || If.call(Ef), sf(Lf, nf, ff, tf, ef.c.get("soundVolume"), (() => {
```

#### 34. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L562` → after: `L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L562) · [Before (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L562)

```diff
-   63878: (rr, Wr, or) => {
+   64086: (ff, tf, If) => {
```

#### 35. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L567` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L567) · [Before (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L567)

```diff
-     var mr = or(423);
+     var bf = If(452);
```

#### 36. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L586` → after: `L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L586) · [Before (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L586)

```diff
-               color: mr.E.redUiText
+               color: bf.z.redUiText
```

#### 37. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L592-L593` → after: `L592-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L592-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L592-L593) · [Before (L592-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L592-L593)

```diff
-     var Vr = or(3673),
-       Zr = or(727);
+     var Lf = If(3658),
+       nf = If(755);
```

#### 38. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L618` → after: `L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L618) · [Before (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L618)

```diff
-         blendMode: Vr.e.Standard
+         blendMode: Lf.f.Standard
```

#### 39. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L644` → after: `L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L644) · [Before (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L644)

```diff
-         blendMode: Vr.e.Standard
+         blendMode: Lf.f.Standard
```

#### 40. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L646` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L646) · [Before (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L646)

```diff
-       Nr = [0, 0, 0],
+       of = [0, 0, 0],
```

#### 41. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L669-L670` → after: `L669-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L669-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L669-L670) · [Before (L669-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L669-L670)

```diff
-           if (null === (Vr = Zr.bubbles) || void 0 === Vr || Vr.setEmitRate(0), !or.readDrawnPosition(rr, Nr)) continue;
-           if (!((Nr[0] - Ur[0]) ** 2 + (Nr[1] - Ur[1]) ** 2 + (Nr[2] - Ur[2]) ** 2 < 900)) continue;
+           if (null === (Lf = nf.bubbles) || void 0 === Lf || Lf.setEmitRate(0), !If.readDrawnPosition(ff, of)) continue;
+           if (!((of [0] - Cf[0]) ** 2 + (of [1] - Cf[1]) ** 2 + (of [2] - Cf[2]) ** 2 < 900)) continue;
```

#### 42. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L678` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L678) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L678)

```diff
-             Lr = Nr[0] + Math.cos(zr) * Dr - Math.sin(zr) * Kr,
+             Tf = of [0] + Math.cos(wf) * Uf - Math.sin(wf) * rf,
```

#### 43. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L680` → after: `L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L680) · [Before (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L680)

```diff
-             Qr = Nr[2] + Math.sin(zr) * Dr + Math.cos(zr) * Kr,
+             kf = of [2] + Math.sin(wf) * Uf + Math.cos(wf) * rf,
```

#### 44. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L705` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L705) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L705)

```diff
-           if (rr !== Zr.t) return;
+           if (ff !== nf.x) return;
```

#### 45. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L727-L728` → after: `L727-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L727-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L727-L728) · [Before (L727-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L727-L728)

```diff
-     var Dr = or(7063),
-       pr = or(7058);
+     var Uf = If(7028),
+       Jf = If(7015);
```

#### 46. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L749-L750` → after: `L749-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L749-L750) · [Before (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L749-L750)

```diff
-           } = (0, pr.d)(Vr);
-           dr && (mr = (0, Dr.h)(dr, Zr.blips))
+           } = (0, Jf.f)(Lf);
+           Ef && (bf = (0, Uf.c)(Ef, nf.blips))
```

#### 47. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L755` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L755) · [Before (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L755)

```diff
-     var Lr = or(63884);
+     var Tf = If(64095);
```

#### 48. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L769` → after: `L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L769) · [Before (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L769)

```diff
-       const dr = ((null !== (mr = rr.getMetaInfo(or).rot) && void 0 !== mr ? mr : 1) - 1) * Math.PI / 2,
+       const Ef = ((null !== (bf = ff.getMetaInfo(If).rot) && void 0 !== bf ? bf : 1) - 1) * Math.PI / 2,
```

#### 49. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L774` → after: `L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L774) · [Before (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L774)

```diff
-       for (const [Br, Nr] of lr) nr.push(Br * gr, Nr, -Br * Xr);
+       for (const [Xf, of] of Of) Df.push(Xf * df, of, -Xf * sf);
```

#### 50. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L809` → after: `L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L809) · [Before (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L809)

```diff
-           blendMode: Vr.e.Standard,
+           blendMode: Lf.f.Standard,
```

#### 51. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L826` → after: `L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L826) · [Before (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L826)

```diff
-           blendMode: Vr.e.Add,
+           blendMode: Lf.f.Add,
```

#### 52. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L839` → after: `L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L839) · [Before (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L839)

```diff
-         let xr = this.smokes.find((rr => rr.pos[0] === Wr[0] && rr.pos[1] === Wr[1] && rr.pos[2] === Wr[2] && rr.bX === or));
+         let ef = this.smokes.find((ff => ff.pos[0] === tf[0] && ff.pos[1] === tf[1] && ff.pos[2] === tf[2] && ff.Rc === If));
```

#### 53. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L842` → after: `L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L842) · [Before (L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L842)

```diff
-             bX: or,
+             Rc: If,
```

#### 54. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L848` → after: `L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L848) · [Before (L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L848)

```diff
-           const Wr = this.smokes.reduce(((rr, Wr) => Wr.endMs < rr.endMs ? Wr : rr));
+           const tf = this.smokes.reduce(((ff, tf) => tf.endMs < ff.endMs ? tf : ff));
```

#### 55. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L860` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L860) · [Before (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L860)

```diff
-           const [mr, xr, Vr] = Wr.pos, Zr = or < Wr.endMs && rr.getBlockId(mr, xr, Vr) === Wr.bX;
+           const [bf, ef, Lf] = tf.pos, nf = If < tf.endMs && ff.getBlockId(bf, ef, Lf) === tf.Rc;
```

#### 56. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L891` → after: `L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L891) · [Before (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L891)

```diff
-         for (const or of null !== (Wr = this.puffers) && void 0 !== Wr ? Wr : []) {
+         for (const If of null !== (tf = this.puffers) && void 0 !== tf ? tf : []) {
```

#### 57. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L904` → after: `L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L904) · [Before (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L904)

```diff
-           return new Lr.f(Wr, Math.ceil(4 * mr), fr)
+           return new Tf.h(tf, Math.ceil(4 * bf), Yf)
```

#### 58. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L921` → after: `L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L921) · [Before (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L921)

```diff
-           or === Zr.v && Wr.start(rr, mr)
+           If === nf.z && tf.start(ff, bf)
```

#### 59. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L931-L934` → after: `L931-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L931-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L931-L934) · [Before (L931-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L931-L934)

```diff
-     var cr = or(860),
-       br = or(42612),
-       Gr = or(43437),
-       tr = or(43450);
+     var Rf = If(876),
+       Pf = If(42592),
+       yf = If(43465),
+       mf = If(43475);
```

#### 60. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L943` → after: `L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L943) · [Before (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L943)

```diff
-         const or = (0, br.g)(this.name);
+         const If = (0, Pf.f)(this.name);
```

#### 61. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L955-L956` → after: `L955-L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L955-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L955-L956) · [Before (L955-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L955-L956)

```diff
-         this.model.setPose(mr.pos, mr.yaw + Math.PI), this.model.setClip(null !== (Wr = mr.clip) && void 0 !== Wr ? Wr : null);
-         const xr = mr.seated ? or : null;
+         this.model.setPose(bf.pos, bf.yaw + Math.PI), this.model.setClip(null !== (tf = bf.clip) && void 0 !== tf ? tf : null);
+         const ef = bf.seated ? If : null;
```

#### 62. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L973` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L973) · [Before (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L973)

```diff
-         return this.trailAllowed && null !== (Wr = rr.trail) && void 0 !== Wr ? Wr : null
+         return this.trailAllowed && null !== (tf = ff.trail) && void 0 !== tf ? tf : null
```

#### 63. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L989` → after: `L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L989) · [Before (L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L989)

```diff
-           WZ: this.wearer,
+           iL: this.wearer,
```

#### 64. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1010` → after: `L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1010) · [Before (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1010)

```diff
-           if ((0, Gr.l)(mr, Wr, rr.offset, Math.sin(or), Math.cos(or)), this.particles) this.particles.moveTo(mr, this.half);
+           if ((0, yf.h)(bf, tf, ff.offset, Math.sin(If), Math.cos(If)), this.particles) this.particles.moveTo(bf, this.half);
```

#### 65. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1012` → after: `L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1012) · [Before (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1012)

```diff
-             const Wr = (0, tr.c)(rr);
+             const tf = (0, mf.e)(ff);
```

#### 66. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1036` → after: `L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1036) · [Before (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1036)

```diff
-         const Wr = (0, br.d)(this.name),
+         const tf = (0, Pf.e)(this.name),
```

#### 67. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1051` → after: `L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1051) · [Before (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1051)

```diff
-       sr = 1 / cr.c.playerEyeToHeightRatio;
+       pf = 1 / Rf.d.playerEyeToHeightRatio;
```

#### 68. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1103-L1104` → after: `L1103-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1103-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1103-L1104) · [Before (L1103-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1103-L1104)

```diff
-               const dr = void 0 !== Vr.pet && (0, br.g)(Vr.pet) ? Vr.pet : null,
-                 Rr = void 0 !== Vr.aura && (0, br.d)(Vr.aura) ? Vr.aura : null;
+               const Ef = void 0 !== Lf.pet && (0, Pf.f)(Lf.pet) ? Lf.pet : null,
+                 af = void 0 !== Lf.aura && (0, Pf.e)(Lf.aura) ? Lf.aura : null;
```

#### 69. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1112-L1114` → after: `L1112-L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1112-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1112-L1114) · [Before (L1112-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1112-L1114)

```diff
-                 rise: null === dr ? 0 : (0, Gr.h)(Vr, (Wr => rr.isArmourPartWorn(Zr, Wr))),
-                 petDist: null === dr ? 1 / 0 : gr - (null !== Xr && void 0 !== Xr && Xr.pet ? qr : 0),
-                 auraDist: null === Rr ? 1 / 0 : gr - (null !== Xr && void 0 !== Xr && Xr.aura ? qr : 0)
+                 rise: null === Ef ? 0 : (0, yf.e)(Lf, (tf => ff.isArmourPartWorn(nf, tf))),
+                 petDist: null === Ef ? 1 / 0 : df - (null !== sf && void 0 !== sf && sf.pet ? xf : 0),
+                 auraDist: null === af ? 1 / 0 : df - (null !== sf && void 0 !== sf && sf.aura ? xf : 0)
```

#### 70. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1122` → after: `L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1122) · [Before (L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1122)

```diff
-                 return null !== rr.pet && Vr.has(rr.id) && void 0 !== (null === (Wr = (0, br.g)(rr.pet)) || void 0 === Wr ? void 0 : Wr.trail)
+                 return null !== ff.pet && Lf.has(ff.id) && void 0 !== (null === (tf = (0, Pf.f)(ff.pet)) || void 0 === tf ? void 0 : tf.trail)
```

#### 71. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1132-L1133` → after: `L1132-L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1132-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1132-L1133) · [Before (L1132-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1132-L1133)

```diff
-               var nr, Sr, Er, Br, Nr;
-               const or = null !== (nr = Wr.get(xr)) && void 0 !== nr ? nr : {
+               var Df, zf, uf, Xf, of;
+               const If = null !== (Df = tf.get(ef)) && void 0 !== Df ? Df : {
```

#### 72. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1138-L1139` → after: `L1138-L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1138-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1138-L1139) · [Before (L1138-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1138-L1139)

```diff
-                 mr = Vr.has(xr) ? Zr : null,
-                 dr = Rr.has(xr) ? pr : null;
+                 bf = Lf.has(ef) ? nf : null,
+                 Ef = af.has(ef) ? Jf : null;
```

#### 73. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1141` → after: `L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1141) · [Before (L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1141)

```diff
-               (null === (Sr = or.pet) || void 0 === Sr ? void 0 : Sr.name) !== mr ? (null === (Ur = or.pet) || void 0 === Ur || Ur.dispose(), or.pet = null === mr ? null : new er(rr, xr, mr)) : null === (zr = or.pet) || void 0 === zr || zr.refreshNametag(), null === (Er = or.pet) … [truncated]
+               (null === (zf = If.pet) || void 0 === zf ? void 0 : zf.name) !== bf ? (null === (Cf = If.pet) || void 0 === Cf || Cf.dispose(), If.pet = null === bf ? null : new hf(ff, ef, bf)) : null === (wf = If.pet) || void 0 === wf || wf.refreshNametag(), null === (uf = If.pet) … [truncated]
```

#### 74. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1153` → after: `L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1153) · [Before (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1153)

```diff
-     var Pr = or(11247);
+     var ft = If(11223);
```

#### 75. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1156` → after: `L1156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1156) · [Before (L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1156)

```diff
-     var WW = or(1992);
+     var bt = If(2040);
```

#### 76. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1182` → after: `L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1182) · [Before (L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1182)

```diff
-         blendMode: Vr.e.OneOne
+         blendMode: Lf.f.OneOne
```

#### 77. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1205` → after: `L1205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1205) · [Before (L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1205)

```diff
-         blendMode: Vr.e.OneOne
+         blendMode: Lf.f.OneOne
```

#### 78. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1247` → after: `L1247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1247) · [Before (L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1247)

```diff
-           Zr.seen = !0, Rr[0] = dr[0], Rr[1] = dr[1], Rr[2] = dr[2], gr && (Zr.lastMovingAt = Wr), null !== Zr.particles && (!Xr || Wr - Zr.lastMovingAt > 500) && (Zr.particles.stop(), Zr.particles = null, mr--), gr && Xr && null === Zr.particles && mr < 32 && (Zr.particles = rr. … [truncated]
+           nf.seen = !0, af[0] = Ef[0], af[1] = Ef[1], af[2] = Ef[2], df && (nf.lastMovingAt = tf), null !== nf.particles && (!sf || tf - nf.lastMovingAt > 500) && (nf.particles.stop(), nf.particles = null, bf--), df && sf && null === nf.particles && bf < 32 && (nf.particles = ff. … [truncated]
```

#### 79. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1270` → after: `L1270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1270) · [Before (L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1270)

```diff
-           if (or === jr) Wr.Tn(rr, mr);
+           if (If === tt) tf.Fs(ff, bf);
```

#### 80. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1273-L1274` → after: `L1273-L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1273-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1273-L1274) · [Before (L1273-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1273-L1274)

```diff
-               Wr = `${rr.id}|${rr.value}`;
-             XW.has(Wr) || (XW.add(Wr), (0, WW.g)({
+               tf = `${ff.id}|${ff.value}`;
+             zt.has(tf) || (zt.add(tf), (0, bt.f)({
```

#### 81. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1280-L1281` → after: `L1280-L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1280-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1280-L1281) · [Before (L1280-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1280-L1281)

```diff
-         yn() {
-           Wr.yn(rr)
+         tD() {
+           tf.tD(ff)
```

#### 82. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1288-L1289` → after: `L1288-L1289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1288-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1288-L1289) · [Before (L1288-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1288-L1289)

```diff
-     var SW = or(63893),
-       EW = or(40727);
+     var Xt = If(64098),
+       ot = If(40730);
```

#### 83. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1291-L1292` → after: `L1291-L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1291-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1291-L1292) · [Before (L1291-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1291-L1292)

```diff
-     var NW = or(43270),
-       UW = or(63902);
+     var wt = If(43275),
+       Ut = If(64107);
```

#### 84. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1305` → after: `L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1305) · [Before (L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1305)

```diff
-       lW = (0, NW.d)().map((rr => {
+       Kt = (0, wt.b)().map((ff => {
```

#### 85. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1328` → after: `L1328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1328) · [Before (L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1328)

```diff
-         }) : mr && (or[Wr] = (0, UW.j)(rr, lW, QW[Wr], mr))
+         }) : bf && (If[tf] = (0, Ut.q)(ff, Kt, lt[tf], bf))
```

#### 86. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1342-L1343` → after: `L1342-L1343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1342-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1342-L1343) · [Before (L1342-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1342-L1343)

```diff
-               } = (0, mr.cc)(Vr, Zr), dr = [xr[0] + 1, xr[1] + 1, xr[2] + 1], Rr = [(or[0] + dr[0]) / 2, (or[1] + dr[1]) / 2, (or[2] + dr[2]) / 2], gr = [dr[0] - or[0] + 2 * DW, dr[1] - or[1] + 2 * DW, dr[2] - or[2] + 2 * DW];
-               Wr = [(0, UW.h)(rr, [
+               } = (0, bf._b)(Lf, nf), Ef = [ef[0] + 1, ef[1] + 1, ef[2] + 1], af = [(If[0] + Ef[0]) / 2, (If[1] + Ef[1]) / 2, (If[2] + Ef[2]) / 2], df = [Ef[0] - If[0] + 2 * rt, Ef[1] - If[1] + 2 * rt, Ef[2] - If[2] + 2 * rt];
+               tf = [(0, Ut.m)(ff, [
```

#### 87. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1345` → after: `L1345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1345) · [Before (L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1345)

```diff
-               ], KW), (0, UW.h)(rr, (0, UW.m)(or, dr, zW), pW)]
+               ], Ot), (0, Ut.m)(ff, (0, Ut.u)(If, Ef, Jt), Tt)]
```

#### 88. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1347` → after: `L1347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1347) · [Before (L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1347)

```diff
-             xr(0, Vr), xr(1, (0, EW.g)(Vr, Zr) ? null : Zr)
+             ef(0, Lf), ef(1, (0, ot.d)(Lf, nf) ? null : nf)
```

#### 89. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1360` → after: `L1360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1360) · [Before (L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1360)

```diff
-         lavaParticles: (0, SW.c)(mr.localPlayerId),
+         lavaParticles: (0, Xt.d)(bf.localPlayerId),
```

#### 90. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1368` → after: `L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1368) · [Before (L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1368)

```diff
-       for (const xr of [rr, ...null !== Wr && void 0 !== Wr ? Wr : []]) try {
+       for (const ef of [ff, ...null !== tf && void 0 !== tf ? tf : []]) try {
```

#### 91. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1376` → after: `L1376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1376) · [Before (L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1376)

```diff
-   63902: (rr, Wr, or) => {
+   64107: (ff, tf, If) => {
```

#### 92. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1382-L1384` → after: `L1380-L1384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1380-L1384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1380-L1384) · [Before (L1382-L1384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1382-L1384)

```diff
-       h: () => nr,
-       j: () => Sr,
-       m: () => Xr
+       i: () => Ef,
+       k: () => df,
+       m: () => Df,
+       q: () => zf,
+       u: () => sf
```

#### 93. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1475` → after: `L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1475) · [Before (L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1475)

```diff
-   11247: (rr, Wr, or) => {
+   11223: (ff, tf, If) => {
```

#### 94. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1480` → after: `L1480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1480) · [Before (L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1480)

```diff
-     var mr = or(25);
+     var bf = If(28);
```

#### 95. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1486` → after: `L1486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1486) · [Before (L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1486)

```diff
-           "Air" === dr && mr.l.Un(xr)
+           "Air" === Ef && bf.f.Os(ef)
```

#### 96. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1491` → after: `L1491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1491) · [Before (L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1491)

```diff
-   40727: (rr, Wr, or) => {
+   40730: (ff, tf, If) => {
```

#### 97. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1493` → after: `L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1493) · [Before (L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1493)

```diff
-       return null === rr || null === Wr ? rr === Wr : rr[0] === Wr[0] && rr[1] === Wr[1] && rr[2] === Wr[2]
+       return null === ff || null === tf ? ff === tf : ff[0] === tf[0] && ff[1] === tf[1] && ff[2] === tf[2]
```

#### 98. `bundles/bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1500-L1501` → after: `L1500-L1501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844R1500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-028a12188e43baefbd7cb1ca83463ba0d309df4e2aca472030bf9e5a2e5ff844) · [After (L1500-L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1500-L1501) · [Before (L1500-L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/clientGamePlugins.js#L1500-L1501)

```diff
-       d: () => xr,
-       g: () => mr
+       c: () => ef,
+       d: () => bf
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/controller.js` (u5xdw.1043d2f9 → b4ruis.e87503e6)

- **File**: `bundles/bloxd.io/chunks/js/controller.js` (838 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2)

#### 1. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4-L100` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L4) · [Before (L4-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L4-L100)

```diff
-   10707: (rr, Wr, or) => {
-     var mr = {
-       "./nintendo/A.svg": 10712,
-       "./nintendo/B.svg": 10717,
-       "./nintendo/Down.svg": 10724,
-       "./nintendo/Home.svg": 10731,
-       "./nintendo/LB.svg": 10734,
-       "./nintendo/LS.svg": 10737,
-       "./nintendo/LT.svg": 10742,
-       "./nintendo/Left.svg": 10748,
-       "./nintendo/LeftStick.svg": 10756,
-       "./nintendo/Menu.svg": 10764,
-       "./nintendo/RB.svg": 10769,
-       "./nintendo/RS.svg": 10774,
-       "./nintendo/RT.svg": 10777,
-       "./nintendo/Right.svg": 10784,
- ... (81 more removed lines; see GitHub link above)
+   11218: (ff, tf, If) => {
```

#### 2. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L105` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L9) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L105)

```diff
-       k: () => Rr
+       l: () => af
```

#### 3. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L107` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L11) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L107)

```diff
-     var mr = or(2347);
+     var bf = If(2439);
```

#### 4. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L111` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L15) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L111)

```diff
-       return null !== (rr = null === (Wr = mr.c.get("_spectatorHud")) || void 0 === Wr ? void 0 : Wr.watchingId) && void 0 !== rr ? rr : null
+       return null !== (ff = null === (tf = bf.d.get("_spectatorHud")) || void 0 === tf ? void 0 : tf.watchingId) && void 0 !== ff ? ff : null
```

#### 5. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L127` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L31) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L127)

```diff
-       return null === or ? Wr(rr) : `${rr}` === `${or}`
+       return null === If ? tf(ff) : `${ff}` === `${If}`
```

#### 6. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L132` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L36) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L132)

```diff
-       return mr.c.subscribe("_spectatorHud", (() => {
+       return bf.d.subscribe("_spectatorHud", (() => {
```

#### 7. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L138` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L42) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L138)

```diff
-   10662: (rr, Wr, or) => {
+   10676: (ff, tf, If) => {
```

#### 8. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L140-L144` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L44-L46) · [Before (L140-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L140-L144)

```diff
-       b: () => Zr,
-       c: () => xr,
-       g: () => Vr,
-       k: () => Sr,
-       l: () => nr,
+       d: () => nf,
+       h: () => ef,
+       i: () => Lf,
```

#### 9. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L149` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L52-L53) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L149)

```diff
-       w: () => Br
+       x: () => uf,
+       z: () => Xf
```

#### 10. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L217` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L121) · [Before (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L217)

```diff
-         return null !== (Wr = Zr.find((Wr => Wr.includes(rr)))) && void 0 !== Wr ? Wr : [rr]
+         return null !== (tf = nf.find((tf => tf.includes(ff)))) && void 0 !== tf ? tf : [ff]
```

#### 11. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L236` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L140) · [Before (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L236)

```diff
-         return [gr(rr), ...null !== (Wr = Xr[rr]) && void 0 !== Wr ? Wr : []]
+         return [df(ff), ...null !== (tf = sf[ff]) && void 0 !== tf ? tf : []]
```

#### 12. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L260` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L164) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L260)

```diff
-   10658: (rr, Wr, or) => {
+   10670: (ff, tf, If) => {
```

#### 13. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L263-L264` → after: `L167-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L167-L168) · [Before (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L263-L264)

```diff
-       C: () => pr,
-       G: () => Cr,
+       E: () => sf,
+       H: () => lf,
```

#### 14. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L269` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L171) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L269)

```diff
-       e: () => Lr,
+       g: () => Tf,
```

#### 15. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L271` → after: `L173-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L173-L174) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L271)

```diff
-       k: () => Er,
+       j: () => uf,
+       l: () => Vf,
```

#### 16. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L273` → after: `L176-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L176-L177) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L273)

```diff
-       o: () => fr,
+       n: () => Qf,
+       r: () => rf,
```

#### 17. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L275-L276` → after: `L179-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L179-L180) · [Before (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L275-L276)

```diff
-       v: () => Kr,
-       w: () => Or
+       t: () => Kf,
+       x: () => Jf
```

#### 18. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L278-L281` → after: `L182-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L182-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L182-L185) · [Before (L278-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L278-L281)

```diff
-     var mr = or(10662),
-       xr = or(10671),
-       Vr = or(10631),
-       Zr = or(10684);
+     var bf = If(10676),
+       ef = If(10678),
+       Lf = If(10652),
+       nf = If(10697);
```

#### 19. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L284` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L188) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L284)

```diff
-         return null !== (Wr = null === (or = mr.b.find((Wr => {
+         return null !== (tf = null === (If = bf.d.find((tf => {
```

#### 20. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L287` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L191) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L287)

```diff
-         }))) || void 0 === or ? void 0 : or[1]) && void 0 !== Wr ? Wr : rr
+         }))) || void 0 === If ? void 0 : If[1]) && void 0 !== tf ? tf : ff
```

#### 21. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L292` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L196) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L292)

```diff
-         return null !== (or = rr[xr]) && void 0 !== or ? or : mr.g[xr]
+         return null !== (If = ff[ef]) && void 0 !== If ? If : bf.i[ef]
```

#### 22. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L305-L310` → after: `L209-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L209-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L209-L214) · [Before (L305-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L305-L310)

```diff
-       Xr = (rr, Wr) => null !== rr && void 0 !== rr ? rr : "nintendo" === Wr,
-       nr = rr => Xr((0, xr.h)().swapConfirmBack, (0, xr.l)()) && gr.get(rr) || rr,
-       Sr = rr => Rr((0, xr.h)().bindings, nr(rr)),
-       Er = rr => mr.g[dr(nr(rr))],
-       Br = Object.keys(mr.g),
-       Nr = rr => "gameplay" === (0, mr.m)(rr) ? ["gameplay"] : (0, mr.l)(rr),
+       sf = (ff, tf) => null !== ff && void 0 !== ff ? ff : "nintendo" === tf,
+       Df = ff => sf((0, ef.g)().swapConfirmBack, (0, ef.k)()) && df.get(ff) || ff,
+       zf = ff => af((0, ef.g)().bindings, Df(ff)),
+       uf = ff => bf.i[Ef(Df(ff))],
+       Xf = Object.keys(bf.i),
+       of = ff => "gameplay" === (0, bf.p)(ff) ? ["gameplay"] : (0, bf.o)(ff),
```

#### 23. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L312-L313` → after: `L216-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L216-L217) · [Before (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L312-L313)

```diff
-         const or = Nr(Wr);
-         return Nr(rr).some((rr => or.includes(rr)))
+         const If = of(tf);
+         return of(ff).some((ff => If.includes(ff)))
```

#### 24. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L317` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L221) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L317)

```diff
-           Zr = new Set((0, mr.o)(Wr)),
+           nf = new Set((0, bf.s)(tf)),
```

#### 25. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L328-L330` → after: `L232-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L232-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L232-L234) · [Before (L328-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L328-L330)

```diff
-           const Wr = Rr(rr, nr) === xr ? or : xr,
-             Zr = (0, mr.l)(nr).some((rr => mr.k.has(rr)));
-           if ((0, Vr.F)(Wr) && Zr) return null;
+           const tf = af(ff, Df) === ef ? If : ef,
+             nf = (0, bf.o)(Df).some((ff => bf.m.has(ff)));
+           if ((0, Lf.L)(tf) && nf) return null;
```

#### 26. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L333` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L237) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L333)

```diff
-         for (const Vr of Object.keys(Xr)) Xr[Vr] === mr.g[Vr] && delete Xr[Vr];
+         for (const Lf of Object.keys(sf)) sf[Lf] === bf.i[Lf] && delete sf[Lf];
```

#### 27. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L336` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L240) · [Before (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L336)

```diff
-       Dr = (rr, Wr) => null !== zr((0, xr.h)().bindings, nr(rr), Wr),
+       Uf = (ff, tf) => null !== wf((0, ef.g)().bindings, Df(ff), tf),
```

#### 28. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L339` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L243) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L339)

```diff
-         const or = zr((0, xr.h)().bindings, nr(rr), Wr);
+         const If = wf((0, ef.g)().bindings, Df(ff), tf);
```

#### 29. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L345` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L249) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L345)

```diff
-         const or = (0, mr.o)(Wr);
+         const If = (0, bf.s)(tf);
```

#### 30. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L362` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L266) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L362)

```diff
-         const or = (0, xr.h)();
+         const If = (0, ef.g)();
```

#### 31. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L365` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L269) · [Before (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L365)

```diff
-           const or = Wr ? lr[rr][xr] : mr.g[xr];
+           const If = tf ? Of[ff][ef] : bf.i[ef];
```

#### 32. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L369` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L273) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L369)

```diff
-           swapSticks: "southpaw" === rr ? Wr : or.swapSticks,
+           swapSticks: "southpaw" === ff ? tf : If.swapSticks,
```

#### 33. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L379-L381` → after: `L283-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L283-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L283-L285) · [Before (L379-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L379-L381)

```diff
-       Ar = () => (0, xr.h)().swapSticks ? "RightStick" : "LeftStick",
-       fr = () => (0, xr.h)().swapSticks ? "LeftStick" : "RightStick",
-       wr = rr => (0, xr.h)().swapSticks && (0, Vr.F)(rr),
+       Qf = () => (0, ef.g)().swapSticks ? "RightStick" : "LeftStick",
+       Yf = () => (0, ef.g)().swapSticks ? "LeftStick" : "RightStick",
+       Af = ff => (0, ef.g)().swapSticks && (0, Lf.L)(ff),
```

#### 34. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L384-L386` → after: `L288-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L288-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L288-L290) · [Before (L384-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L384-L386)

```diff
-         if (mr.w.has(rr)) return Ar();
-         const Wr = mr.u[rr];
-         return Wr && ("leaderboard" !== Wr || (0, Zr.f)(rr, (0, Zr.d)())) ? Sr(Wr) : null
+         if (bf.z.has(ff)) return Qf();
+         const tf = bf.x[ff];
+         return tf && ("leaderboard" !== tf || (0, nf.e)(ff, (0, nf.b)())) ? zf(tf) : null
```

#### 35. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L389` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L293) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L389)

```diff
-   10623: (rr, Wr, or) => {
+   10638: (ff, tf, If) => {
```

#### 36. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L399-L400` → after: `L303-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L303-L304) · [Before (L399-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L399-L400)

```diff
-       getControllerSettings: () => Sr.h,
-       getGlyphForNoaAction: () => Xr.m,
+       getControllerSettings: () => zf.g,
+       getGlyphForNoaAction: () => sf.l,
```

#### 37. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L405` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L309) · [Before (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L405)

```diff
-       getPadRepeatTiming: () => Nr.g,
+       getPadRepeatTiming: () => of.d,
```

#### 38. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L411-L424` → after: `L315-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L315-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L315-L328) · [Before (L411-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L411-L424)

```diff
-     var xr = or(1329),
-       Vr = or(1686),
-       Zr = or(10627),
-       dr = or(79),
-       Rr = or(20),
-       gr = or(25),
-       Xr = or(10658),
-       nr = or(10688),
-       Sr = or(10671),
-       Er = or(10695),
-       Br = or(10631),
-       Nr = or(11173),
-       Ur = or(11178),
-       zr = or(2e3);
+     var ef = If(1379),
+       Lf = If(1720),
+       nf = If(10646),
+       Ef = If(88),
+       af = If(22),
+       df = If(28),
+       sf = If(10670),
+       Df = If(10702),
+       zf = If(10678),
+       uf = If(10709),
+       Xf = If(10652),
+       of = If(11154),
+       Cf = If(11158),
+       wf = If(2047);
```

#### 39. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L444` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L348) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L444)

```diff
-           Vr = (0, Br.l)(Wr.stick, Kr(Wr.moveDeadzone)),
+           Lf = (0, Xf.j)(tf.stick, rf(tf.moveDeadzone)),
```

#### 40. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L503` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L407) · [Before (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L503)

```diff
-         const Wr = (0, Br.l)(rr, .2);
+         const tf = (0, Xf.j)(ff, .2);
```

#### 41. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L507` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L411) · [Before (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L507)

```diff
-         const or = (0, Br.l)(rr, .2),
+         const If = (0, Xf.j)(ff, .2),
```

#### 42. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L528` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L432) · [Before (L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L528)

```diff
-         for (let Vr = rr instanceof HTMLElement ? rr : null !== (mr = null === rr || void 0 === rr ? void 0 : rr.parentElement) && void 0 !== mr ? mr : null; Vr; Vr = Vr.parentElement) {
+         for (let Lf = ff instanceof HTMLElement ? ff : null !== (bf = null === ff || void 0 === ff ? void 0 : ff.parentElement) && void 0 !== bf ? bf : null; Lf; Lf = Lf.parentElement) {
```

#### 43. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L535` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L439) · [Before (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L535)

```diff
-         return xr instanceof HTMLElement && ar(xr, Wr) ? xr : null
+         return ef instanceof HTMLElement && lf(ef, tf) ? ef : null
```

#### 44. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L550` → after: `L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L454) · [Before (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L550)

```diff
-         let or = Cr(rr, Wr) ? rr : null,
+         let If = Bf(ff, tf) ? ff : null,
```

#### 45. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L576-L577` → after: `L480-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L480-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L480-L481) · [Before (L576-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L576-L577)

```diff
-     var Gr = or(68),
-       tr = or(1247),
+     var yf = If(77),
+       mf = If(1293),
```

#### 46. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L579` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L483) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L579)

```diff
-       Ir = or(1425);
+       vf = If(1474);
```

#### 47. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L593` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L497) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L593)

```diff
-           mr = or ? `${or.left},${or.top},${or.width},${or.height}` : "";
+           bf = If ? `${If.left},${If.top},${If.width},${If.height}` : "";
```

#### 48. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L596` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L500) · [Before (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L596)

```diff
-         this.shownKey = mr, Wr.classList.toggle("Visible", null !== or), or && (Wr.classList.toggle("Snap", xr), Wr.style.width = `${or.width}px`, Wr.style.height = `${or.height}px`, Wr.style.transform = `translate(${or.left}px, ${or.top}px)`, xr && (Wr.offsetWidth, Wr.classList. … [truncated]
+         this.shownKey = bf, tf.classList.toggle("Visible", null !== If), If && (tf.classList.toggle("Snap", ef), tf.style.width = `${If.width}px`, tf.style.height = `${If.height}px`, tf.style.transform = `translate(${If.left}px, ${If.top}px)`, ef && (tf.offsetWidth, tf.classList. … [truncated]
```

#### 49. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L603` → after: `L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L507) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L603)

```diff
-         const mr = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!Mr){Mr=!0;const rr=document.createElement("div");rr.setAttribute("aria-hidden","true"),rr.style.cssText="po … [truncated]
+         const bf = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!Gf){Gf=!0;const ff=document.createElement("div");ff.setAttribute("aria-hidden","true"),ff.style.cssText="po … [truncated]
```

#### 50. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L613` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L517) · [Before (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L613)

```diff
-         return dr <= Vr || Rr <= Zr ? Wr : {
+         return Ef <= Lf || af <= nf ? tf : {
```

#### 51. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L635` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L539) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L635)

```diff
-     var Hr = or(11186);
+     var Mf = If(11161);
```

#### 52. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L665` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L569) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L665)

```diff
-     var Yr = or(11191);
+     var gf = If(11174);
```

#### 53. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L769-L770` → after: `L673-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L673-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L673-L674) · [Before (L769-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L769-L770)

```diff
-     var ir = or(11200),
-       Pr = or(2798);
+     var Hf = If(11176),
+       ft = If(2884);
```

#### 54. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L867` → after: `L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L771) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L867)

```diff
-         return null !== xr && void 0 !== xr ? xr : mr
+         return null !== ef && void 0 !== ef ? ef : bf
```

#### 55. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L942` → after: `L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L846) · [Before (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L942)

```diff
-       CW = rr => rr.hasAttribute("data-inven-idx") ? "slot" : rr.hasAttribute("data-recipe-key") ? "recipe" : rr.hasAttribute("data-craft-ingredient") || (0, Pr.x)(rr) ? "info" : (0, Hr.K)(rr) ? "textField" : "button",
+       Yt = ff => ff.hasAttribute("data-inven-idx") ? "slot" : ff.hasAttribute("data-recipe-key") ? "recipe" : ff.hasAttribute("data-craft-ingredient") || (0, ft.u)(ff) ? "info" : (0, Mf.O)(ff) ? "textField" : "button",
```

#### 56. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L949` → after: `L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L853) · [Before (L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L949)

```diff
-           recipe: null !== (Wr = rr && (null === (or = fW(rr)) || void 0 === or ? void 0 : or.getAttribute("data-recipe-key"))) && void 0 !== Wr ? Wr : null
+           recipe: null !== (tf = ff && (null === (If = St(ff)) || void 0 === If ? void 0 : If.getAttribute("data-recipe-key"))) && void 0 !== tf ? tf : null
```

#### 57. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L996` → after: `L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L900) · [Before (L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L996)

```diff
-           Nr = gr.length > Sr ? Er(Sr).top - Xr.top : Xr.height,
+           of = df.length > zf ? uf(zf).top - sf.top : sf.height,
```

#### 58. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1005` → after: `L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L909) · [Before (L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1005)

```diff
-           zr = null !== (Dr = dr.get(rr)) && void 0 !== Dr ? Dr : null, zr || (zr = {
+           wf = null !== (Uf = Ef.get(ff)) && void 0 !== Uf ? Uf : null, wf || (wf = {
```

#### 59. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1019` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L923) · [Before (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1019)

```diff
-             Wr = KW(Xr, Sr, Br, Nr, Qr),
+             tf = Ot(sf, zf, Xf, of, kf),
```

#### 60. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1026` → after: `L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L930) · [Before (L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1026)

```diff
-             scrollGroup: null !== (Kr = null === Ur || void 0 === Ur ? void 0 : Ur.group) && void 0 !== Kr ? Kr : null,
+             scrollGroup: null !== (rf = null === Cf || void 0 === Cf ? void 0 : Cf.group) && void 0 !== rf ? rf : null,
```

#### 61. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1028` → after: `L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L932) · [Before (L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1028)

```diff
-             clip: null !== (Lr = null === Ur || void 0 === Ur ? void 0 : Ur.box) && void 0 !== Lr ? Lr : null,
+             clip: null !== (Tf = null === Cf || void 0 === Cf ? void 0 : Cf.box) && void 0 !== Tf ? Tf : null,
```

#### 62. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1032` → after: `L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L936) · [Before (L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1032)

```diff
-             scrollContainer: null !== (lr = null === Ur || void 0 === Ur ? void 0 : Ur.container) && void 0 !== lr ? lr : null
+             scrollContainer: null !== (Of = null === Cf || void 0 === Cf ? void 0 : Cf.container) && void 0 !== Of ? Of : null
```

#### 63. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1060` → after: `L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L964) · [Before (L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1060)

```diff
-         return null !== (rr = null === (Wr = this.latched) || void 0 === Wr ? void 0 : Wr.hold) && void 0 !== rr ? rr : null
+         return null !== (ff = null === (tf = this.latched) || void 0 === tf ? void 0 : tf.hold) && void 0 !== ff ? ff : null
```

#### 64. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1066` → after: `L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L970) · [Before (L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1066)

```diff
-     var eW = or(11206);
+     var Nt = If(11178);
```

#### 65. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1090` → after: `L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L994) · [Before (L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1090)

```diff
-           Zr = `${xr}|${Math.round(mr.clientX)},${Math.round(mr.clientY)}`,
+           nf = `${ef}|${Math.round(bf.clientX)},${Math.round(bf.clientY)}`,
```

#### 66. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1098` → after: `L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1002) · [Before (L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1098)

```diff
-         if (dr) return void("element" === Vr.kind ? (0, Hr.n)(Vr.element, Vr.element, vW(mr)) : rr.hover(null, mr));
+         if (Ef) return void("element" === Lf.kind ? (0, Mf.s)(Lf.element, Lf.element, Zt(bf)) : ff.hover(null, bf));
```

#### 67. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1101` → after: `L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1005) · [Before (L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1101)

```diff
-         "element" === nr.kind ? (0, Hr.n)(nr.element, Sr, vW(mr)) : Sr && (0, Hr.n)(null, Sr, vW(mr))
+         "element" === Df.kind ? (0, Mf.s)(Df.element, zf, Zt(bf)) : zf && (0, Mf.s)(null, zf, Zt(bf))
```

#### 68. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1111` → after: `L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1015) · [Before (L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1111)

```diff
-         "element" === rr.kind && (0, Hr.n)(rr.element, Wr, vW(or))
+         "element" === ff.kind && (0, Mf.s)(ff.element, tf, Zt(If))
```

#### 69. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1130` → after: `L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1034) · [Before (L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1130)

```diff
-         return 0 !== (0, Br.l)(rr, .2).y
+         return 0 !== (0, Xf.j)(ff, .2).y
```

#### 70. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1150` → after: `L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1054) · [Before (L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1150)

```diff
-     var uW = or(11212);
+     var qt = If(11183);
```

#### 71. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1183` → after: `L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1087) · [Before (L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1183)

```diff
-         return rr = (0, Xr.h)("inventory"), !jW.map(Xr.h).includes(rr) && !(0, Br.F)(rr);
+         return ff = (0, sf.h)("inventory"), !II.map(sf.h).includes(ff) && !(0, Xf.L)(ff);
```

#### 72. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1230` → after: `L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1134) · [Before (L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1230)

```diff
-               for (const or of nr.querySelectorAll(`${lW}:first-child`)) {
+               for (const If of Df.querySelectorAll(`${Kt}:first-child`)) {
```

#### 73. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1242` → after: `L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1146) · [Before (L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1242)

```diff
-                 const Nr = mW(or.getBoundingClientRect());
+                 const of = Lt(If.getBoundingClientRect());
```

#### 74. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1245` → after: `L1149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1149) · [Before (L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1245)

```diff
-                   rect: Nr
+                   rect: of
```

#### 75. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1248-L1249` → after: `L1152-L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1152-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1152-L1153) · [Before (L1248-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1248-L1249)

```diff
-                   zr = Ur && !xr.has(Ur.container) ? Ur : null;
-                 (zr ? xW(Nr) : VW(Nr, mr)) && rr.push({
+                   wf = Cf && !ef.has(Cf.container) ? Cf : null;
+                 (wf ? nt(of) : Et(of, bf)) && ff.push({
```

#### 76. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1251` → after: `L1155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1155) · [Before (L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1251)

```diff
-                   rect: Nr,
+                   rect: of,
```

#### 77. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1253-L1255` → after: `L1157-L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1157-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1157-L1159) · [Before (L1253-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1253-L1255)

```diff
-                   scrollGroup: null !== (dr = null === zr || void 0 === zr ? void 0 : zr.group) && void 0 !== dr ? dr : null,
-                   visible: ZW(Nr, mr, null === zr || void 0 === zr ? void 0 : zr.box),
-                   clip: null !== (Rr = null === zr || void 0 === zr ? void 0 : zr.box) && void 0 !== Rr ? Rr : null,
+                   scrollGroup: null !== (Ef = null === wf || void 0 === wf ? void 0 : wf.group) && void 0 !== Ef ? Ef : null,
+                   visible: dt(of, bf, null === wf || void 0 === wf ? void 0 : wf.box),
+                   clip: null !== (af = null === wf || void 0 === wf ? void 0 : wf.box) && void 0 !== af ? af : null,
```

#### 78. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1259` → after: `L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1163) · [Before (L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1259)

```diff
-                   scrollContainer: null !== (gr = null === zr || void 0 === zr ? void 0 : zr.container) && void 0 !== gr ? gr : null
+                   scrollContainer: null !== (df = null === wf || void 0 === wf ? void 0 : wf.container) && void 0 !== df ? df : null
```

#### 79. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1307-L1308` → after: `L1211-L1212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1211-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1211-L1212) · [Before (L1307-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1307-L1308)

```diff
-           this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(Br.C.map((rr => [rr, (0, Nr.c)(Br.D)]))), this.stickRepeat = new Br.c((0, Nr.c)(Br.eb)), this.pageUpTimer = (0, Nr.c)(Br. … [truncated]
-             this.endInteraction((0, ir.g)()), (0, ir.i)() || this.forgetSurface()
+           this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(Xf.F.map((ff => [ff, (0, of.c)(Xf.H)]))), this.stickRepeat = new Xf.b((0, of.c)(Xf.kb)), this.pageUpTimer = (0, of.c)(Xf. … [truncated]
+             this.endInteraction((0, Hf.g)()), (0, Hf.j)() || this.forgetSurface()
```

#### 80. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1311` → after: `L1215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1215) · [Before (L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1311)

```diff
-             this.reopenSlotIdx = null !== (rr = this.focused ? OW(this.focused).idx : null) && void 0 !== rr ? rr : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, ir.s)(), this.panelMemory.clear(), this. … [truncated]
+             this.reopenSlotIdx = null !== (ff = this.focused ? jt(this.focused).idx : null) && void 0 !== ff ? ff : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, Hf.t)(), this.panelMemory.clear(), this. … [truncated]
```

#### 81. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1316-L1317` → after: `L1220-L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1220-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1220-L1221) · [Before (L1316-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1316-L1317)

```diff
-           }, this.shouldBlockRealPointer = rr => rr.isTrusted && !(0, zr.q)(rr) && this.isShowing(), this.noteRealPointer = rr => {
-             rr instanceof MouseEvent && rr.isTrusted && !(0, zr.q)(rr) && (this.lastRealPointer ??= {
+           }, this.shouldBlockRealPointer = ff => ff.isTrusted && !(0, wf.p)(ff) && this.isShowing(), this.noteRealPointer = ff => {
+             ff instanceof MouseEvent && ff.isTrusted && !(0, wf.p)(ff) && (this.lastRealPointer ??= {
```

#### 82. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1323` → after: `L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1227) · [Before (L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1323)

```diff
-             return rr === (0, Xr.h)("inventoryClose") ? !(null !== (Wr = (0, ir.g)()) && void 0 !== Wr && Wr.isHolding()) : !(rr !== (0, Xr.h)("inventory") || !ro()) || ((0, Br.F)(rr) ? this.isNavButton(rr) : PW.some((Wr => (0, Xr.h)(Wr) === rr)))
+             return ff === (0, sf.h)("inventoryClose") ? !(null !== (tf = (0, Hf.g)()) && void 0 !== tf && tf.isHolding()) : !(ff !== (0, sf.h)("inventory") || !bI()) || ((0, Xf.L)(ff) ? this.isNavButton(ff) : tI.some((tf => (0, sf.h)(tf) === ff)))
```

#### 83. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1329-L1330` → after: `L1233-L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1233-L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1233-L1234) · [Before (L1329-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1329-L1330)

```diff
-           if (!(0, Er.k)()) return void(this.wasShowing && (this.endInteraction(Zr), this.rehoverRealPointer()));
-           this.wasShowing = !0, this.applyFocusRequest(), rr.wokeDevice && this.focusWakePointer(!(null === Zr || void 0 === Zr || !Zr.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, Sr.h)().inventoryNavigation || this.pointer || this.engagePointer( … [truncated]
+           if (!(0, uf.j)()) return void(this.wasShowing && (this.endInteraction(nf), this.rehoverRealPointer()));
+           this.wasShowing = !0, this.applyFocusRequest(), ff.wokeDevice && this.focusWakePointer(!(null === nf || void 0 === nf || !nf.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, zf.g)().inventoryNavigation || this.pointer || this.engagePointer( … [truncated]
```

#### 84. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1337` → after: `L1241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1241) · [Before (L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1337)

```diff
-             Br = null !== (Wr = null === (or = gr.actionElement) || void 0 === or ? void 0 : or.querySelector(".DoCraftItem")) && void 0 !== Wr ? Wr : gr.actionElement;
+             Xf = null !== (tf = null === (If = df.actionElement) || void 0 === If ? void 0 : If.querySelector(".DoCraftItem")) && void 0 !== tf ? tf : df.actionElement;
```

#### 85. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1364` → after: `L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1268) · [Before (L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1364)

```diff
-             pressHints: null !== (mr = null === (xr = gr.press) || void 0 === xr ? void 0 : xr.hints) && void 0 !== mr ? mr : null,
+             pressHints: null !== (bf = null === (ef = df.press) || void 0 === ef ? void 0 : ef.hints) && void 0 !== bf ? bf : null,
```

#### 86. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1376` → after: `L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1280) · [Before (L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1376)

```diff
-           const or = (0, Er.b)();
+           const If = (0, uf.e)();
```

#### 87. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1380` → after: `L1284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1284) · [Before (L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1380)

```diff
-           this.setFocus(null !== (Wr = DW(or, mr)) && void 0 !== Wr ? Wr : rr ? NW(or, mr, (rr => {
+           this.setFocus(null !== (tf = rt(If, bf)) && void 0 !== tf ? tf : ff ? wt(If, bf, (ff => {
```

#### 88. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1387` → after: `L1291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1291) · [Before (L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1387)

```diff
-           })) : null, !1), "cursor" === (0, Sr.h)().inventoryNavigation && (this.pointer = {
+           })) : null, !1), "cursor" === (0, zf.g)().inventoryNavigation && (this.pointer = {
```

#### 89. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1395` → after: `L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1299) · [Before (L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1395)

```diff
-           if (!rr || "keyboardMouse" !== Rr.d.get("activeInputDevice")) return;
+           if (!ff || "keyboardMouse" !== af.c.get("activeInputDevice")) return;
```

#### 90. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1397` → after: `L1301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1301) · [Before (L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1397)

```diff
-           Wr && (0, Hr.n)(null, Wr, rr)
+           tf && (0, Mf.s)(null, tf, ff)
```

#### 91. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1402` → after: `L1306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1306) · [Before (L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1402)

```diff
-           this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(rr), this.ring.hide(), this.releasePointer(), this.publishState(eW.c)
+           this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(ff), this.ring.hide(), this.releasePointer(), this.publishState(Nt.e)
```

#### 92. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1410` → after: `L1314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1314) · [Before (L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1410)

```diff
-           return this.focused && null !== (rr = this.getTargets().byElement.get(this.focused)) && void 0 !== rr ? rr : null
+           return this.focused && null !== (ff = this.getTargets().byElement.get(this.focused)) && void 0 !== ff ? ff : null
```

#### 93. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1441` → after: `L1345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1345) · [Before (L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1441)

```diff
-             xr = null !== rr || void 0 !== dr, mr = null !== (Vr = null !== (Zr = null !== rr && void 0 !== rr ? rr : dr) && void 0 !== Zr ? Zr : Rr && or.get(Rr)) && void 0 !== Vr ? Vr : pW(Wr)
+             ef = null !== ff || void 0 !== Ef, bf = null !== (Lf = null !== (nf = null !== ff && void 0 !== ff ? ff : Ef) && void 0 !== nf ? nf : af && If.get(af)) && void 0 !== Lf ? Lf : Tt(tf)
```

#### 94. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1456` → after: `L1360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1360) · [Before (L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1456)

```diff
-             if ("cursor" === (0, Sr.h)().inventoryNavigation) {
+             if ("cursor" === (0, zf.g)().inventoryNavigation) {
```

#### 95. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1484` → after: `L1388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1388) · [Before (L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1484)

```diff
-           this.focusTarget = Wr, (null === Wr || void 0 === Wr ? void 0 : Wr.element) !== this.focused && (this.focused = null !== (rr = null === Wr || void 0 === Wr ? void 0 : Wr.element) && void 0 !== rr ? rr : null, Wr && (this.panelMemory.set(Wr.panel, Wr.element), this.lastR … [truncated]
+           this.focusTarget = tf, (null === tf || void 0 === tf ? void 0 : tf.element) !== this.focused && (this.focused = null !== (ff = null === tf || void 0 === tf ? void 0 : tf.element) && void 0 !== ff ? ff : null, tf && (this.panelMemory.set(tf.panel, tf.element), this.lastR … [truncated]
```

#### 96. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1488` → after: `L1392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1392) · [Before (L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1488)

```diff
-             mr = or && (0, Sr.h)().cursorMagnetism ? dW(UW(or)) : null;
+             bf = If && (0, zf.g)().cursorMagnetism ? ct(Ut(If)) : null;
```

#### 97. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1491` → after: `L1395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1395) · [Before (L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1491)

```diff
-             moveDeadzone: (0, Sr.h)().moveDeadzone,
+             moveDeadzone: (0, zf.g)().moveDeadzone,
```

#### 98. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1494` → after: `L1398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1398) · [Before (L1494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1494)

```diff
-             cursorSpeedPercent: (0, Sr.h)().cursorSpeed,
+             cursorSpeedPercent: (0, zf.g)().cursorSpeed,
```

#### 99. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1527` → after: `L1431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1431) · [Before (L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1527)

```diff
-             return null !== (mr = BW(xr, Wr, or)) && void 0 !== mr ? mr : NW(rr, Wr)
+             return null !== (bf = Ct(ef, tf, If)) && void 0 !== bf ? bf : wt(ff, tf)
```

#### 100. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1535` → after: `L1439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1439) · [Before (L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1535)

```diff
-           const or = (0, Sr.h)().inventoryNavigation,
+           const If = (0, zf.g)().inventoryNavigation,
```

#### 101. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1541` → after: `L1445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1445) · [Before (L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1541)

```diff
-           for (const Rr of Br.C) {
+           for (const af of Xf.F) {
```

#### 102. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1545` → after: `L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1449) · [Before (L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1545)

```diff
-           const Vr = this.stickGate.update(rr.leftStick, (0, Sr.h)().moveDeadzone);
+           const Lf = this.stickGate.update(ff.leftStick, (0, zf.g)().moveDeadzone);
```

#### 103. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1547-L1548` → after: `L1451-L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1451-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1451-L1452) · [Before (L1547-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1547-L1548)

```diff
-             const Wr = ((rr, Wr, or, mr) => "hybrid" !== rr ? "cursor" === rr : !mr && (Wr || or))(or, null !== this.pointer, Vr, null !== xr);
-             return Wr && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(rr, "cursor" === or ? mr : {
+             const tf = ((ff, tf, If, bf) => "hybrid" !== ff ? "cursor" === ff : !bf && (tf || If))(If, null !== this.pointer, Lf, null !== ef);
+             return tf && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(ff, "cursor" === If ? bf : {
```

#### 104. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1553-L1554` → after: `L1457-L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1457-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1457-L1458) · [Before (L1553-L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1553-L1554)

```diff
-           const Zr = (0, Br.l)(rr.leftStick, (0, Sr.h)().moveDeadzone),
-             dr = this.stickRepeat.update(Vr ? (0, Br.fb)(Zr) : null, Wr);
+           const nf = (0, Xf.j)(ff.leftStick, (0, zf.g)().moveDeadzone),
+             Ef = this.stickRepeat.update(Lf ? (0, Xf.ob)(nf) : null, tf);
```

#### 105. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1565-L1566` → after: `L1469-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1469-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1469-L1470) · [Before (L1565-L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1565-L1566)

```diff
-           const rr = (0, ir.s)();
-           rr && (this.targets.invalidate(), this.setFocus((0, ir.c)(this.getTargets().targets, rr)))
+           const ff = (0, Hf.t)();
+           ff && (this.targets.invalidate(), this.setFocus((0, Hf.d)(this.getTargets().targets, ff)))
```

#### 106. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1583` → after: `L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1487) · [Before (L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1583)

```diff
-           })(Zr, aW), gr = null !== (Wr = null === (or = this.focusTarget) || void 0 === or ? void 0 : or.panel) && void 0 !== Wr ? Wr : null, nr = Vr ? 1 : -1, 0 === Rr.length ? null : Rr[RW(null === gr ? -1 : Rr.indexOf(gr), Rr.length, nr)]);
+           })(nf, Qt), df = null !== (tf = null === (If = this.focusTarget) || void 0 === If ? void 0 : If.panel) && void 0 !== tf ? tf : null, Df = Lf ? 1 : -1, 0 === af.length ? null : af[st(null === df ? -1 : af.indexOf(df), af.length, Df)]);
```

#### 107. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1588` → after: `L1492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1492) · [Before (L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1588)

```diff
-             Br = null !== (mr = Er.find((rr => rr.element === Sr && rr.visible))) && void 0 !== mr ? mr : oo(Er, (0, ir.g)());
+             Xf = null !== (bf = uf.find((ff => ff.element === zf && ff.visible))) && void 0 !== bf ? bf : LI(uf, (0, Hf.g)());
```

#### 108. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1598` → after: `L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1502) · [Before (L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1598)

```diff
-           if (!rr.wasPressed(Vr ? mr : or) && this.hasCategories) return;
+           if (!ff.wasPressed(Lf ? bf : If) && this.hasCategories) return;
```

#### 109. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1604` → after: `L1508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1508) · [Before (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1604)

```diff
-               return (0, Hr.m)(mr, (0, Hr.C)(mr)), !0
+               return (0, Mf.r)(bf, (0, Mf.B)(bf)), !0
```

#### 110. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1608` → after: `L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1512) · [Before (L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1608)

```diff
-             const rr = null !== (dr = null === (Rr = this.focusTarget) || void 0 === Rr ? void 0 : Rr.scrollGroup) && void 0 !== dr ? dr : null,
+             const ff = null !== (Ef = null === (af = this.focusTarget) || void 0 === af ? void 0 : af.scrollGroup) && void 0 !== Ef ? Ef : null,
```

#### 111. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1617` → after: `L1521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1521) · [Before (L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1617)

```diff
-           } = this.getTargets(), nr = this.currentTarget(), Sr = nr && GW(nr) ? nr : gr.find((rr => GW(rr) && rr.visible));
+           } = this.getTargets(), Df = this.currentTarget(), zf = Df && ht(Df) ? Df : df.find((ff => ht(ff) && ff.visible));
```

#### 112. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1623` → after: `L1527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1527) · [Before (L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1623)

```diff
-               Zr = xr.y + ("Down" === or ? mr : -mr);
+               nf = ef.y + ("Down" === If ? bf : -bf);
```

#### 113. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1635` → after: `L1539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1539) · [Before (L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1635)

```diff
-           this.setFocus(null !== Er && void 0 !== Er ? Er : Sr)
+           this.setFocus(null !== uf && void 0 !== uf ? uf : zf)
```

#### 114. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1642` → after: `L1546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1546) · [Before (L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1642)

```diff
-           } = this.getTargets(), Rr = this.pointer, gr = !Rr && this.focusTarget && GW(this.focusTarget) ? this.focusTarget.scrollContainer : null, Xr = Rr && (null === (Wr = dr.find((rr => rr.clip && zW(rr.clip, Rr)))) || void 0 === Wr ? void 0 : Wr.scrollContainer), nr = null ! … [truncated]
+           } = this.getTargets(), af = this.pointer, df = !af && this.focusTarget && ht(this.focusTarget) ? this.focusTarget.scrollContainer : null, sf = af && (null === (tf = Ef.find((ff => ff.clip && Jt(ff.clip, af)))) || void 0 === tf ? void 0 : tf.scrollContainer), Df = null ! … [truncated]
```

#### 115. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1662` → after: `L1566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1566) · [Before (L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1662)

```diff
-           }, mr = this.focused ? fW(this.focused) : null, xr = mr ? (0, uW.d)(mr) : null;
+           }, bf = this.focused ? St(this.focused) : null, ef = bf ? (0, qt.c)(bf) : null;
```

#### 116. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1703` → after: `L1607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1607) · [Before (L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1703)

```diff
-           } = this.getTargets(), xr = document.querySelector(YW), Vr = null !== (Wr = xr && mr.get(xr)) && void 0 !== Wr ? Wr : or.find((rr => "hotbar" === rr.panel));
+           } = this.getTargets(), ef = document.querySelector(pt), Lf = null !== (tf = ef && bf.get(ef)) && void 0 !== tf ? tf : If.find((ff => "hotbar" === ff.panel));
```

#### 117. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1721` → after: `L1625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1625) · [Before (L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1721)

```diff
-             return void(rr && (this.dropFrom(rr, !1, or), this.dropLatch.press(rr, this.focusKey(), Wr, Ur.c[(0, Sr.h)().tapHoldTime].dropStackMs), this.afterAction()))
+             return void(ff && (this.dropFrom(ff, !1, If), this.dropLatch.press(ff, this.focusKey(), tf, Cf.b[(0, zf.g)().tapHoldTime].dropStackMs), this.afterAction()))
```

#### 118. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1725` → after: `L1629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1629) · [Before (L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1725)

```diff
-           Vr && ((rr, Wr, or) => "held" === rr.kind ? Wr : !Wr && or(rr.idx))(Vr, or.isHolding(), or.hasItemAt) && (this.dropFrom(Vr, !0, or), this.afterAction())
+           Lf && ((ff, tf, If) => "held" === ff.kind ? tf : !tf && If(ff.idx))(Lf, If.isHolding(), If.hasItemAt) && (this.dropFrom(Lf, !0, If), this.afterAction())
```

#### 119. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1748` → after: `L1652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1652) · [Before (L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1748)

```diff
-           switch (Vr && Wo.has(rr) && (0, zr.s)(Vr), rr) {
+           switch (Lf && eI.has(ff) && (0, wf.w)(Lf), ff) {
```

#### 120. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1766` → after: `L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1670) · [Before (L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1766)

```diff
-               (0, Hr.m)(Vr, (0, Hr.C)(Vr));
+               (0, Mf.r)(Lf, (0, Mf.B)(Lf));
```

#### 121. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1769` → after: `L1673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1673) · [Before (L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1769)

```diff
-               (0, Hr.K)(Vr) && (0, Hr.J)(Vr);
+               (0, Mf.O)(Lf) && (0, Mf.K)(Lf);
```

#### 122. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1800` → after: `L1704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1704) · [Before (L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1800)

```diff
-           })(rr, this.state) || (this.state = rr, gr.l.Un(eW.g, rr))
+           })(ff, this.state) || (this.state = ff, df.f.Os(Nt.g, ff))
```

#### 123. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1804-L1807` → after: `L1708-L1711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1708-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1708-L1711) · [Before (L1804-L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1804-L1807)

```diff
-     var Zo = or(11214),
-       Ro = or(412),
-       go = or(1920),
-       Xo = or(10662);
+     var dI = If(11190),
+       cI = If(440),
+       sI = If(1975),
+       DI = If(10676);
```

#### 124. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1809` → after: `L1713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1713) · [Before (L1809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1809)

```diff
-       So = rr => rr instanceof HTMLElement && (0, Pr.s)(rr) && !(0, Pr.x)(rr),
+       uI = ff => ff instanceof HTMLElement && (0, ft.n)(ff) && !(0, ft.u)(ff),
```

#### 125. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1813` → after: `L1717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1717) · [Before (L1813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1813)

```diff
-         for (const xr of null !== (or = null === (mr = rr.parentElement) || void 0 === mr ? void 0 : mr.children) && void 0 !== or ? or : []) {
+         for (const ef of null !== (If = null === (bf = ff.parentElement) || void 0 === bf ? void 0 : bf.children) && void 0 !== If ? If : []) {
```

#### 126. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1872` → after: `L1776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1776) · [Before (L1872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1872)

```diff
-           mr[or] && !(xr ? Vr : Zr) || dr.add(or)
+           bf[If] && !(ef ? Lf : nf) || Ef.add(If)
```

#### 127. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1941-L1943` → after: `L1845-L1847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1845-L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1845-L1847) · [Before (L1941-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1941-L1943)

```diff
-     var wo = or(2018),
-       Oo = or(11218),
-       ko = or(11226);
+     var AI = If(2069),
+       SI = If(11197),
+       VI = If(11206);
```

#### 128. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1945` → after: `L1849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1849) · [Before (L1945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1945)

```diff
-         if ("death" !== rr || "inGame" !== Rr.d.get("gameState") || "off" === (0, Sr.h)().quickChat || null === (0, wo.b)()) return !1;
+         if ("death" !== ff || "inGame" !== af.c.get("gameState") || "off" === (0, zf.g)().quickChat || null === (0, AI.b)()) return !1;
```

#### 129. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1949-L1952` → after: `L1853-L1856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1853-L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1853-L1856) · [Before (L1949-L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1949-L1952)

```diff
-       co = new Oo.c;
-     var bo = or(5970),
-       Go = or(11231),
-       to = or(11235);
+       RI = new SI.d;
+     var PI = If(5966),
+       yI = If(11211),
+       mI = If(11214);
```

#### 130. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1955` → after: `L1859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1859) · [Before (L1955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1955)

```diff
-         for (const or of rr.querySelectorAll("[data-pad-tabs]"))(0, Pr.s)(or) && (!Wr || Number(or.dataset.padTabs) < Number(Wr.dataset.padTabs)) && (Wr = or);
+         for (const If of ff.querySelectorAll("[data-pad-tabs]"))(0, ft.n)(If) && (!tf || Number(If.dataset.padTabs) < Number(tf.dataset.padTabs)) && (tf = If);
```

#### 131. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1964` → after: `L1868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1868) · [Before (L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1964)

```diff
-               for (const mr of (0, Pr.k)(Wr)) {
+               for (const bf of (0, ft.h)(tf)) {
```

#### 132. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1980` → after: `L1884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1884) · [Before (L1980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1980)

```diff
-         })([...or.querySelectorAll("[data-pad-tab]")].filter((rr => (0, Pr.s)(rr) && !(0, Pr.x)(rr))), mr);
+         })([...If.querySelectorAll("[data-pad-tab]")].filter((ff => (0, ft.n)(ff) && !(0, ft.u)(ff))), bf);
```

#### 133. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1982` → after: `L1886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1886) · [Before (L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1982)

```diff
-         const Zr = null !== (xr = null === rr || void 0 === rr ? void 0 : rr.getFocused()) && void 0 !== xr ? xr : null,
+         const nf = null !== (ef = null === ff || void 0 === ff ? void 0 : ff.getFocused()) && void 0 !== ef ? ef : null,
```

#### 134. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1985` → after: `L1889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1889) · [Before (L1985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1985)

```diff
-         (0, Hr.c)(Vr), rr && (Rr ? Io(rr, Wr, Rr, or) : rr.setFocus(Vr, {
+         (0, Mf.b)(Lf), ff && (af ? vI(ff, tf, af, If) : ff.setFocus(Lf, {
```

#### 135. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1991-L1992` → after: `L1895-L1896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1895-L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1895-L1896) · [Before (L1991-L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1991-L1992)

```diff
-         const or = cr(null !== (Wr = Ar(rr, "x")) && void 0 !== Wr ? Wr : rr),
-           mr = (0, Pr.h)(rr).filter((rr => !(0, Pr.x)(rr))),
+         const If = Rf(null !== (tf = Qf(ff, "x")) && void 0 !== tf ? tf : ff),
+           bf = (0, ft.e)(ff).filter((ff => !(0, ft.u)(ff))),
```

#### 136. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1994` → after: `L1898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1898) · [Before (L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1994)

```diff
-         return (xr.length > 0 ? xr : mr).sort(((rr, Wr) => Ao(rr.getBoundingClientRect(), Wr.getBoundingClientRect())))
+         return (ef.length > 0 ? ef : bf).sort(((ff, tf) => QI(ff.getBoundingClientRect(), tf.getBoundingClientRect())))
```

#### 137. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1997` → after: `L1901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1901) · [Before (L1997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L1997)

```diff
-         const mr = [...Wr.querySelectorAll("[data-pad-row]")].filter(Pr.s),
+         const bf = [...tf.querySelectorAll("[data-pad-row]")].filter(ft.n),
```

#### 138. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2020` → after: `L1924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1924) · [Before (L2020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2020)

```diff
-         const Vr = null !== (mr = null === rr || void 0 === rr ? void 0 : rr.getFocused()) && void 0 !== mr ? mr : null,
+         const Lf = null !== (bf = null === ff || void 0 === ff ? void 0 : ff.getFocused()) && void 0 !== bf ? bf : null,
```

#### 139. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2022` → after: `L1926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1926) · [Before (L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2022)

```diff
-           dr = null !== (xr = Vr ? Ar(Vr, Zr, Wr) : null) && void 0 !== xr ? xr : wr(Wr, Zr);
+           Ef = null !== (ef = Lf ? Qf(Lf, nf, tf) : null) && void 0 !== ef ? ef : Af(tf, nf);
```

#### 140. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2024` → after: `L1928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1928) · [Before (L2024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2024)

```diff
-         const Rr = Vr ? (0, Hr.C)(Vr) : null;
+         const af = Lf ? (0, Mf.B)(Lf) : null;
```

#### 141. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2041` → after: `L1945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1945) · [Before (L2041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2041)

```diff
-           dr = Co((0, Hr.C)(Vr), Zr.map((rr => rr.getBoundingClientRect()))),
+           Ef = BI((0, Mf.B)(Lf), nf.map((ff => ff.getBoundingClientRect()))),
```

#### 142. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2043` → after: `L1947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1947) · [Before (L2043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2043)

```diff
-         return rr.setFocus(null !== Rr && void 0 !== Rr && Rr.isConnected ? Rr : null !== (mr = Zr[dr]) && void 0 !== mr ? mr : null, {
+         return ff.setFocus(null !== af && void 0 !== af && af.isConnected ? af : null !== (bf = nf[Ef]) && void 0 !== bf ? bf : null, {
```

#### 143. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2049` → after: `L1953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1953) · [Before (L2049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2049)

```diff
-         return (0, Br.F)(Wr) || Xo.s.some((rr => (0, Xr.h)(rr) === Wr)) ? null : Wr
+         return (0, Xf.L)(tf) || DI.u.some((ff => (0, sf.h)(ff) === tf)) ? null : tf
```

#### 144. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2059` → after: `L1963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1963) · [Before (L2059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2059)

```diff
-             return null !== (Wr = null === (or = eo(rr)) || void 0 === or ? void 0 : or.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== Wr ? Wr : null
+             return null !== (tf = null === (If = hI(ff)) || void 0 === If ? void 0 : If.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== tf ? tf : null
```

#### 145. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2062` → after: `L1966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1966) · [Before (L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2062)

```diff
-         (0, Zo.c)(), or === Ro.o.SETTINGS && (0, go.k)(Rr.d.get("openEverythingMenuName")) ? Rr.d.set({
+         (0, dI.c)(), If === cI.r.SETTINGS && (0, sI.i)(af.c.get("openEverythingMenuName")) ? af.c.set({
```

#### 146. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2064` → after: `L1968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1968) · [Before (L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2064)

```diff
-         }) : (0, go.K)((0, to.b)("padMenuShortcut"), or, mr), rr && Vr && xr && Io(rr, Wr, Vr, xr.closest("[data-pad-tabs]"))
+         }) : (0, sI.L)((0, mI.d)("padMenuShortcut"), If, bf), ff && Lf && ef && vI(ff, tf, Lf, ef.closest("[data-pad-tabs]"))
```

#### 147. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2067-L2069` → after: `L1971-L1973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1971-L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1971-L1973) · [Before (L2067-L2069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2067-L2069)

```diff
-       io = rr => null !== (0, Go.c)() && "popup" !== rr.layer.kind && !eo(rr.root) && !yo(rr.root),
-       Po = (0, Nr.c)(Br.Y),
-       jo = (0, Nr.c)(Br.Y),
+       FI = ff => null !== (0, yI.d)() && "popup" !== ff.layer.kind && !hI(ff.root) && !pI(ff.root),
+       HI = (0, of.c)(Xf.fb),
+       fb = (0, of.c)(Xf.fb),
```

#### 148. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2073` → after: `L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1977) · [Before (L2073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2073)

```diff
-             return ho(Wr) && rr.isHeld(or) ? "hold" === co.update(rr.wasPressed(or), rr.isHeld(or), performance.now(), Ur.c[(0, Sr.h)().tapHoldTime].wheelMs) && (nr.b.consumeButton(or), gr.l.Un(ko.l), !0) : (co.release(), !1)
+             return jI(tf) && ff.isHeld(If) ? "hold" === RI.update(ff.wasPressed(If), ff.isHeld(If), performance.now(), Cf.b[(0, zf.g)().tapHoldTime].wheelMs) && (Df.c.consumeButton(If), df.f.Os(VI.m), !0) : (RI.release(), !1)
```

#### 149. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2086` → after: `L1990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L1990) · [Before (L2086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2086)

```diff
-               null !== (xr = (0, Go.c)()) && void 0 !== xr && xr(dr) && rr && Wr && Io(rr, mr, Wr, null)
+               null !== (ef = (0, yI.d)()) && void 0 !== ef && ef(Ef) && ff && tf && vI(ff, bf, tf, null)
```

#### 150. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2097-L2100` → after: `L2001-L2004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2001-L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2001-L2004) · [Before (L2097-L2100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2097-L2100)

```diff
-         return Yo(Wr, "pause") ? (Vr || (0, go.r)() && "menu" !== or.layer.kind || so(rr, mr, (0, go.r)() ? Ro.o.SETTINGS : (0, bo.c)()), !0) : !!Yo(Wr, "leaderboard") && ("home" === or.layer.kind ? (rr => {
-           const Wr = [...rr.querySelectorAll("[data-pad-notifications]")].find(Pr.s);
-           Wr && (0, Hr.c)(Wr)
-         })(mr) : Vr || so(rr, mr, Ro.o.LOBBY_LEADERBOARD, "inGame" === Rr.d.get("gameState")), !0)
+         return qI(tf, "pause") ? (Lf || (0, sI.n)() && "menu" !== If.layer.kind || gI(ff, bf, (0, sI.n)() ? cI.r.SETTINGS : (0, PI.d)()), !0) : !!qI(tf, "leaderboard") && ("home" === If.layer.kind ? (ff => {
+           const tf = [...ff.querySelectorAll("[data-pad-notifications]")].find(ft.n);
+           tf && (0, Mf.b)(tf)
+         })(bf) : Lf || gI(ff, bf, cI.r.LOBBY_LEADERBOARD, "inGame" === af.c.get("gameState")), !0)
```

#### 151. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2108` → after: `L2012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2012) · [Before (L2108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2108)

```diff
-           if (xr) return (0, Hr.c)(xr), !0;
+           if (ef) return (0, Mf.b)(ef), !0;
```

#### 152. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2111` → after: `L2015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2015) · [Before (L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2111)

```diff
-             return Wr && (0, Pr.w)(Wr, or.root) ? (rr.setFocus(Wr, {
+             return tf && (0, ft.q)(tf, If.root) ? (ff.setFocus(tf, {
```

#### 153. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2113` → after: `L2017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2017) · [Before (L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2113)

```diff
-             }), (0, Hr.c)(Wr)) : Rr.d.set({
+             }), (0, Mf.b)(tf)) : af.c.set({
```

#### 154. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2121` → after: `L2025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2025) · [Before (L2121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2121)

```diff
-           if (!xr || !(0, Pr.s)(xr)) return void(0, go.K)((0, to.b)("padMenuShortcut"), Ro.o.SOCIAL);
+           if (!ef || !(0, ft.n)(ef)) return void(0, sI.L)((0, mI.d)("padMenuShortcut"), cI.r.SOCIAL);
```

#### 155. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2123` → after: `L2027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2027) · [Before (L2123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2123)

```diff
-           const Vr = null !== (or = null === (mr = xr.querySelector("[data-pad-friends-start]")) || void 0 === mr ? void 0 : mr.getBoundingClientRect().top) && void 0 !== or ? or : -1 / 0,
+           const Lf = null !== (If = null === (bf = ef.querySelector("[data-pad-friends-start]")) || void 0 === bf ? void 0 : bf.getBoundingClientRect().top) && void 0 !== If ? If : -1 / 0,
```

#### 156. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2126` → after: `L2030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2030) · [Before (L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2126)

```diff
-             Rr = dr.length > 0 ? dr : Zr,
+             af = Ef.length > 0 ? Ef : nf,
```

#### 157. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2137-L2138` → after: `L2041-L2042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2041-L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2041-L2042) · [Before (L2137-L2138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2137-L2138)

```diff
-         const Vr = (null !== (Wr = null !== (or = null !== (mr = rr.getAttribute("aria-label")) && void 0 !== mr ? mr : rr.getAttribute("title")) && void 0 !== or ? or : rr.textContent) && void 0 !== Wr ? Wr : "").replace(/\s+/g, " ").trim();
-         return Vr ? `${rr.tagName}:${Vr.slice(0,100)}` : null
+         const Lf = (null !== (tf = null !== (If = null !== (bf = ff.getAttribute("aria-label")) && void 0 !== bf ? bf : ff.getAttribute("title")) && void 0 !== If ? If : ff.textContent) && void 0 !== tf ? tf : "").replace(/\s+/g, " ").trim();
+         return Lf ? `${ff.tagName}:${Lf.slice(0,100)}` : null
```

#### 158. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2183` → after: `L2087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2087) · [Before (L2183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2183)

```diff
-         return null !== (or = null !== (mr = Zr[xr.ordinal]) && void 0 !== mr ? mr : Zr[0]) && void 0 !== or ? or : null
+         return null !== (If = null !== (bf = nf[ef.ordinal]) && void 0 !== bf ? bf : nf[0]) && void 0 !== If ? If : null
```

#### 159. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2189` → after: `L2093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2093) · [Before (L2189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2189)

```diff
-     var xm = or(1407);
+     var Lb = If(1460);
```

#### 160. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2204` → after: `L2108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2108) · [Before (L2204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2204)

```diff
-             const or = (null !== (mr = rr[Vr]) && void 0 !== mr ? mr : 0) - (null !== (xr = Wr[Vr]) && void 0 !== xr ? xr : 0);
+             const If = (null !== (bf = ff[Lf]) && void 0 !== bf ? bf : 0) - (null !== (ef = tf[Lf]) && void 0 !== ef ? ef : 0);
```

#### 161. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2217` → after: `L2121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2121) · [Before (L2217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2217)

```diff
-         return null !== (or = Zm(rr.root, Wr.root)) && void 0 !== or ? or : rr.order > Wr.order
+         return null !== (If = Eb(ff.root, tf.root)) && void 0 !== If ? If : ff.order > tf.order
```

#### 162. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2226-L2227` → after: `L2130-L2131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2130-L2131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2130-L2131) · [Before (L2226-L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2226-L2227)

```diff
-           or = "number" === typeof Wr ? Wr : null;
-         if (null !== or && or === Xm && nm === (0, xm.e)()) return gm;
+           If = "number" === typeof tf ? tf : null;
+         if (null !== If && If === sb && Db === (0, Lb.b)()) return cb;
```

#### 163. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2230-L2231` → after: `L2134-L2135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2134-L2135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2134-L2135) · [Before (L2230-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2230-L2231)

```diff
-           Vr = [...document.querySelectorAll("[data-pad-covers]")].filter(Pr.s);
-         for (const Zr of (0, xm.h)()) {
+           Lf = [...document.querySelectorAll("[data-pad-covers]")].filter(ft.n);
+         for (const nf of (0, Lb.d)()) {
```

#### 164. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2233` → after: `L2137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2137) · [Before (L2233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2233)

```diff
-             Wr = !!rr && (0, Pr.s)(rr) && !Rm(rr, Vr);
+             tf = !!ff && (0, ft.n)(ff) && !db(ff, Lf);
```

#### 165. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2242-L2243` → after: `L2146-L2147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2146-L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2146-L2147) · [Before (L2242-L2243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2242-L2243)

```diff
-         gm = mr, Xm = or, nm = (0, xm.e)();
-         for (const Zr of xr)(0, xm.i)(Zr);
+         cb = bf, sb = If, Db = (0, Lb.b)();
+         for (const nf of ef)(0, Lb.h)(nf);
```

#### 166. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2252` → after: `L2156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2156) · [Before (L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2252)

```diff
-         return null !== (rr = null === (Wr = Sm()) || void 0 === Wr ? void 0 : Wr.root) && void 0 !== rr ? rr : null
+         return null !== (ff = null === (tf = zb()) || void 0 === tf ? void 0 : tf.root) && void 0 !== ff ? ff : null
```

#### 167. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2260` → after: `L2164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2164) · [Before (L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2260)

```diff
-       Dm = (0, Sr.h)().menuNavigation,
+       Ub = (0, zf.g)().menuNavigation,
```

#### 168. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2264-L2265` → after: `L2168-L2169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2168-L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2168-L2169) · [Before (L2264-L2265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2264-L2265)

```diff
-     gr.l.subscribe(Sr.d, (() => {
-       const rr = (0, Sr.h)().menuNavigation;
+     df.f.subscribe(zf.d, (() => {
+       const ff = (0, zf.g)().menuNavigation;
```

#### 169. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2270` → after: `L2174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2174) · [Before (L2270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2270)

```diff
-         return null !== (rr = Um) && void 0 !== rr ? rr : (0, Sr.h)().menuNavigation
+         return null !== (ff = Cb) && void 0 !== ff ? ff : (0, zf.g)().menuNavigation
```

#### 170. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2297` → after: `L2201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2201) · [Before (L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2297)

```diff
-           has: (0, Pr.n)(rr)
+           has: (0, ft.j)(ff)
```

#### 171. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2323-L2324` → after: `L2227-L2228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2227-L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2227-L2228) · [Before (L2323-L2324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2323-L2324)

```diff
-     var km = or(6282),
-       hm = or(8890);
+     var Vb = If(6287),
+       jb = If(8808);
```

#### 172. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2326` → after: `L2230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2230) · [Before (L2326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2326)

```diff
-       bm = `${cm}, [data-pad-back]`,
+       Pb = `${Rb}, [data-pad-back]`,
```

#### 173. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2357-L2358` → after: `L2261-L2262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2261-L2262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2261-L2262) · [Before (L2357-L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2357-L2358)

```diff
-         const or = rr.querySelector(`${Mm}[data-pad-selected='true']`);
-         return or && Wr.includes(or) ? or : null
+         const If = ff.querySelector(`${Nb}[data-pad-selected='true']`);
+         return If && tf.includes(If) ? If : null
```

#### 174. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2374` → after: `L2278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2278) · [Before (L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2374)

```diff
-         if (dr && dr !== Zr) return Zr || (this.contentReturn = new WeakRef(rr)), null !== (Rr = Jm(dr, or)) && void 0 !== Rr ? Rr : Wr;
+         if (Ef && Ef !== nf) return nf || (this.contentReturn = new WeakRef(ff)), null !== (af = Gb(Ef, If)) && void 0 !== af ? af : tf;
```

#### 175. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2378` → after: `L2282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2282) · [Before (L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2378)

```diff
-         return Xr && gr.contains(Xr) && or.includes(Xr) ? Xr : null !== (Vr = this.pickRegionStart(gr, Ar(Wr, "y", mr), or)) && void 0 !== Vr ? Vr : Wr
+         return sf && df.contains(sf) && If.includes(sf) ? sf : null !== (Lf = this.pickRegionStart(df, Qf(tf, "y", bf), If)) && void 0 !== Lf ? Lf : tf
```

#### 176. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2386` → after: `L2290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2290) · [Before (L2386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2386)

```diff
-         return or.some((rr => Vr.contains(rr) && !rr.closest(bm))) || !Wr.closest(bm) ? Vr : null
+         return If.some((ff => Lf.contains(ff) && !ff.closest(Pb))) || !tf.closest(Pb) ? Lf : null
```

#### 177. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2415` → after: `L2319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2319) · [Before (L2415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2415)

```diff
-         for (const Vr of (0, Pr.k)(rr)) {
+         for (const Lf of (0, ft.h)(ff)) {
```

#### 178. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2435-L2436` → after: `L2339-L2340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2339-L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2339-L2340) · [Before (L2435-L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2435-L2436)

```diff
-           if (or) return Wr === rr || Wr.querySelectorAll(Pr.d).length <= 1 ? or : null;
-           if (Wr !== rr && Wr.querySelectorAll(Pr.d).length > 1) return null
+           if (If) return tf === ff || tf.querySelectorAll(ft.c).length <= 1 ? If : null;
+           if (tf !== ff && tf.querySelectorAll(ft.c).length > 1) return null
```

#### 179. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2441` → after: `L2345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2345) · [Before (L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2441)

```diff
-         (0, Hr.n)(rr, Wr, or);
+         (0, Mf.s)(ff, tf, If);
```

#### 180. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2444` → after: `L2348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2348) · [Before (L2444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2444)

```diff
-         mr !== xr && (0, Hr.n)(mr, xr, xr ? (0, Hr.C)(xr) : or, {
+         bf !== ef && (0, Mf.s)(bf, ef, ef ? (0, Mf.B)(ef) : If, {
```

#### 181. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2459` → after: `L2363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2363) · [Before (L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2459)

```diff
-         this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new mm, this.tabStripNav = new Hm, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepe … [truncated]
+         this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new eb, this.tabStripNav = new xb, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepe … [truncated]
```

#### 182. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2465` → after: `L2369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2369) · [Before (L2465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2465)

```diff
-         const rr = nr.b.register({
+         const ff = Df.c.register({
```

#### 183. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2467` → after: `L2371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2371) · [Before (L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2467)

```diff
-             isActive: () => (0, Er.k)() && "focus" === fm(),
+             isActive: () => (0, uf.j)() && "focus" === Yb(),
```

#### 184. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2474` → after: `L2378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2378) · [Before (L2474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2474)

```diff
-             wakePressActs: rr => (0, nr.c)(rr) || rr === (0, Xr.h)("menuConfirm") && (0, Hr.I)((0, Er.b)())
+             wakePressActs: ff => (0, Df.g)(ff) || ff === (0, sf.h)("menuConfirm") && (0, Mf.H)((0, uf.e)())
```

#### 185. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2476-L2477` → after: `L2380-L2381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2380-L2381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2380-L2381) · [Before (L2476-L2477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2476-L2477)

```diff
-           Wr = (0, xm.j)((rr => {
-             const Wr = (0, xm.p)(rr);
+           tf = (0, Lb.i)((ff => {
+             const tf = (0, Lb.o)(ff);
```

#### 186. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2481-L2482` → after: `L2385-L2386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2385-L2386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2385-L2386) · [Before (L2481-L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2481-L2482)

```diff
-         const mr = Zr.f.onFrame((rr => {
-             (0, Er.k)() || rr.timestampMs - or < 100 || (or = rr.timestampMs, Sm())
+         const bf = nf.h.onFrame((ff => {
+             (0, uf.j)() || ff.timestampMs - If < 100 || (If = ff.timestampMs, zb())
```

#### 187. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2485` → after: `L2389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2389) · [Before (L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2485)

```diff
-             rr.isTrusted && rr.target instanceof Element && Zr.f.getActivePad() && this.noteChosenStop(rr.target)
+             ff.isTrusted && ff.target instanceof Element && nf.h.getActivePad() && this.noteChosenStop(ff.target)
```

#### 188. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2495` → after: `L2399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2399) · [Before (L2495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2495)

```diff
-         const xr = null !== (Wr = null === (or = rr.closest(".Dropdown-root")) || void 0 === or ? void 0 : or.querySelector(".Dropdown-control")) && void 0 !== Wr ? Wr : rr,
+         const ef = null !== (tf = null === (If = ff.closest(".Dropdown-root")) || void 0 === If ? void 0 : If.querySelector(".Dropdown-control")) && void 0 !== tf ? tf : ff,
```

#### 189. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2498` → after: `L2402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2402) · [Before (L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2498)

```diff
-         const Zr = (0, xm.p)(mr.layer);
+         const nf = (0, Lb.o)(bf.layer);
```

#### 190. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2502` → after: `L2406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2406) · [Before (L2502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2502)

```diff
-         }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = Vr, this.lastFocusedCentre = (0, Hr.C)(Vr), this.rememberFocus(Vr), this.notify())
+         }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = Lf, this.lastFocusedCentre = (0, Mf.B)(Lf), this.rememberFocus(Lf), this.notify())
```

#### 191. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2523` → after: `L2427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2427) · [Before (L2523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2523)

```diff
-           this.stickRepeat.reset(), null !== (rr = this.focused) && void 0 !== rr && rr.isConnected && Pm(this.focused, null, (0, Hr.C)(this.focused)), this.notify()
+           this.stickRepeat.reset(), null !== (ff = this.focused) && void 0 !== ff && ff.isConnected && Fb(this.focused, null, (0, Mf.B)(this.focused)), this.notify()
```

#### 192. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2543-L2545` → after: `L2447-L2449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2447-L2449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2447-L2449) · [Before (L2543-L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2543-L2545)

```diff
-           const Wr = (0, Hr.C)(rr);
-           this.lastFocusedCentre = Wr, this.movedInLayer && this.rememberFocus(rr), Pm(xr, rr, Wr), "false" === rr.getAttribute("aria-pressed") && rr.closest("[data-pad-select-on-focus]") && (0, Hr.c)(rr)
-         } else xr && Pm(xr, null, (0, Hr.C)(xr));
+           const tf = (0, Mf.B)(ff);
+           this.lastFocusedCentre = tf, this.movedInLayer && this.rememberFocus(ff), Fb(ef, ff, tf), "false" === ff.getAttribute("aria-pressed") && ff.closest("[data-pad-select-on-focus]") && (0, Mf.b)(ff)
+         } else ef && Fb(ef, null, (0, Mf.B)(ef));
```

#### 193. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2560` → after: `L2464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2464) · [Before (L2560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2560)

```diff
-         const Vr = (0, xm.p)(Wr.layer);
+         const Lf = (0, Lb.o)(tf.layer);
```

#### 194. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2579` → after: `L2483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2483) · [Before (L2579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2579)

```diff
-         return (0, Pr.h)(rr).filter((rr => !(0, Pr.x)(rr)))
+         return (0, ft.e)(ff).filter((ff => !(0, ft.u)(ff)))
```

#### 195. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2585` → after: `L2489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2489) · [Before (L2585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2585)

```diff
-         const mr = null !== (Wr = this.findOpenDropdown(or)) && void 0 !== Wr ? Wr : or,
+         const bf = null !== (tf = this.findOpenDropdown(If)) && void 0 !== tf ? tf : If,
```

#### 196. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2587` → after: `L2491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2491) · [Before (L2587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2587)

```diff
-           Vr = (0, xm.p)(mr.layer);
+           Lf = (0, Lb.o)(bf.layer);
```

#### 197. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2590` → after: `L2494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2494) · [Before (L2590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2590)

```diff
-           if (null !== this.layerKey && mr.root === this.layerRoot && Wr && (0, Pr.w)(Wr, mr.root)) this.continueLayer(Vr, Wr), this.wasActive || this.resume(mr.root, xr);
+           if (null !== this.layerKey && bf.root === this.layerRoot && tf && (0, ft.q)(tf, bf.root)) this.continueLayer(Lf, tf), this.wasActive || this.resume(bf.root, ef);
```

#### 198. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2595` → after: `L2499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2499) · [Before (L2595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2595)

```diff
-             "popup" !== mr.layer.kind || mr !== or || dr ? "menu" === mr.layer.kind && Zr && "inGame" === Rr.d.get("gameState") && !(0, Zo.f)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = xr + km.d) : (this.pressGuardExtends = Wr, this.pressGuardUntilMs = xr + (W … [truncated]
+             "popup" !== bf.layer.kind || bf !== If || Ef ? "menu" === bf.layer.kind && nf && "inGame" === af.c.get("gameState") && !(0, dI.e)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = ef + Vb.d) : (this.pressGuardExtends = tf, this.pressGuardUntilMs = ef + (t … [truncated]
```

#### 199. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2602-L2603` → after: `L2506-L2507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2506-L2507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2506-L2507) · [Before (L2602-L2603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2602-L2603)

```diff
-             return Wr !== Lm && (Lm = Wr, Km.lock()), Km.update(rr, (0, Sr.h)().moveDeadzone)
-           })(rr.leftStick)) return dr = this.getHandoff(), pm = Nm(dr), zm = Bm(), void nr.b.handOffHeldInput();
+             return tf !== Tb && (Tb = tf, rb.lock()), rb.update(ff, (0, zf.g)().moveDeadzone)
+           })(ff.leftStick)) return Ef = this.getHandoff(), Jb = ob(Ef), wb = Xb(), void Df.c.handOffHeldInput();
```

#### 200. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2609` → after: `L2513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2513) · [Before (L2609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2609)

```diff
-         if (!Wr || !(0, Pr.s)(Wr)) return null;
+         if (!tf || !(0, ft.n)(tf)) return null;
```

#### 201. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2616` → after: `L2520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2520) · [Before (L2616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2616)

```diff
-             (0, Hr.k)(Wr)
+             (0, Mf.n)(tf)
```

#### 202. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2626` → after: `L2530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2530) · [Before (L2626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2626)

```diff
-         const Wr = (0, Er.b)(),
+         const tf = (0, uf.e)(),
```

#### 203. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2645` → after: `L2549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2549) · [Before (L2645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2645)

```diff
-         this.restoredFromMemory = null !== or, this.setFocus(null !== or && void 0 !== or ? or : this.pickInitial(rr, {
+         this.restoredFromMemory = null !== If, this.setFocus(null !== If && void 0 !== If ? If : this.pickInitial(ff, {
```

#### 204. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2657` → after: `L2561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2561) · [Before (L2657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2657)

```diff
-         mr && Wx(mr, rr) ? this.takeOver(rr, mr, Wr) : null !== (or = this.focused) && void 0 !== or && or.isConnected && Pm(null, this.focused, (0, Hr.C)(this.focused))
+         bf && te(bf, ff) ? this.takeOver(ff, bf, tf) : null !== (If = this.focused) && void 0 !== If && If.isConnected && Fb(null, this.focused, (0, Mf.B)(this.focused))
```

#### 205. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2661` → after: `L2565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2565) · [Before (L2661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2661)

```diff
-         return null !== (Wr = this.layerKey ? this.findRemembered(rr, this.layerKey) : null) && void 0 !== Wr ? Wr : this.pickInitial(rr, {
+         return null !== (tf = this.layerKey ? this.findRemembered(ff, this.layerKey) : null) && void 0 !== tf ? tf : this.pickInitial(ff, {
```

#### 206. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2673` → after: `L2577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2577) · [Before (L2673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2673)

```diff
-           point: mr ? (0, Hr.C)(mr) : null !== (or = this.lastFocusedCentre) && void 0 !== or ? or : this.getLayerStartPoint(xr),
+           point: bf ? (0, Mf.B)(bf) : null !== (If = this.lastFocusedCentre) && void 0 !== If ? If : this.getLayerStartPoint(ef),
```

#### 207. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2686` → after: `L2590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2590) · [Before (L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2686)

```diff
-         return (0, Hr.C)(null !== Wr && void 0 !== Wr ? Wr : rr)
+         return (0, Mf.B)(null !== tf && void 0 !== tf ? tf : ff)
```

#### 208. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2693` → after: `L2597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2597) · [Before (L2693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2693)

```diff
-         } = Wr, Zr = mr instanceof HTMLElement && (0, Pr.w)(mr, rr) ? mr : null;
+         } = tf, nf = bf instanceof HTMLElement && (0, ft.q)(bf, ff) ? bf : null;
```

#### 209. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2699` → after: `L2603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2603) · [Before (L2699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2699)

```diff
-           }) : this.focusNearest(rr, Vr), void(this.focused && this.focused === Wr && this.focused.isConnected && Pm(null, this.focused, (0, Hr.C)(this.focused)))
+           }) : this.focusNearest(ff, Lf), void(this.focused && this.focused === tf && this.focused.isConnected && Fb(null, this.focused, (0, Mf.B)(this.focused)))
```

#### 210. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2708` → after: `L2612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2612) · [Before (L2708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2708)

```diff
-           Xr = gr >= 0 ? gr : Co(Vr, Rr);
+           sf = df >= 0 ? df : BI(Lf, af);
```

#### 211. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2725` → after: `L2629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2629) · [Before (L2725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2725)

```diff
-         const mr = [...rr.querySelectorAll(um)].filter((mr => (null === or || void 0 === or || !or.has(mr)) && (Wr ? (0, Pr.y)(mr, rr) : (0, Pr.w)(mr, rr)))),
+         const bf = [...ff.querySelectorAll(ib)].filter((bf => (null === If || void 0 === If || !If.has(bf)) && (tf ? (0, ft.w)(bf, ff) : (0, ft.q)(bf, ff)))),
```

#### 212. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2730-L2731` → after: `L2634-L2635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2634-L2635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2634-L2635) · [Before (L2730-L2731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2730-L2731)

```diff
-         const or = [...rr.querySelectorAll(ym)].filter(Pr.s);
-         for (const mr of [...(0, Pr.k)(rr), ...or]) {
+         const If = [...ff.querySelectorAll(gb)].filter(ft.n);
+         for (const bf of [...(0, ft.h)(ff), ...If]) {
```

#### 213. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2749` → after: `L2653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2653) · [Before (L2749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2749)

```diff
-         const Vr = rr => Wr ? (0, Pr.h)(rr) : this.getEnabledCandidates(rr);
+         const Lf = ff => tf ? (0, ft.e)(ff) : this.getEnabledCandidates(ff);
```

#### 214. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2751` → after: `L2655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2655) · [Before (L2751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2751)

```diff
-         for (const Sr of (0, Pr.k)(rr))
+         for (const zf of (0, ft.h)(ff))
```

#### 215. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2754` → after: `L2658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2658) · [Before (L2754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2754)

```diff
-           if (or && performance.now() - mr < 1e4 && (0, Pr.p)(rr)) return null;
+           if (If && performance.now() - bf < 1e4 && (0, ft.m)(ff)) return null;
```

#### 216. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2760` → after: `L2664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2664) · [Before (L2760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2760)

```diff
-           Xr = gr.length > 0 ? gr : Zr,
+           sf = df.length > 0 ? df : nf,
```

#### 217. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2768` → after: `L2672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2672) · [Before (L2768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2768)

```diff
-           if (xr && (0, Pr.w)(xr, rr.root)) return this.pendingFocus = null, void this.setFocus(xr, {
+           if (ef && (0, ft.q)(ef, ff.root)) return this.pendingFocus = null, void this.setFocus(ef, {
```

#### 218. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2774-L2775` → after: `L2678-L2679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2678-L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2678-L2679) · [Before (L2774-L2775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2774-L2775)

```diff
-           Vr = !!xr && (0, Pr.w)(xr, rr.root);
-         if (!(!Vr && xr && xr === this.lastActivated && Wr - this.lastActivatedAtMs < 5e3 && rr.root.contains(xr) && (0, Pr.s)(xr) && (0, Pr.x)(xr))) {
+           Lf = !!ef && (0, ft.q)(ef, ff.root);
+         if (!(!Lf && ef && ef === this.lastActivated && tf - this.lastActivatedAtMs < 5e3 && ff.root.contains(ef) && (0, ft.n)(ef) && (0, ft.u)(ef))) {
```

#### 219. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2780` → after: `L2684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2684) · [Before (L2780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2780)

```diff
-                 mr = null !== or && void 0 !== or ? or : this.restoredFromMemory ? null : this.pickDefault(rr.root);
+                 bf = null !== If && void 0 !== If ? If : this.restoredFromMemory ? null : this.pickDefault(ff.root);
```

#### 220. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2794` → after: `L2698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2698) · [Before (L2794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2794)

```diff
-           const rr = (0, Hr.k)(Wr.root);
+           const ff = (0, Mf.n)(tf.root);
```

#### 221. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2801` → after: `L2705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2705) · [Before (L2801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2801)

```diff
-         rr.wasPressed(or) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (mr = null === (xr = this.focused) || void 0 === xr ? void 0 : xr.getAttribute("data-pad-repeat")) && void 0 !== mr ? mr : null, this.confirmRepeated = rr.wokeDevice, this.confirm … [truncated]
+         ff.wasPressed(If) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (bf = null === (ef = this.focused) || void 0 === ef ? void 0 : ef.getAttribute("data-pad-repeat")) && void 0 !== bf ? bf : null, this.confirmRepeated = ff.wokeDevice, this.confirm … [truncated]
```

#### 222. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2804` → after: `L2708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2708) · [Before (L2804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2804)

```diff
-           if (this.confirmPressedOn = null, rr && !this.confirmRepeated && rr === this.focused && rr.isConnected && !(0, Pr.x)(rr)) {
+           if (this.confirmPressedOn = null, ff && !this.confirmRepeated && ff === this.focused && ff.isConnected && !(0, ft.u)(ff)) {
```

#### 223. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2814` → after: `L2718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2718) · [Before (L2814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2814)

```diff
-         or && null !== this.confirmRepeatKey && rr.isHeld(Wr) && (or === this.focused && or.isConnected && !(0, Pr.x)(or) && or.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? or.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now())  … [truncated]
+         If && null !== this.confirmRepeatKey && ff.isHeld(tf) && (If === this.focused && If.isConnected && !(0, ft.u)(If) && If.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? If.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now())  … [truncated]
```

#### 224. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2818` → after: `L2722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2722) · [Before (L2818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2818)

```diff
-         if (!(0, Sr.h)().menuBackToCategories) return !1;
+         if (!(0, zf.g)().menuBackToCategories) return !1;
```

#### 225. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2828` → after: `L2732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2732) · [Before (L2828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2828)

```diff
-           return null !== (or = this.getEnabledCandidates(rr).find((rr => (0, Hr.E)(rr) === Wr))) && void 0 !== or ? or : null
+           return null !== (If = this.getEnabledCandidates(ff).find((ff => (0, Mf.E)(ff) === tf))) && void 0 !== If ? If : null
```

#### 226. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2833-L2834` → after: `L2737-L2738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2737-L2738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2737-L2738) · [Before (L2833-L2834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2833-L2834)

```diff
-         if ((0, hm.d)(rr) || (0, Hr.G)(rr)) return;
-         this.lastActivatedKey = null !== (Wr = (0, Hr.E)(rr)) && void 0 !== Wr ? Wr : this.lastActivatedKey, this.lastActivated = rr, this.lastActivatedAtMs = performance.now(), this.rememberFocus(rr);
+         if ((0, jb.b)(ff) || (0, Mf.G)(ff)) return;
+         this.lastActivatedKey = null !== (tf = (0, Mf.E)(ff)) && void 0 !== tf ? tf : this.lastActivatedKey, this.lastActivated = ff, this.lastActivatedAtMs = performance.now(), this.rememberFocus(ff);
```

#### 227. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2838` → after: `L2742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2742) · [Before (L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2838)

```diff
-             mr = new Set(or.querySelectorAll(`[data-pad-initial-area], ${ym}`)),
+             bf = new Set(If.querySelectorAll(`[data-pad-initial-area], ${gb}`)),
```

#### 228. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2842` → after: `L2746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2746) · [Before (L2842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2842)

```diff
-             return (0, Pr.w)(rr, or) ? null : null !== (xr = this.pickDefault(or, {
+             return (0, ft.q)(ff, If) ? null : null !== (ef = this.pickDefault(If, {
```

#### 229. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2844-L2846` → after: `L2748-L2750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2748-L2750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2748-L2750) · [Before (L2844-L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2844-L2846)

```diff
-             })) && void 0 !== xr ? xr : this.pickNewAreaStart(or, mr)
-           }), 5e3, (() => rr.isConnected && (0, Pr.x)(rr) && performance.now() - xr < 6e4))
-         }(0, Hr.c)(rr), (0, Hr.h)(rr)
+             })) && void 0 !== ef ? ef : this.pickNewAreaStart(If, bf)
+           }), 5e3, (() => ff.isConnected && (0, ft.u)(ff) && performance.now() - ef < 6e4))
+         }(0, Mf.b)(ff), (0, Mf.j)(ff)
```

#### 230. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2850` → after: `L2754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2754) · [Before (L2850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2850)

```diff
-         for (const dr of Br.C) {
+         for (const Ef of Xf.F) {
```

#### 231. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2853` → after: `L2757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2757) · [Before (L2853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2853)

```diff
-         const Vr = mr ? (0, Br.l)(rr.leftStick, (0, Sr.h)().moveDeadzone) : {
+         const Lf = bf ? (0, Xf.j)(ff.leftStick, (0, zf.g)().moveDeadzone) : {
```

#### 232. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2857` → after: `L2761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2761) · [Before (L2857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2857)

```diff
-           Zr = this.stickRepeat.update((0, Br.fb)(Vr), or);
+           nf = this.stickRepeat.update((0, Xf.ob)(Lf), If);
```

#### 233. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2878` → after: `L2782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2782) · [Before (L2878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2878)

```diff
-           Rr = dr ? (0, hm.d)(Zr) : null;
+           af = Ef ? (0, jb.b)(nf) : null;
```

#### 234. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2898` → after: `L2802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2802) · [Before (L2898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2898)

```diff
-           Nr = Br.map(jm),
+           of = Xf.map(Hb),
```

#### 235. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2902` → after: `L2806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2806) · [Before (L2902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2902)

```diff
-           const rr = Br.filter(((rr, Wr) => br(Nr[Wr], zr)));
+           const ff = Xf.filter(((ff, tf) => Pf(of [tf], wf)));
```

#### 236. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2928` → after: `L2832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2832) · [Before (L2928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2928)

```diff
-           })(Zr, Br, Nr) : void 0,
+           })(nf, Xf, of) : void 0,
```

#### 237. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2946` → after: `L2850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2850) · [Before (L2946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2946)

```diff
-         let Qr = Ko(nr, Nr, Wr, Kr, Dr, pr);
+         let kf = TI(Df, of, tf, rf, Uf, Jf);
```

#### 238. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2950` → after: `L2854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2854) · [Before (L2950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2950)

```diff
-             mr = Ko(nr, rr.map((rr => Nr[rr])), Wr, rr.map((rr => Kr[rr])), or(Dr), or(pr));
+             bf = TI(Df, ff.map((ff => of [ff])), tf, ff.map((ff => rf[ff])), If(Uf), If(Jf));
```

#### 239. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2972` → after: `L2876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2876) · [Before (L2972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2972)

```diff
-         (0, Hr.c)(rr), this.focusWhenFound((() => "true" !== rr.dataset.padSelected ? null : Wr.isConnected ? this.tabStripNav.pickContentStart(Wr, this.getEnabledCandidates(or), or) : xr ? this.tabStripNav.pickReplacedContentStart(rr, xr, this.getEnabledCandidates(or), or) : nul … [truncated]
+         (0, Mf.b)(ff), this.focusWhenFound((() => "true" !== ff.dataset.padSelected ? null : tf.isConnected ? this.tabStripNav.pickContentStart(tf, this.getEnabledCandidates(If), If) : ef ? this.tabStripNav.pickReplacedContentStart(ff, ef, this.getEnabledCandidates(If), If) : nul … [truncated]
```

#### 240. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2990` → after: `L2894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2894) · [Before (L2990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L2990)

```diff
-         const or = (0, Br.l)(rr.rightStick, .2);
+         const If = (0, Xf.j)(ff.rightStick, .2);
```

#### 241. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3000` → after: `L2904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2904) · [Before (L3000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3000)

```diff
-           const Zr = null !== (xr = Ar(this.focused, Vr, Wr.root)) && void 0 !== xr ? xr : wr(Wr.root, Vr);
+           const nf = null !== (ef = Qf(this.focused, Lf, tf.root)) && void 0 !== ef ? ef : Af(tf.root, Lf);
```

#### 242. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3008-L3010` → after: `L2912-L2914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2912-L2914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2912-L2914) · [Before (L3008-L3010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3008-L3010)

```diff
-     var mx = or(10697);
-     var xx = or(11242),
-       Vx = or(11247);
+     var be = If(10714);
+     var ee = If(11218),
+       Le = If(11223);
```

#### 243. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3081-L3084` → after: `L2985-L2988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2985-L2988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2985-L2988) · [Before (L3081-L3084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3081-L3084)

```diff
-           return "function" === typeof(null === Wr || void 0 === Wr ? void 0 : Wr.playEffect) ? Wr : null
-         })(Zr.f.getActiveGamepad()),
-         isVibrationOn: () => (0, Sr.h)().vibration,
-         isPadInUse: Er.k
+           return "function" === typeof(null === tf || void 0 === tf ? void 0 : tf.playEffect) ? tf : null
+         })(nf.h.getActiveGamepad()),
+         isVibrationOn: () => (0, zf.g)().vibration,
+         isPadInUse: uf.j
```

#### 244. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3089-L3093` → after: `L2993-L2997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2993-L2997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L2993-L2997) · [Before (L3089-L3093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3089-L3093)

```diff
-     var Xx = or(10705),
-       nx = or(5303),
-       Sx = or(742),
-       Ex = or(37),
-       Bx = or(1135);
+     var ce = If(10721),
+       se = If(5273),
+       De = If(766),
+       ze = If(36),
+       ue = If(1198);
```

#### 245. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3103` → after: `L3007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3007) · [Before (L3103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3103)

```diff
-         return null === or || this.deps.readReportedVisitId() === or ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(or), this.deps.Cn(Wr, this.deps.getInputType()), "reported") : "notReady"
+         return null === If || this.deps.readReportedVisitId() === If ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(If), this.deps.Vs(tf, this.deps.getInputType()), "reported") : "notReady"
```

#### 246. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3107-L3110` → after: `L3011-L3014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3011-L3014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3011-L3014) · [Before (L3107-L3110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3107-L3110)

```diff
-     var zx = or(1604),
-       Dx = or(2083),
-       px = or(1725),
-       Kx = or(1383);
+     var Ce = If(1641),
+       we = If(2142),
+       Ue = If(1761),
+       Je = If(1431);
```

#### 247. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3112` → after: `L3016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3016) · [Before (L3112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3112)

```diff
-         translationKey: `controller:${rr}`
+         translationKey: `controller:${ff}`
```

#### 248. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3174-L3175` → after: `L3078-L3079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3078-L3079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3078-L3079) · [Before (L3174-L3175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3174-L3175)

```diff
-         const mr = null !== (or = Qx[rr][Wr]) && void 0 !== or ? or : lx[Wr];
-         return "string" === typeof mr ? mr : (0, xr.s)(Kx.h.get().getCurrentLanguageCode(), mr.translationKey)
+         const bf = null !== (If = Oe[ff][tf]) && void 0 !== If ? If : Te[tf];
+         return "string" === typeof bf ? bf : (0, ef.w)(Je.f.get().getCurrentLanguageCode(), bf.translationKey)
```

#### 249. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3183-L3185` → after: `L3087-L3089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3087-L3089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3087-L3089) · [Before (L3183-L3185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3183-L3185)

```diff
-         const xr = (0, Er.D)(),
-           Vr = null !== or && void 0 !== or ? or : xr,
-           Zr = (0, Xx.d)(Vr, Wr);
+         const ef = (0, uf.B)(),
+           Lf = null !== If && void 0 !== If ? If : ef,
+           nf = (0, ce.e)(Lf, tf);
```

#### 250. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3191` → after: `L3095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3095) · [Before (L3191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3191)

```diff
-             "--pad-glyph-mask": `url(${Zr})`,
+             "--pad-glyph-mask": `url(${nf})`,
```

#### 251. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3196` → after: `L3100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3100) · [Before (L3196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3196)

```diff
-     var Cx = or(2286);
+     var le = If(2373);
```

#### 252. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3203` → after: `L3107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3107) · [Before (L3203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3203)

```diff
-       } = (0, xr.v)();
+       } = (0, ef.B)();
```

#### 253. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3215` → after: `L3119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3119) · [Before (L3215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3215)

```diff
-             }, ` ${Wr.description}`] : [{
+             }, ` ${tf.description}`] : [{
```

#### 254. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3225` → after: `L3129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3129) · [Before (L3225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3225)

```diff
-     var fx = or(11253);
+     var Qe = If(11227);
```

#### 255. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3233` → after: `L3137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3137) · [Before (L3233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3233)

```diff
-           "--pad-drop-stack-hold": `${Wr.holdMs}ms`
+           "--pad-drop-stack-hold": `${tf.holdMs}ms`
```

#### 256. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3240-L3243` → after: `L3144-L3147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3144-L3147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3144-L3147) · [Before (L3240-L3243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3240-L3243)

```diff
-     var Ox = or(11272),
-       kx = or(11277),
-       hx = or(11284),
-       cx = or(11270);
+     var Ae = If(11247),
+       Se = If(11251),
+       Ve = If(11259),
+       je = If(11238);
```

#### 257. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3247` → after: `L3151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3151) · [Before (L3247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3247)

```diff
-         } = (0, Rr.s)(["gameState"]), Wr = (0, Er.A)(), [mr, xr] = (0, Gr.useState)(!1), [Vr, Zr] = (0, Gr.useState)(!1);
+         } = (0, af.m)(["gameState"]), tf = (0, uf.y)(), [bf, ef] = (0, yf.useState)(!1), [Lf, nf] = (0, yf.useState)(!1);
```

#### 258. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3254` → after: `L3158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3158) · [Before (L3254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3254)

```diff
-           return Promise.all([or.e(97), or.e(119), or.e(308), or.e(309), or.e(118), or.e(278), or.e(154)]).then((() => or(41903))).then((rr => rr.startWasmPadGameplay)).then((or => {
+           return Promise.all([If.e(97), If.e(119), If.e(308), If.e(309), If.e(118), If.e(278), If.e(154)]).then((() => If(41861))).then((ff => ff.startWasmPadGameplay)).then((If => {
```

#### 259. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3280` → after: `L3184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3184) · [Before (L3280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3280)

```diff
-         } = (0, xr.v)(), Wr = (0, Er.A)(), {
+         } = (0, ef.B)(), tf = (0, uf.y)(), {
```

#### 260. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3283` → after: `L3187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3187) · [Before (L3283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3283)

```diff
-         } = (0, Rr.s)(["gameState", "isUiHidden"]), {
+         } = (0, af.m)(["gameState", "isUiHidden"]), {
```

#### 261. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3285-L3286` → after: `L3189-L3190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3189-L3190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3189-L3190) · [Before (L3285-L3286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3285-L3286)

```diff
-         } = (0, Sr.n)(), Zr = (0, fx.h)(), dr = (0, fx.j)(), [gr, nr] = (0, Gr.useState)(hx.b);
-         return (0, px.e)(cx.q, nr), !Wr || Vr || mr || "inGame" !== or || !Zr && !gr ? null : (0, Ir.jsxs)("div", {
+         } = (0, zf.q)(), nf = (0, Qe.g)(), Ef = (0, Qe.h)(), [df, Df] = (0, yf.useState)(Ve.b);
+         return (0, Ue.e)(je.p, Df), !tf || Lf || bf || "inGame" !== If || !nf && !df ? null : (0, vf.jsxs)("div", {
```

#### 262. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3311` → after: `L3215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3215) · [Before (L3311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3311)

```diff
-         } = (0, xr.v)(), Wr = (0, Er.A)(), {
+         } = (0, ef.B)(), tf = (0, uf.y)(), {
```

#### 263. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3314-L3315` → after: `L3218-L3219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3218-L3219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3218-L3219) · [Before (L3314-L3315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3314-L3315)

```diff
-         } = (0, Rr.s)(["gameState", "isUiHidden"]), [Vr, Zr] = (0, Gr.useState)(Ox.d);
-         return (0, px.e)(cx.n, Zr), Wr && !mr && "inGame" === or && Vr ? (0, Ir.jsxs)("div", {
+         } = (0, af.m)(["gameState", "isUiHidden"]), [Lf, nf] = (0, yf.useState)(Ae.b);
+         return (0, Ue.e)(je.l, nf), tf && !bf && "inGame" === If && Lf ? (0, vf.jsxs)("div", {
```

#### 264. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3327` → after: `L3231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3231) · [Before (L3327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3327)

```diff
-         } = (0, xr.v)(), Wr = (0, Er.A)(), {
+         } = (0, ef.B)(), tf = (0, uf.y)(), {
```

#### 265. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3330` → after: `L3234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3234) · [Before (L3330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3330)

```diff
-         } = (0, Rr.s)(["gameState", "isUiHidden"]), {
+         } = (0, af.m)(["gameState", "isUiHidden"]), {
```

#### 266. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3332-L3333` → after: `L3236-L3237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3236-L3237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3236-L3237) · [Before (L3332-L3333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3332-L3333)

```diff
-         } = (0, Sr.n)(), [Zr, dr] = (0, Gr.useState)(kx.b);
-         return (0, px.e)(cx.k, dr), Wr && !mr && "inGame" === or && Zr ? (0, Ir.jsxs)("div", {
+         } = (0, zf.q)(), [nf, Ef] = (0, yf.useState)(Se.e);
+         return (0, Ue.e)(je.h, Ef), tf && !bf && "inGame" === If && nf ? (0, vf.jsxs)("div", {
```

#### 267. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3342-L3346` → after: `L3246-L3250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3246-L3250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3246-L3250) · [Before (L3342-L3346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3342-L3346)

```diff
-     var Ix = or(11290),
-       vx = or(2347),
-       Mx = or(3951),
-       Jx = or(10684);
-     const qx = rr => rr && !(0, Ix.c)(vx.c.get("shopInfo")),
+     var he = If(11265),
+       ve = If(2439),
+       Ne = If(3952),
+       Ge = If(10697);
+     const Ze = ff => ff && !(0, he.d)(ve.d.get("shopInfo")),
```

#### 268. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3348-L3349` → after: `L3252-L3253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3252-L3253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3252-L3253) · [Before (L3348-L3349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3348-L3349)

```diff
-         const rr = "inGame" === (0, Rr.s)(["gameState"]).gameState;
-         return (0, Mx.k)("shopInfo", (() => {
+         const ff = "inGame" === (0, af.m)(["gameState"]).gameState;
+         return (0, Ne.i)("shopInfo", (() => {
```

#### 269. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3358` → after: `L3262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3262) · [Before (L3358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3358)

```diff
-         } = (0, xr.v)(), {
+         } = (0, ef.B)(), {
```

#### 270. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3360-L3362` → after: `L3264-L3266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3264-L3266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3264-L3266) · [Before (L3360-L3362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3360-L3362)

```diff
-         } = (0, Sr.n)();
-         (0, Er.D)();
-         const or = (0, eW.k)();
+         } = (0, zf.q)();
+         (0, uf.B)();
+         const If = (0, Nt.j)();
```

#### 271. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3364` → after: `L3268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3268) · [Before (L3364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3364)

```diff
-           const rr = nr.b.register({
+           const ff = Df.c.register({
```

#### 272. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3376` → after: `L3280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3280) · [Before (L3376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3376)

```diff
-               "inventory" !== nr.b.getActiveConsumerName() && xo.forgetSurface()
+               "inventory" !== Df.c.getActiveConsumerName() && EI.forgetSurface()
```

#### 273. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3380` → after: `L3284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3284) · [Before (L3380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3380)

```diff
-               (0, Er.k)() && (0, Yr.i)(Wr) && Wr.closest(LW) && (0, ir.i)() && (0, ir.p)(Wr)
+               (0, uf.j)() && (0, gf.j)(tf) && tf.closest(kt) && (0, Hf.j)() && (0, Hf.p)(tf)
```

#### 274. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3408` → after: `L3312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3312) · [Before (L3408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3408)

```diff
-                   children: rr(`controller:${xr}`)
+                   children: ff(`controller:${ef}`)
```

#### 275. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3493` → after: `L3397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3397) · [Before (L3493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3493)

```diff
-         const or = ((rr, Wr) => [...rV[rr], Wr ? ix : yx])(rr, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
+         const If = ((ff, tf) => [...fL[ff], tf ? pe : ge])(ff, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
```

#### 276. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3536` → after: `L3440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3440) · [Before (L3536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3536)

```diff
-         return 1 === mr.length ? mr : rr
+         return 1 === bf.length ? bf : ff
```

#### 277. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3538-L3539` → after: `L3442-L3443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3442-L3443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3442-L3443) · [Before (L3538-L3539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3538-L3539)

```diff
-     var SV = or(11166),
-       EV = or(11300);
+     var DL = If(11146),
+       zL = If(11276);
```

#### 278. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3555` → after: `L3459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3459) · [Before (L3555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3555)

```diff
-       NV = ["jX", "nameTag"],
+       XL = ["bs", "nameTag"],
```

#### 279. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3571` → after: `L3475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3475) · [Before (L3571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3571)

```diff
-         (0, wo.h)(rr) ? (0, wo.b)().close(): (ox.noteChosenStop(rr), rr.blur())
+         (0, AI.i)(ff) ? (0, AI.b)().close(): (Ie.noteChosenStop(ff), ff.blur())
```

#### 280. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3594` → after: `L3498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3498) · [Before (L3594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3594)

```diff
-             (0, Yr.d)(Wr.target);
+             (0, gf.e)(tf.target);
```

#### 281. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3597` → after: `L3501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/controller.js#L3501) · [Before (L3597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/controller.js#L3597)

```diff
-             (0, Yr.h)(Wr.target, " ");
+             (0, gf.i)(tf.target, " ");
```
