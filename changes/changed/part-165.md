# Changed — Bundle Modifications Report (Part 165 / 167)

- **Updated at**: `2026-12-05T00:18 JST`
- **Part**: `165 / 167` (**290** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 164](part-164.md) · [Part 166 →](part-166.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb · continued)

- **File**: `bundles/bloxd.io/main.js` (1376 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 560. `bundles/bloxd.io/main.js` (Changed code · before: `L18294` → after: `L14914-L14936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14914-L14936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L14914-L14936) · [Before (L18294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18294)

```diff
-             return UU.findIndex((UU => UU.id === uU))
+             return `classic_${Ns(ss,ds)}`
+           }
+ 
+           function ws(ss) {
+             return Ks(ss)
+           }
+ 
+           function Ls(ss) {
+             return "string" === typeof ss && Ys.test(ss)
+           }
+ 
+           function Vs(ss) {
+             let ds = ss;
+             if (ss.startsWith("classic_")) {
+               const xs = (0, Bs.mc)(ss);
+               if (!xs) return null;
+ ... (7 more added lines; see GitHub link above)
```

#### 561. `bundles/bloxd.io/main.js` (Changed code · before: `L18297-L18298` → after: `L14939-L14940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14939-L14940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L14939-L14940) · [Before (L18297-L18298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18297-L18298)

```diff
-           function AU(UU) {
-             return UU.includes("super") || UU.includes("hyper")
+           function Fs(ss, ds, xs) {
+             return `${ss}|${ds&&ds!==Gs?ds:Gs}|${xs}`
```

#### 562. `bundles/bloxd.io/main.js` (Changed code · before: `L18300` → after: `L14942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L14942) · [Before (L18300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18300)

```diff
-         }, , , , , , (UU, uU, FU) => {
+         }, , , , , , , , (ss, ds, xs) => {
```

#### 563. `bundles/bloxd.io/main.js` (Changed code · before: `L18302` → after: `L14944-L14947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14944-L14947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L14944-L14947) · [Before (L18302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18302)

```diff
-             d: () => tU
+             b: () => Ys,
+             f: () => fs,
+             g: () => Gs,
+             k: () => Bs
```

#### 564. `bundles/bloxd.io/main.js` (Changed code · before: `L18304-L18322` → after: `L14949-L14955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14949-L14955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L14949-L14955) · [Before (L18304-L18322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18304-L18322)

```diff
-           class tU {
-             constructor(UU, uU) {
-               this.keyToValueTable = UU, this.valueToKeyTable = void 0;
-               const FU = {};
-               for (const tU in this.keyToValueTable) {
-                 const UU = this.keyToValueTable[tU];
-                 if (void 0 !== FU[UU]) throw new Error(`Duplicate value found in bi-directional table: ${String(UU)}`);
-                 FU[UU] = "string" === uU ? tU : Number(tU)
-               }
-               this.valueToKeyTable = FU
-             }
-             get(UU) {
-               return this.keyToValueTable[UU]
-             }
-             reverseGet(UU) {
-               return this.valueToKeyTable[UU]
- ... (3 more removed lines; see GitHub link above)
+           const fs = "playerSchematic",
+             Bs = "classic_worlds",
+             Gs = "classic";
+           let Ys = function(ss) {
+             return ss[ss.STANDARD = 0] = "STANDARD", ss[ss.DISCORD_GUILD = 1] = "DISCORD_GUILD", ss[ss.DISCORD_DM = 2] = "DISCORD_DM", ss
+           }({})
+         }, , , , , , , , (ss, ds, xs) => {
```

#### 565. `bundles/bloxd.io/main.js` (Changed code · before: `L18327-L18329` → after: `L14958-L14961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14958-L14961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L14958-L14961) · [Before (L18327-L18329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18327-L18329)

```diff
-             e: () => AU,
-             i: () => WU,
-             k: () => dU,
+             f: () => ws,
+             j: () => qs,
+             l: () => Xs,
+             n: () => rs,
```

#### 566. `bundles/bloxd.io/main.js` (Changed code · before: `L18331-L18333` → after: `L14963-L14964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14963-L14964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L14963-L14964) · [Before (L18331-L18333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18331-L18333)

```diff
-             r: () => NU,
-             v: () => gU,
-             y: () => nU
+             s: () => Bs,
+             t: () => Gs
```

#### 567. `bundles/bloxd.io/main.js` (Changed code · before: `L18335-L18336` → after: `L14966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L14966) · [Before (L18335-L18336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18335-L18336)

```diff
-           const tU = ["developer", "admin", "super", "hyper", "youtuber", "creatorLevel1", "creatorLevel2", "creatorLevel3"],
-             aU = ["creatorLevel1", "creatorLevel2", "creatorLevel3"];
+           const fs = /^[1-9][0-9]{0,15}$/;
```

#### 568. `bundles/bloxd.io/main.js` (Changed code · before: `L18339` → after: `L14969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L14969) · [Before (L18339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18339)

```diff
-             return aU.includes(UU)
+             return fs.test(ss)
```

#### 569. `bundles/bloxd.io/main.js` (Changed code · before: `L18341` → after: `L14971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L14971) · [Before (L18341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18341)

```diff
-           const pU = new Set(["developer", "youtuber", ...aU]);
+           const Gs = 2;
```

#### 570. `bundles/bloxd.io/main.js` (Changed code · before: `L18344` → after: `L14974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L14974) · [Before (L18344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18344)

```diff
-             return UU.some((UU => pU.has(UU)))
+             return ss.normalize("NFC").replace(/\[[^\]]*\]/g, " ").split(/[\s_-]+/u).map((ss => ss.replace(/[^\p{L}\p{M}\p{N}]/gu, ""))).filter((ss => ss.length > 0)).join("-")
```

#### 571. `bundles/bloxd.io/main.js` (Changed code · before: `L18346-L18523` → after: `L14976-L15017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14976-L15017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L14976-L15017) · [Before (L18346-L18523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18346-L18523)

```diff
-           const NU = "hyper-rank-logo",
-             dU = {
-               developer: {
-                 icon: "wrench",
-                 mainRGB: "#a4a4a4",
-                 bracketRGB: "#cef3ff",
-                 chatTag: [{
-                   str: "Dev",
-                   strRGB: "#cef3ff"
-                 }],
-                 nameTag: {
-                   iconShadowRGB: "#838383"
-                 },
-                 visible: !0
-               },
-               admin: {
- ... (162 more removed lines; see GitHub link above)
+ 
+           function Xs(ss) {
+             const ds = Ys(ss);
+             return ds.length >= Gs ? ds : null
+           }
+ 
+           function rs(ss, ds, xs) {
+             return xs ? `/${ss}/${ds}/${encodeURIComponent(xs)}` : `/${ss}/${ds}`
+           }
+ 
+           function Es(ss, ds, xs) {
+             return ds === xs.urlId && ss !== xs.path ? xs.path : null
+           }
+ 
+           function qs(ss) {
+             var ds;
+ ... (26 more added lines; see GitHub link above)
```

#### 572. `bundles/bloxd.io/main.js` (Changed code · before: `L18525` → after: `L15019-L15025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15019-L15025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15019-L15025) · [Before (L18525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18525)

```diff
-             B: () => oU,
+             C: () => Bs,
+             F: () => Os,
+             H: () => Fs,
+             K: () => is,
+             O: () => Vs,
+             P: () => Es,
+             Q: () => Ys,
```

#### 573. `bundles/bloxd.io/main.js` (Changed code · before: `L18528` → after: `L15028-L15030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15028-L15030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15028-L15030) · [Before (L18528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18528)

```diff
-             k: () => AU,
+             i: () => ws,
+             j: () => Ls,
+             m: () => qs,
```

#### 574. `bundles/bloxd.io/main.js` (Changed code · before: `L18534` → after: `L15034-L15035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15034-L15035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15034-L15035) · [Before (L18534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18534)

```diff
-             y: () => aU
+             w: () => ps,
+             z: () => fs
```

#### 575. `bundles/bloxd.io/main.js` (Changed code · before: `L18536-L18545` → after: `L15037-L15085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15037-L15085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15037-L15085) · [Before (L18536-L18545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18536-L18545)

```diff
-           const tU = ["Iron Goofy Golem", "Gold Goofy Golem", "Diamond Goofy Golem", "Moonstone Goofy Golem"],
-             aU = ["Pig", "Cow", "Sheep", "Horse", "Camel", ...tU],
-             gU = ["Deer"],
-             pU = ["Bear", "Stag", "Gold Watermelon Stag", "Gorilla"],
-             nU = ["Cave Golem", "Draugr Zombie", "Draugr Skeleton", "Frost Golem", "Frost Zombie", "Frost Skeleton", "Draugr Knight", "Draugr Huntress", "Magma Golem", "Draugr Warper", "Frost Wraith", "Draugr Reaver", "Stalker", "Crone", "Iron Guardian", "Gold Guardian", "Diamond … [truncated]
-             NU = [...aU, ...gU, "Slime", "Wolf", "Wildcat", "Spirit Golem", "Spirit Wolf", "Spirit Bear", "Spirit Stag", "Spirit Gorilla", ...pU, ...nU],
-             dU = [...NU, "NPC", "67", "Bobino Musculino", "Capitano Explovissimo", "Desert Fennec", "Armour Collector", "Furnace Knight", "Lil Knight", "Glass Gremlin", "Glass Bro", "Lord Vulcan", "Zombie", "Skeleton", "Mummy", "Scorpion", "Vulcanite", "Evil Tome", "Magma Toad"],
-             AU = ["Gold Watermelon Stag", ...tU],
-             oU = (new Set(nU), new Set([...nU, ...pU])),
-             WU = ["default", "flaking", "patchy", "shedding", "bare", "stone"],
+           const fs = "engineFishingWaitingFish",
+             Bs = "engineFurnaceSmoke";
+           let Gs = function(ss) {
+             return ss[ss.CANT_WALK_THROUGH = 0] = "CANT_WALK_THROUGH", ss[ss.CAN_WALK_THROUGH = 1] = "CAN_WALK_THROUGH", ss[ss.DEFAULT_WALK_THROUGH = 2] = "DEFAULT_WALK_THROUGH", ss
+           }({});
+ 
+           function Ys(ss) {
+             return Array.from({
+               length: 10
+             }, ((ds, xs) => {
+               var fs;
+               return null !== (fs = null === ss || void 0 === ss ? void 0 : ss[xs]) && void 0 !== fs ? fs : ""
+             }))
+           }
+           let Xs = function(ss) {
+             return ss[ss.TouchDownLong = 0] = "TouchDownLong", ss[ss.TouchShort = 1] = "TouchShort", ss[ss.DownFirePrimary = 2] = "DownFirePrimary", ss[ss.UpFirePrimary = 3] = "UpFirePrimary", ss[ss.DownFireSecondary = 4] = "DownFireSecondary", ss[ss.UpFireSecondary = 5] = "UpFir … [truncated]
+ ... (33 more added lines; see GitHub link above)
```

#### 576. `bundles/bloxd.io/main.js` (Changed code · before: `L18547-L18605` → after: `L15087-L15089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15087-L15089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15087-L15089) · [Before (L18547-L18605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18547-L18605)

```diff
-               Pig: ["default"],
-               Cow: ["default", "cream"],
-               Sheep: ["default", "black", "red", "orange", "pink", "purple", "yellow", "blue", "brown", "cyan", "gray", "green", "lightBlue", "lightGray", "lime", "magenta"],
-               Horse: ["default", "black", "brown", "cream"],
-               Camel: ["default", "brown"],
-               Slime: ["default"],
-               "Cave Golem": ["default", "iron", "corrupted"],
-               "Draugr Zombie": ["default", "longHairChestplate", "longHairClothed", "shortHairClothed", "flower", "flower2", "mushroom", "vine", "vine2", "corrupted", "corrupted2"],
-               "Draugr Skeleton": ["default"],
-               "Frost Golem": ["default"],
-               "Frost Zombie": ["default", "longHairChestplate", "shortHairClothed"],
-               "Frost Skeleton": ["default"],
-               "Draugr Knight": ["default"],
-               Wolf: ["default", "white", "brown", "grey", "spectral"],
-               Bear: ["default"],
-               Deer: ["default"],
- ... (43 more removed lines; see GitHub link above)
+               get passive() {
+                 return !0
+               }
```

#### 577. `bundles/bloxd.io/main.js` (Changed code · before: `L18607-L18625` → after: `L15091-L15105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15091-L15105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15091-L15105) · [Before (L18607-L18625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18607-L18625)

```diff
-             xU = ["variation", "name", "heldItemName", "heldItemEnchantmentTier", "ownerDbId", "metaInfo"],
-             LU = "skyblockHeldBoss",
-             eU = ["idle", "disabled", "idleBeforeTurning", "turning", "idleBeforeWalking", "walking", "runningAway", "chasing", "turningBeforeCharging", "charging", "following", "watching", "walkingToPosition", "runningToPosition"],
-             bU = (Object.fromEntries(eU.map(((UU, uU) => [UU, uU]))), {
-               "Cave Golem": ["iron", "corrupted"],
-               "Draugr Zombie": ["flower", "flower2", "mushroom", "vine", "vine2", "corrupted", "corrupted2"],
-               "Frost Wraith": ["tattered", "frostKing", "accursed"],
-               "Tiki Terror": ["titan", "tormentor", "tyrant"],
-               Sheep: ["black", "red", "orange", "pink", "purple", "yellow", "blue", "brown", "cyan", "gray", "green", "lightBlue", "lightGray", "lime", "magenta"]
-             });
-           Object.fromEntries(dU.map((UU => {
-             const uU = new Set(KU[UU]),
-               FU = bU[UU];
-             if (FU)
-               for (const tU of FU) uU.delete(tU);
-             if (0 === uU.size) throw new Error(`No visible variations for mob type: ${UU}.`);
- ... (3 more removed lines; see GitHub link above)
+             Ys = function() {};
+           fs.addEventListener && fs.addEventListener("p", Ys, Gs), fs.removeEventListener && fs.removeEventListener("p", Ys, !1);
+           var Xs = "ontouchstart" in fs,
+             rs = Xs || "TouchEvent" in fs && Bs("(any-pointer: coarse)").matches,
+             Es = (fs.navigator.maxTouchPoints || 0) > 0 || rs,
+             qs = fs.navigator.userAgent || "",
+             Ns = Bs("(pointer: coarse)").matches && /iPad|Macintosh/.test(qs) && Math.min(fs.screen.width || 0, fs.screen.height || 0) >= 768,
+             Ks = (Bs("(pointer: coarse)").matches || !Bs("(pointer: fine)").matches && Xs) && !/Windows.*Firefox/.test(qs),
+             ws = Bs("(any-pointer: fine)").matches || Bs("(any-hover: hover)").matches || Ns || !Xs,
+             Ls = !Es || !ws && Ks ? Es ? "touchOnly" : "mouseOnly" : "hybrid";
+ 
+           function Vs() {
+             return Ls
+           }
+         }, , , (ss, ds, xs) => {
```

#### 578. `bundles/bloxd.io/main.js` (Changed code · before: `L18631-L18634` → after: `L15115-L15117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15115-L15117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15115-L15117) · [Before (L18631-L18634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18631-L18634)

```diff
-             Q: () => NU,
-             T: () => sU,
-             U: () => eU,
-             X: () => GU,
+             P: () => Os,
+             S: () => is,
+             V: () => Ls,
```

#### 579. `bundles/bloxd.io/main.js` (Changed code · before: `L18643-L18644` → after: `L15124-L15126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15124-L15126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15124-L15126) · [Before (L18643-L18644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18643-L18644)

```diff
-             s: () => pU,
-             z: () => KU
+             t: () => Ks,
+             u: () => Ns,
+             y: () => ws
```

#### 580. `bundles/bloxd.io/main.js` (Changed code · before: `L18646-L18650` → after: `L15128-L15130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15128-L15130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15128-L15130) · [Before (L18646-L18650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18646-L18650)

```diff
-           var tU = FU(726);
-           const aU = 36,
-             gU = 10,
-             pU = 51,
-             nU = 46;
+           var fs = xs(125),
+             Bs = xs.n(fs),
+             Gs = xs(793);
```

#### 581. `bundles/bloxd.io/main.js` (Changed code · before: `L18653` → after: `L15133-L15134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15133-L15134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15133-L15134) · [Before (L18653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18653)

```diff
-             return void 0 === UU || null === UU
+             var ds;
+             return !1 === (null === (ds = ss.features) || void 0 === ds ? void 0 : ds.has("shader-f16")) && Xs(ss)
```

#### 582. `bundles/bloxd.io/main.js` (Changed code · before: `L18660` → after: `L15138-L15145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15138-L15145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15138-L15145) · [Before (L18660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18660)

```diff
-             return UU >> AU
+             var ds;
+             if ("intel" !== (null === (ds = ss.info) || void 0 === ds ? void 0 : ds.vendor) || "gen-9" !== ss.info.architecture) return !1;
+             const xs = Bs().getParser(navigator.userAgent);
+             return "windows" === xs.getOSName(!0) && "Blink" === xs.getEngineName()
+           }
+ 
+           function rs(ss, ds) {
+             return "chrome_os" === ds && "intel" === ss.vendor && "gen-11" === ss.architecture
```

#### 583. `bundles/bloxd.io/main.js` (Changed code · before: `L18664` → after: `L15150-L15152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15150-L15152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15150-L15152) · [Before (L18664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18664)

```diff
-             return UU << AU
+             var ds, xs;
+             let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (ds = null === (xs = globalThis.navigator) || void 0 === xs ? void 0 : xs.userAgent) && void 0 !== ds ? ds : "";
+             return "intel" === ss.vendor && "gen-12lp" === ss.architecture && fs.includes("Windows")
```

#### 584. `bundles/bloxd.io/main.js` (Changed code · before: `L18668` → after: `L15156-L15162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15156-L15162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15156-L15162) · [Before (L18668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18668)

```diff
-             return [UU[0] >> AU, UU[1] >> AU, UU[2] >> AU]
+             var ds, xs;
+             let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (ds = null === (xs = globalThis.navigator) || void 0 === xs ? void 0 : xs.userAgent) && void 0 !== ds ? ds : "";
+             return "qualcomm" === ss.vendor && !fs.includes("Windows")
+           }
+ 
+           function Ks(ss, ds) {
+             return "android" === ds && !ss.vendor && !ss.architecture
```

#### 585. `bundles/bloxd.io/main.js` (Changed code · before: `L18672` → after: `L15166-L15221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15166-L15221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15166-L15221) · [Before (L18672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18672)

```diff
-             return UU & oU
+             var ds, xs;
+             let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (ds = null === (xs = globalThis.navigator) || void 0 === xs ? void 0 : xs.userAgent) && void 0 !== ds ? ds : "";
+             return "qualcomm" === ss.vendor && "adreno-7xx" === ss.architecture && fs.includes("Windows")
+           }
+           const Ls = "webGpuOldIntelDriver",
+             Vs = "liteFellBack",
+             Fs = "webGpuChromeOsGen11",
+             is = "webGpuIntelGen9",
+             Os = "webGpuGpuClassWebGl",
+             ps = "webGpuWasmArmWebGl",
+             us = "webGlHoldbackSpared",
+             gs = "webGpuRestoreLost",
+             es = "ChromeOS Intel gen-11 GPU, whose WebGPU can flash",
+             Rs = "Intel driver too old for Lite (no shader-f16)"
+         }, , (ss, ds, xs) => {
+           xs.d(ds, {
+ ... (40 more added lines; see GitHub link above)
```

#### 586. `bundles/bloxd.io/main.js` (Changed code · before: `L18674-L18677` → after: `L15223-L15224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15223-L15224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15223-L15224) · [Before (L18674-L18677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18674-L18677)

```diff
- 
-           function eU(UU) {
-             return UU[0] < 0 || UU[1] < 0 || UU[2] < 0 || UU[0] >= dU || UU[1] >= dU || UU[2] >= dU ? [(uU = UU)[0] & oU, uU[1] & oU, uU[2] & oU] : UU;
-             var uU
+           async function Gs(ss) {
+             void 0 === ss.info && void 0 !== ss.requestAdapterInfo && (ss.info = await ss.requestAdapterInfo())
```

#### 587. `bundles/bloxd.io/main.js` (Changed code · before: `L18681-L18685` → after: `L15228-L15232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15228-L15232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15228-L15232) · [Before (L18681-L18685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18681-L18685)

```diff
-             return `${WU(UU[0])}|${WU(UU[1])}|${WU(UU[2])}`
-           }
- 
-           function qU(UU, uU, FU) {
-             return [0 | Math.floor(UU / dU), 0 | Math.floor(uU / dU), 0 | Math.floor(FU / dU)]
+             var ds, xs, fs, Bs;
+             return {
+               vendor: null !== (ds = null === (xs = ss.info) || void 0 === xs ? void 0 : xs.vendor) && void 0 !== ds ? ds : "",
+               architecture: null !== (fs = null === (Bs = ss.info) || void 0 === Bs ? void 0 : Bs.architecture) && void 0 !== fs ? fs : ""
+             }
```

#### 588. `bundles/bloxd.io/main.js` (Changed code · before: `L18689` → after: `L15236-L15237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15236-L15237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15236-L15237) · [Before (L18689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18689)

```diff
-             return JSON.stringify(UU)
+             var ds, xs, fs, Bs;
+             return /swiftshader/i.test(`${null!==(ds=null===(xs=ss.info)||void 0===xs?void 0:xs.vendor)&&void 0!==ds?ds:""} ${null!==(fs=null===(Bs=ss.info)||void 0===Bs?void 0:Bs.architecture)&&void 0!==fs?fs:""}`)
```

#### 589. `bundles/bloxd.io/main.js` (Changed code · before: `L18694` → after: `L15241-L15242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15241-L15242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15241-L15242) · [Before (L18694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18694)

```diff
-             return UU === vU ? vU : UU
+             var ds, xs, fs;
+             return null !== (ds = null !== (xs = null === (fs = ss.info) || void 0 === fs ? void 0 : fs.isFallbackAdapter) && void 0 !== xs ? xs : ss.isFallbackAdapter) && void 0 !== ds && ds
```

#### 590. `bundles/bloxd.io/main.js` (Changed code · before: `L18698-L18702` → after: `L15245-L15246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15245-L15246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15245-L15246) · [Before (L18698-L18702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18698-L18702)

```diff
-             return new Promise((uU => {
-               setTimeout((() => {
-                 uU()
-               }), UU)
-             }))
+             const ds = await Bs(ss);
+             return "string" === typeof ds ? null : ds.adapter
```

#### 591. `bundles/bloxd.io/main.js` (Changed code · before: `L18704-L18709` → after: `L15248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15248) · [Before (L18704-L18709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18704-L18709)

```diff
-         }, , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             c: () => tU
-           });
-           const tU = 881
-         }, , , , , , , , , (UU, uU, FU) => {
+         }, , , , , , , , (ss, ds, xs) => {
```

#### 592. `bundles/bloxd.io/main.js` (Changed code · before: `L18712` → after: `L15254-L15262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15254-L15262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15254-L15262) · [Before (L18712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18712)

```diff
-             e: () => oU
+             f: () => Rs,
+             i: () => gs,
+             m: () => us,
+             o: () => Os,
+             q: () => Es,
+             u: () => Ns,
+             v: () => qs,
+             x: () => ps,
+             z: () => rs
```

#### 593. `bundles/bloxd.io/main.js` (Changed code · before: `L18714-L18720` → after: `L15264-L15267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15264-L15267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15264-L15267) · [Before (L18714-L18720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18714-L18720)

```diff
-           var tU = FU(229),
-             aU = FU(380),
-             gU = FU(371),
-             pU = FU(318),
-             nU = FU(34),
-             NU = FU(359),
-             dU = FU(741);
+           let fs = null,
+             Bs = !1,
+             Gs = null,
+             Ys = !1;
```

#### 594. `bundles/bloxd.io/main.js` (Changed code · before: `L18723-L18724` → after: `L15270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15270) · [Before (L18723-L18724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18723-L18724)

```diff
-             const UU = (0, pU.b)();
-             return "not_ios" === UU ? null : UU
+             "hidden" === document.visibilityState && (Ys = !1, document.removeEventListener("visibilitychange", Xs))
```

#### 595. `bundles/bloxd.io/main.js` (Changed code · before: `L18728-L18741` → after: `L15274-L15305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15274-L15305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15274-L15305) · [Before (L18728-L18741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18728-L18741)

```diff
-             const UU = AU();
-             if (null === UU) return null;
-             const uU = (0, NU.x)();
-             if (null === uU) return null;
-             const {
-               reason: FU,
-               message: tU,
-               causeSent: aU,
-               ...gU
-             } = uU;
-             return {
-               device: UU,
-               loss: gU
-             }
+             return Bs = !0, fs ??= function() {
+               let ss = null,
+                 ds = !1;
+               try {
+                 var xs, fs;
+                 let Bs = bs({
+                   failIfMajorPerformanceCaveat: !0
+                 });
+                 if (Bs || (Bs = bs({}), ds = null !== Bs), !Bs) return null;
+                 ss = Bs.gl, Gs = Bs.webGl2, "webgl2" === Bs.contextName && "visible" === document.visibilityState && "function" === typeof document.addEventListener && (Ys = !0, document.addEventListener("visibilitychange", Xs));
+                 const rs = ss.getExtension("WEBGL_debug_renderer_info"),
+                   Es = {
+                     vendor: null !== (xs = ss.getParameter(null !== (fs = null === rs || void 0 === rs ? void 0 : rs.UNMASKED_VENDOR_WEBGL) && void 0 !== fs ? fs : ss.VENDOR)) && void 0 !== xs ? xs : "",
+                     renderer: rs ? String(ss.getParameter(rs.UNMASKED_RENDERER_WEBGL)) : "",
+                     majorPerformanceCaveat: ds
+                   };
+ ... (16 more added lines; see GitHub link above)
```

#### 596. `bundles/bloxd.io/main.js` (Changed code · before: `L18744-L18754` → after: `L15308-L15309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15308-L15309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15308-L15309) · [Before (L18744-L18754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18744-L18754)

```diff
-           function WU(UU) {
-             const uU = AU();
-             if (null === uU) return !1;
-             const FU = (0, tU.b)(UU, (0, aU.n)(uU, (0, NU.j)())),
-               pU = (0, NU.x)();
-             return !(void 0 === FU || null !== pU && pU.at >= FU.at) && (null === pU || !0 === pU.causeSent || void 0 === pU.reason && void 0 === pU.message || (0, dU.e)({
-               reason: pU.reason,
-               message: pU.message,
-               browser: pU.browser,
-               at: pU.at
-             }), nU.g.setItem(gU.wc, FU), !0)
+           function Es() {
+             return Ys
```

#### 597. `bundles/bloxd.io/main.js` (Changed code · before: `L18769-L18771` → after: `L15312-L15313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15312-L15313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15312-L15313) · [Before (L18769-L18771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18769-L18771)

```diff
-           function NU(UU) {
-             const uU = gU.g.getItem(nU);
-             ("number" !== typeof(null === uU || void 0 === uU ? void 0 : uU.at) || uU.browser !== UU.browser || uU.at <= UU.at) && gU.g.setItem(nU, UU)
+           function qs() {
+             return Bs ? fs : void 0
```

#### 598. `bundles/bloxd.io/main.js` (Changed code · before: `L18774-L18778` → after: `L15316-L15327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15316-L15327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15316-L15327) · [Before (L18774-L18778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18774-L18778)

```diff
-           function dU(UU) {
-             void 0 === UU.reason && void 0 === UU.message || NU({
-               ...UU,
-               browser: (0, pU.j)(),
-               at: Date.now()
+           function Ns() {
+             return Gs
+           }
+           let Ks = null,
+             ws = null,
+             Ls = !1,
+             Vs = null;
+ 
+           function Fs(ss, ds) {
+             "" !== ds && (Ks ??= {
+               vendor: ss,
+               renderer: ds
```

#### 599. `bundles/bloxd.io/main.js` (Changed code · before: `L18789-L18790` → after: `L15331-L15335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15331-L15335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15331-L15335) · [Before (L18789-L18790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18789-L18790)

```diff
-           function oU() {
-             return AU
+           function is(ss, ds, xs) {
+             null !== ws || "" === ss && "" === ds || (ws = {
+               vendor: ss,
+               architecture: ds
+             }, Ls = xs)
```

#### 600. `bundles/bloxd.io/main.js` (Changed code · before: `L18794-L18820` → after: `L15339-L15340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15339-L15340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15339-L15340) · [Before (L18794-L18820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18794-L18820)

```diff
-             const UU = (0, pU.x)(),
-               uU = null === UU || !0 === UU.causeSent || void 0 === UU.reason && void 0 === UU.message ? null : UU;
-             null !== uU && gU.g.setItem(tU.wc, {
-               ...uU,
-               causeSent: !0
-             });
-             const FU = function() {
-               const UU = gU.g.getItem(nU);
-               if (null === UU) return null;
-               gU.g.removeItem(nU);
-               const uU = UU;
-               if ("object" !== typeof UU || uU.browser !== (0, pU.j)() || "number" !== typeof uU.at) return null;
-               return Date.now() - uU.at < aU.h ? uU : null
-             }();
-             return null !== FU && (null === uU || FU.at > uU.at) ? {
-               reason: FU.reason,
- ... (11 more removed lines; see GitHub link above)
+             var ss;
+             return Bs && null !== (ss = fs) && void 0 !== ss && ss.renderer ? fs : Ks
```

#### 601. `bundles/bloxd.io/main.js` (Changed code · before: `L18850-L18851` → after: `L15343-L15344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15343-L15344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15343-L15344) · [Before (L18850-L18851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18850-L18851)

```diff
-           function CU(UU, uU) {
-             return UU === (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "webgl_default") && !uU
+           function ps() {
+             return Ks
```

#### 602. `bundles/bloxd.io/main.js` (Changed code · before: `L18861-L18871` → after: `L15348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15348) · [Before (L18861-L18871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18861-L18871)

```diff
-             try {
-               return "undefined" !== typeof navigator && function(UU, uU, FU, tU) {
-                 if ("ios" !== UU) return !1;
-                 if ((0, AU.c)(UU, uU, FU, tU)) return !0;
-                 if (FU) return !0;
-                 const aU = (0, gU.f)(uU);
-                 return !(null !== aU && aU >= dU.c) || aU >= hU
-               }((0, NU.getOperatingSystem)(), navigator.userAgent, (0, AU.m)(), KU.d)
-             } catch {
-               return !1
-             }
+             return ws
```

#### 603. `bundles/bloxd.io/main.js` (Changed code · before: `L18875-L18878` → after: `L15352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15352) · [Before (L18875-L18878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18875-L18878)

```diff
-             return "gpu" in navigator ? function(UU, uU, FU) {
-               var tU;
-               return FU ? null : "ipad" !== uU && "ipad_m" !== uU ? (0, gU.f)(UU) : null !== (tU = (0, dU.g)(UU)) && void 0 !== tU ? tU : 27
-             }(navigator.userAgent, (0, WU.b)(), (0, AU.m)()) : null
+             return Ls
```

#### 604. `bundles/bloxd.io/main.js` (Changed code · before: `L18882-L18883` → after: `L15356-L15357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15356-L15357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15356-L15357) · [Before (L18882-L18883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18882-L18883)

```diff
-             const uU = nU.d.safari26_lite_v1;
-             return CU(uU, qU) || !aU._.includes(UU) && CU(uU, qU, "iphone_lite_default") || !qU && aU.bb.includes(UU)
+             var ds, xs;
+             Vs ??= null !== (ds = null === (xs = ss.getSupportedExtensions()) || void 0 === xs ? void 0 : xs.includes("KHR_parallel_shader_compile")) && void 0 !== ds ? ds : null
```

#### 605. `bundles/bloxd.io/main.js` (Changed code · before: `L18886-L18887` → after: `L15360-L15361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15360-L15361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15360-L15361) · [Before (L18886-L18887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18886-L18887)

```diff
-           function zU(UU) {
-             return aU.db.includes(UU) && CU(nU.d.safari27_lite_v1, qU)
+           function Rs() {
+             return Vs
```

#### 606. `bundles/bloxd.io/main.js` (Changed code · before: `L18891-L18892` → after: `L15366-L15375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15366-L15375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15366-L15375) · [Before (L18891-L18892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18891-L18892)

```diff
-             const uU = !0 === UU ? "webgl_default" : UU;
-             return "string" === typeof uU && (CU(nU.d.gpu_class_webgl_v1, qU, uU) || !qU && EU())
+             const ds = document.createElement("canvas");
+             for (const xs of ["webgl2", "experimental-webgl2", "webgl", "experimental-webgl"]) {
+               const fs = ds.getContext(xs, ss);
+               if (fs) return {
+                 gl: fs,
+                 contextName: xs,
+                 webGl2: xs.endsWith("webgl2")
+               }
+             }
+             return null
```

#### 607. `bundles/bloxd.io/main.js` (Changed code · before: `L18894-L18897` → after: `L15377-L15392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15377-L15392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15377-L15392) · [Before (L18894-L18897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18894-L18897)

```diff
-         }, , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             c: () => nU,
-             f: () => NU
+         }, , (ss, ds, xs) => {
+           xs.r(ds), xs.d(ds, {
+             enabledSites: () => Ks,
+             enabledSubsites: () => ws,
+             getParentUrl: () => Xs,
+             is99NightsCrazyGamesBundle: () => es,
+             isDebugFrontendUrl: () => Es,
+             isDiscordClient: () => gs,
+             isFirebaseEnabled: () => Rs,
+             isIframed: () => us,
+             siteUsed: () => Os,
+             siteUsedData: () => qs,
+             siteUsedSearchParamKey: () => Ls,
+             subsiteUsed: () => ps,
+             subsiteUsedData: () => Ns,
+             subsiteUsedSearchParamKey: () => Vs
```

#### 608. `bundles/bloxd.io/main.js` (Changed code · before: `L18899-L18902` → after: `L15394-L15397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15394-L15397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15394-L15397) · [Before (L18899-L18902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18899-L18902)

```diff
-           var tU = FU(209),
-             aU = FU(105),
-             gU = FU.n(aU);
-           const pU = new Set(["Safari", "Chrome", "Firefox", "Microsoft Edge"]);
+           var fs = xs(724),
+             Bs = xs(31),
+             Gs = xs(131),
+             Ys = xs(809);
```

#### 609. `bundles/bloxd.io/main.js` (Changed code · before: `L18904-L18913` → after: `L15399-L15400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15399-L15400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15399-L15400) · [Before (L18904-L18913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18904-L18913)

```diff
-           function nU(UU, uU, FU) {
-             if (null !== FU) {
-               const UU = `ios_app_${parseInt(FU,10)}`;
-               if (tU.k.test(UU)) return UU;
-               console.warn("The iOS app passed an iOS version with no major browser_major takes", FU)
-             }
-             if (!pU.has(UU)) return null;
-             if (!uU) return "Safari" === UU ? "webview" : null;
-             const aU = uU.split(".")[0];
-             return tU.k.test(aU) ? aU : null
+           function Xs() {
+             return Gs.currentUrl.hasSearchParam("referrer") ? Gs.currentUrl.getSearchParam("referrer") : window.location !== window.parent.location && document.referrer && "" !== document.referrer ? document.referrer : document.location.href
```

#### 610. `bundles/bloxd.io/main.js` (Changed code · before: `L18917-L18920` → after: `L15405-L15413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15405-L15413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15405-L15413) · [Before (L18917-L18920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18917-L18920)

```diff
-             const uU = gU().getParser(UU);
-             if ("Safari" !== uU.getBrowserName()) return null;
-             const FU = nU("Safari", uU.getBrowserVersion(), null);
-             return null === FU || "webview" === FU ? null : parseInt(FU, 10)
+             try {
+               const {
+                 protocol: ds,
+                 hostname: xs
+               } = new URL(ss);
+               return "https:" === ds && rs.test(xs)
+             } catch {
+               return !1
+             }
```

#### 611. `bundles/bloxd.io/main.js` (Changed code · before: `L18922-L18943` → after: `L15415-L15582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15415-L15582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15415-L15582) · [Before (L18922-L18943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18922-L18943)

```diff
-         }, , , , , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             b: () => GU,
-             c: () => JU,
-             d: () => ZU,
-             g: () => jU,
-             k: () => sU,
-             m: () => SU,
-             q: () => XU,
-             t: () => fU,
-             x: () => RU,
-             z: () => lU,
-             B: () => MU,
-             F: () => TU,
-             H: () => OU
-           });
- ... (6 more removed lines; see GitHub link above)
+           const qs = {
+               bloxd: {
+                 enabled: !0,
+                 showPrivacyPolicy: !0,
+                 adConfig: {
+                   playPrerollOnJoin: !0,
+                   showRewardedAds: !0,
+                   canUseBanners: !0,
+                   bannerSupportRules: [],
+                   checkBannerViewability: !0
+                 }
+               },
+               crazygames: {
+                 enabled: !0,
+                 showPrivacyPolicy: !1,
+                 adConfig: {
+ ... (152 more added lines; see GitHub link above)
```

#### 612. `bundles/bloxd.io/main.js` (Changed code · before: `L18945-L18946` → after: `L15584-L15585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15584-L15585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15584-L15585) · [Before (L18945-L18946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18945-L18946)

```diff
-           function dU() {
-             return "ios" === (0, NU.pageOperatingSystem)() && !("popover" in HTMLElement.prototype)
+           function is(ss) {
+             return fs.l.includes(ss) && qs[ss].enabled
```

#### 613. `bundles/bloxd.io/main.js` (Changed code · before: `L18948-L18965` → after: `L15587-L15635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15587-L15635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15587-L15635) · [Before (L18948-L18965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18948-L18965)

```diff
-           var AU = FU(807);
-           var oU = FU(825),
-             WU = FU(761),
-             KU = FU(814),
-             xU = FU(328),
-             LU = FU(820);
-           const eU = "wasmClientBucket";
- 
-           function bU(UU, uU) {
-             var FU;
-             const tU = Number(null !== (FU = (0, aU.m)(UU, eU)) && void 0 !== FU ? FU : NaN);
-             if (Number.isInteger(tU) && tU >= 0 && tU < 100 && !0 !== (null === uU || void 0 === uU ? void 0 : uU.wins)) return tU;
-             const gU = null === uU ? Math.floor(100 * Math.random()) : (pU = uU.id, (0, LU.e)("wasmClientBucket:" + pU) % 100);
-             var pU;
-             if (gU !== tU) try {
-               null === UU || void 0 === UU || UU.setItem(eU, String(gU))
- ... (2 more removed lines; see GitHub link above)
+           const Os = function() {
+               let ss = "bloxd";
+               const ds = (0, Ys.c)();
+               if (null !== ds) {
+                 Gs.currentUrl.removeSearchParam(Ls);
+                 const ss = "ios" === ds.platform ? "mobileIos" : "mobileAndroid";
+                 return Bs.m.setItem(Fs, ss), ss
+               }
+               if (Gs.currentUrl.hasSearchParam(Ls)) {
+                 var xs, fs;
+                 const ss = Gs.currentUrl.getSearchParam(Ls);
+                 Gs.currentUrl.removeSearchParam(Ls);
+                 if (null !== (xs = null === (fs = qs[ss]) || void 0 === fs ? void 0 : fs.enabled) && void 0 !== xs && xs) return is(ss) ? Bs.m.setItem(Fs, ss) : Bs.m.removeItem(Fs), ss;
+                 console.error("Found unsupported siteUsedSearchParamKey, ignoring it:", ss)
+               }
+               const rs = Bs.m.getItem(Fs);
+ ... (33 more added lines; see GitHub link above)
```

#### 614. `bundles/bloxd.io/main.js` (Changed code · before: `L18969-L18971` → after: `L15639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15639) · [Before (L18969-L18971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18969-L18971)

```diff
-             var UU;
-             const uU = null !== (UU = (0, KU.j)()) && void 0 !== UU ? UU : (0, oU.f)((0, WU.h)(), (0, WU.h)(), (0, WU.h)());
-             return (0, KU.o)(uU), uU
+             return "crazygames" === Os && "crazyGamesNinetyNineNightsBundle" === ps
```

#### 615. `bundles/bloxd.io/main.js` (Changed code · before: `L18974-L18992` → after: `L15642-L15643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15642-L15643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15642-L15643) · [Before (L18974-L18992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18974-L18992)

```diff
-           function CU(UU, uU) {
-             const FU = (0, KU.k)(UU);
-             if (null !== FU) return {
-               id: FU,
-               wins: uU
-             };
-             if (!uU || function(UU) {
-                 var uU;
-                 const FU = Number(null !== (uU = (0, aU.m)(UU, eU)) && void 0 !== uU ? uU : NaN);
-                 return Number.isInteger(FU) && FU >= 0 && FU < 100
-               }(UU)) return null;
-             try {
-               return {
-                 id: qU(),
-                 wins: !1
-               }
- ... (3 more removed lines; see GitHub link above)
+           function Rs() {
+             return !gs()
```

#### 616. `bundles/bloxd.io/main.js` (Changed code · before: `L18994-L19000` → after: `L15645-L15653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15645-L15653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15645-L15653) · [Before (L18994-L19000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L18994-L19000)

```diff
-           const vU = 0,
-             iU = {
-               iosWeb: 100,
-               iosWebBefore26: 100,
-               iosApp: 100,
-               androidApp: 100
-             };
+         }, , , , , , (ss, ds, xs) => {
+           xs.d(ds, {
+             c: () => rs,
+             f: () => qs,
+             i: () => Es
+           });
+           var fs = xs(817),
+             Bs = xs(823);
+           let Gs, Ys;
```

#### 617. `bundles/bloxd.io/main.js` (Changed code · before: `L19002-L19003` → after: `L15655-L15674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15655-L15674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15655-L15674) · [Before (L19002-L19003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19002-L19003)

```diff
-           function sU(UU, uU, FU, tU) {
-             return "mobileIos" === FU ? "iosApp" : "mobileAndroid" === FU ? "androidApp" : /iPad|iPhone|iPod/.test(UU) || "MacIntel" === UU && uU > 1 ? tU ? "iosWeb" : "iosWebBefore26" : null
+           function Xs() {
+             var ss, ds;
+             const xs = null === (ss = window.ReactNativeWebView) || void 0 === ss || null === (ds = ss.injectedObjectJson) || void 0 === ds ? void 0 : ds.call(ss),
+               Gs = "string" === typeof xs ? function(ss) {
+                 let ds;
+                 try {
+                   ds = JSON.parse(ss)
+                 } catch (Gs) {
+                   return console.warn("App bridge: the app's injected object isn't JSON:", Gs), null
+                 }
+                 if ("object" !== typeof ds || null === ds || !Object.prototype.hasOwnProperty.call(ds, Bs.d)) return null;
+                 const xs = Bs.i.safeParse(ds[Bs.d]);
+                 return xs.success ? xs.data : (console.warn(`App bridge: the app's injected hello is invalid: ${fs.K(xs.error)}`), null)
+               }(xs) : null;
+             if (null === Gs) return null;
+             const {
+ ... (4 more added lines; see GitHub link above)
```

#### 618. `bundles/bloxd.io/main.js` (Changed code · before: `L19014-L19015` → after: `L15677-L15678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15677-L15678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15677-L15678) · [Before (L19014-L19015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19014-L19015)

```diff
-           function SU(UU) {
-             return "number" === typeof UU && Number.isInteger(UU) && UU >= 0 && UU <= 100
+           function rs() {
+             return void 0 === Gs && (Gs = Xs()), Gs
```

#### 619. `bundles/bloxd.io/main.js` (Changed code · before: `L19018-L19020` → after: `L15681-L15684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15681-L15684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15681-L15684) · [Before (L19018-L19020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19018-L19020)

```diff
-           function ZU(UU) {
-             const uU = new URLSearchParams(UU).get("client");
-             return "wasm" === uU || "js" === uU ? uU : null
+           function Es() {
+             rs();
+             const ss = Ys;
+             return Ys = void 0, ss
```

#### 620. `bundles/bloxd.io/main.js` (Changed code · before: `L19023-L19029` → after: `L15687-L15692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15687-L15692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15687-L15692) · [Before (L19023-L19029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19023-L19029)

```diff
-           function jU(UU) {
-             const uU = UU.hostname === GU;
-             return {
-               capped: !uU && null !== UU.surface && UU.bucket >= UU.shareCaps[UU.surface],
-               outsideShare: !uU && UU.bucket >= (FU = UU.share, SU(FU) ? FU : vU)
-             };
-             var FU
+           function qs() {
+             const ss = function(ss) {
+               const ds = /(?:^|\s)BloxdApp\/(\d+)(?=\s|$)/.exec(ss);
+               return null === ds ? null : Number(ds[1])
+             }(navigator.userAgent);
+             return void 0 !== window.ReactNativeWebView && null !== ss && ss >= 2
```

#### 621. `bundles/bloxd.io/main.js` (Changed code · before: `L19032-L19074` → after: `L15725-L15741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15725-L15741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15725-L15741) · [Before (L19032-L19074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19032-L19074)

```diff
-           function QU(UU) {
-             var uU, FU;
-             const tU = UU.addressPicks ? ZU(UU.search) : null;
-             if ("wasm" === tU) return {
-               client: "wasm",
-               reason: "address"
-             };
-             if (!UU.drawn) return {
-               client: "js",
-               reason: "build"
-             };
-             if ("wasm" === ZU(UU.search) && UU.jsClientGpu()) return {
-               client: "wasm",
-               reason: "address"
-             };
-             const aU = UU.hostname === GU,
- ... (27 more removed lines; see GitHub link above)
+           function fs(ss, ds, xs) {
+             function fs(xs, fs) {
+               if (xs._zod || Object.defineProperty(xs, "_zod", {
+                   value: {
+                     def: fs,
+                     constr: Ys,
+                     traits: new Set
+                   },
+                   enumerable: !1
+                 }), xs._zod.traits.has(ss)) return;
+               xs._zod.traits.add(ss), ds(xs, fs);
+               const Bs = Ys.prototype,
+                 Gs = Object.keys(Bs);
+               for (let ss = 0; ss < Gs.length; ss++) {
+                 const ds = Gs[ss];
+                 ds in xs || (xs[ds] = Bs[ds].bind(xs))
+ ... (1 more added lines; see GitHub link above)
```

#### 622. `bundles/bloxd.io/main.js` (Changed code · before: `L19076` → after: `L15743-L15744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15743-L15744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15743-L15744) · [Before (L19076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19076)

```diff
-           }
+             const Bs = xs?.Parent ?? Object;
+             class Gs extends Bs {}
```

#### 623. `bundles/bloxd.io/main.js` (Changed code · before: `L19078-L19083` → after: `L15746-L15750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15746-L15750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15746-L15750) · [Before (L19078-L19083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19078-L19083)

```diff
-           function rU(UU) {
-             const uU = window.__bloxdWasmClientShare;
-             if (SU(uU)) {
-               try {
-                 null === UU || void 0 === UU || UU.setItem(PU, String(uU))
-               } catch {}
+             function Ys(ss) {
+               var ds;
+               const Bs = xs?.Parent ? new Gs : this;
+               fs(Bs, ss), (ds = Bs._zod).deferred ?? (ds.deferred = []);
+               for (const xs of Bs._zod.deferred) xs();
```

#### 624. `bundles/bloxd.io/main.js` (Changed code · before: `L19086-L19087` → after: `L15753-L15761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15753-L15761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15753-L15761) · [Before (L19086-L19087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19086-L19087)

```diff
-             const FU = Number((0, aU.m)(UU, PU) || NaN);
-             return SU(FU) ? FU : uU
+             return Object.defineProperty(Gs, "name", {
+               value: ss
+             }), Object.defineProperty(Ys, "init", {
+               value: fs
+             }), Object.defineProperty(Ys, Symbol.hasInstance, {
+               value: ds => !!(xs?.Parent && ds instanceof xs.Parent) || ds?._zod?.traits?.has(ss)
+             }), Object.defineProperty(Ys, "name", {
+               value: ss
+             }), Ys
```

#### 625. `bundles/bloxd.io/main.js` (Changed code · before: `L19089-L19141` → after: `L15763-L15766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15763-L15766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15763-L15766) · [Before (L19089-L19141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19089-L19141)

```diff
-           const IU = function() {
-             var UU;
-             if ("undefined" === typeof window) return {
-               choice: {
-                 client: "js",
-                 reason: "build"
-               },
-               inputs: null,
-               killsArm: null
-             };
-             const uU = (0, aU.g)(),
-               FU = sU(navigator.platform, navigator.maxTouchPoints, gU.siteUsed, "gpu" in navigator),
-               nU = function(UU, uU) {
-                 return bU(UU, CU(UU, function(UU, uU) {
-                   return uU && ("iosWeb" === UU || "iosWebBefore26" === UU)
-                 }(uU, (0, xU.b)())))
- ... (37 more removed lines; see GitHub link above)
+           Symbol("zod_brand");
+           class Bs extends Error {
+             constructor() {
+               super("Encountered Promise during synchronous parse. Use .parseAsync() instead.")
```

#### 626. `bundles/bloxd.io/main.js` (Changed code · before: `L19143-L19147` → after: `L15768-L15774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15768-L15774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15768-L15774) · [Before (L19143-L19147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19143-L19147)

```diff
-           }();
-           nU.b.noteClient(IU.choice);
-           const kU = "undefined" !== typeof window && (0, aU.q)((0, aU.t)(), EU, Date.now(), zU),
-             BU = "undefined" !== typeof window && "reload" === (0, tU.y)(),
-             MU = BU && kU;
+           }
+           class Gs extends Error {
+             constructor(ss) {
+               super(`Encountered unidirectional transform during encode: ${ss}`), this.name = "ZodEncodeError"
+             }
+           }
+           const Ys = {};
```

#### 627. `bundles/bloxd.io/main.js` (Changed code · before: `L19149-L19158` → after: `L15776-L15777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15776-L15777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15776-L15777) · [Before (L19149-L19158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19149-L19158)

```diff
-           function XU() {
-             const UU = (0, aU.t)(),
-               uU = Date.now();
-             if (kU || (0, aU.q)(UU, EU, uU, zU) || BU && (0, aU.q)((0, aU.g)(), yU, uU, cU)) return !1;
-             if (!(0, aU.n)(EU, uU, zU)) return !1;
-             try {
-               var FU;
-               null === (FU = (0, aU.g)()) || void 0 === FU || FU.setItem(yU, String(uU))
-             } catch {}
-             return !0
+           function Xs(ss) {
+             return ss && Object.assign(Ys, ss), Ys
```

#### 628. `bundles/bloxd.io/main.js` (Changed code · before: `L19165-L19166` → after: `L15780-L15788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15780-L15788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15780-L15788) · [Before (L19165-L19166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19165-L19166)

```diff
-           function TU() {
-             "wasm" === RU.client && "rule" === RU.reason && (0, pU.y)("decline")
+           function rs(ss) {
+             const ds = Object.values(ss).filter((ss => "number" === typeof ss));
+             return Object.entries(ss).filter((ss => {
+               let [xs, fs] = ss;
+               return -1 === ds.indexOf(+xs)
+             })).map((ss => {
+               let [ds, xs] = ss;
+               return xs
+             }))
```

#### 629. `bundles/bloxd.io/main.js` (Changed code · before: `L19228` → after: `L15792-L15795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15792-L15795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15792-L15795) · [Before (L19228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19228)

```diff
-             const FU = rU(UU, uU);
+             return "bigint" === typeof ds ? ds.toString() : ds
+           }
+ 
+           function qs(ss) {
```

#### 630. `bundles/bloxd.io/main.js` (Changed code · before: `L19230-L19231` → after: `L15797-L15803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15797-L15803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15797-L15803) · [Before (L19230-L19231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19230-L19231)

```diff
-               end: () => {
-                 iU === FU && BU()
+               get value() {
+                 {
+                   const ds = ss();
+                   return Object.defineProperty(this, "value", {
+                     value: ds
+                   }), ds
+                 }
```

#### 631. `bundles/bloxd.io/main.js` (Changed code · before: `L19237-L19240` → after: `L15809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15809) · [Before (L19237-L19240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19237-L19240)

```diff
-             PU || (sU = () => ({
-               ...UU(),
-               afterJoin: GU
-             }), null === iU && rU("home", sU))
+             return null === ss || void 0 === ss
```

#### 632. `bundles/bloxd.io/main.js` (Changed code · before: `L19243-L19244` → after: `L15812-L15815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15812-L15815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15812-L15815) · [Before (L19243-L19244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19243-L19244)

```diff
-           function QU() {
-             PU = !0, sU = null, MU()
+           function Ks(ss) {
+             const ds = ss.startsWith("^") ? 1 : 0,
+               xs = ss.endsWith("$") ? ss.length - 1 : ss.length;
+             return ss.slice(ds, xs)
```

#### 633. `bundles/bloxd.io/main.js` (Changed code · before: `L19247-L19264` → after: `L15819-L15840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15819-L15840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15819-L15840) · [Before (L19247-L19264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19247-L19264)

```diff
-           function rU(UU, uU) {
-             ! function() {
-               if (EU) return;
-               EU = !0, document.addEventListener("visibilitychange", Nu), window.addEventListener("pagehide", (() => {
-                 hU = !0, nu()
-               })), window.addEventListener("pageshow", (UU => {
-                 hU = !1, UU.persisted && null !== iU && (eu(), Nu())
-               }))
-             }(), MU();
-             const FU = {
-               client: UU,
-               snapshot: uU,
-               startedAt: Date.now(),
-               beat: setInterval(Nu, KU),
-               appCopy: Uu(),
-               hiddenAt: null
- ... (2 more removed lines; see GitHub link above)
+           function Ls(ss, ds, xs) {
+             let fs;
+             Object.defineProperty(ss, ds, {
+               get() {
+                 if (fs !== ws) return void 0 === fs && (fs = ws, fs = xs()), fs
+               },
+               set(xs) {
+                 Object.defineProperty(ss, ds, {
+                   value: xs
+                 })
+               },
+               configurable: !0
+             })
+           }
+ 
+           function Vs(ss, ds, xs) {
+ ... (6 more added lines; see GitHub link above)
```

#### 634. `bundles/bloxd.io/main.js` (Changed code · before: `L19268-L19270` → after: `L15844-L15848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15844-L15848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15844-L15848) · [Before (L19268-L19270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19268-L19270)

```diff
-             return null === iU ? null : {
-               client: iU.client,
-               snapshot: Wu(iU)
+             const ss = {};
+             for (var ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
+             for (const Bs of xs) {
+               const ds = Object.getOwnPropertyDescriptors(Bs);
+               Object.assign(ss, ds)
```

#### 635. `bundles/bloxd.io/main.js` (Changed code · before: `L19274-L19275` → after: `L15854-L15855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15854-L15855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15854-L15855) · [Before (L19274-L19275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19274-L19275)

```diff
-           function kU() {
-             Nu()
+           function Os(ss) {
+             return "object" === typeof ss && null !== ss && !Array.isArray(ss)
```

#### 636. `bundles/bloxd.io/main.js` (Changed code · before: `L19278-L19279` → after: `L15866-L15872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15866-L15872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15866-L15872) · [Before (L19278-L19279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19278-L19279)

```diff
-           function BU() {
-             null !== iU && "home" !== iU.client && (MU(), GU = !0, null !== sU && rU("home", sU))
+           function ps(ss) {
+             if (!1 === Os(ss)) return !1;
+             const ds = ss.constructor;
+             if (void 0 === ds) return !0;
+             if ("function" !== typeof ds) return !0;
+             const xs = ds.prototype;
+             return !1 !== Os(xs) && !1 !== Object.prototype.hasOwnProperty.call(xs, "isPrototypeOf")
```

#### 637. `bundles/bloxd.io/main.js` (Changed code · before: `L19282-L19283` → after: `L15877-L15919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15877-L15919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15877-L15919) · [Before (L19282-L19283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19282-L19283)

```diff
-           function MU() {
-             null !== iU && (clearInterval(iU.beat), iU = null, nu())
+           function gs(ss) {
+             return ss.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
+           }
+ 
+           function es(ss, ds, xs) {
+             const fs = new ss._zod.constr(ds ?? ss._zod.def);
+             return ds && !xs?.parent || (fs._zod.parent = ss), fs
+           }
+ 
+           function Rs(ss) {
+             const ds = ss;
+             if (!ds) return {};
+             if ("string" === typeof ds) return {
+               error: () => ds
+             };
+             if (void 0 !== ds?.message) {
+ ... (27 more added lines; see GitHub link above)
```

#### 638. `bundles/bloxd.io/main.js` (Changed code · before: `L19287-L19297` → after: `L15955-L15958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15955-L15958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15955-L15958) · [Before (L19287-L19297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19287-L19297)

```diff
-             return function(UU) {
-               let {
-                 client: uU,
-                 visibleOnly: FU = !1
-               } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-               const tU = Date.now() - UU;
-               return RU().filter((UU => UU.at >= tU && (void 0 === uU || UU.client === uU) && (!FU || UU.visible)))
-             }(LU, {
-               client: UU,
-               visibleOnly: !0
-             })
+             const ds = [],
+               xs = ss.map((ss => "object" === typeof ss ? ss.key : ss));
+             for (const fs of xs) "number" === typeof fs ? ds.push(`[${fs}]`) : "symbol" === typeof fs ? ds.push(`[${JSON.stringify(String(fs))}]`) : /[^\w$]/.test(fs) ? ds.push(`[${JSON.stringify(fs)}]`) : (ds.length && ds.push("."), ds.push(fs));
+             return ds.join("")
```

#### 639. `bundles/bloxd.io/main.js` (Changed code · before: `L19300-L19305` → after: `L15961-L16001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15961-L16001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L15961-L16001) · [Before (L19300-L19305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19300-L19305)

```diff
-           function RU() {
-             if (null === cU) {
-               const UU = Fu();
-               if (null !== UU && !OU()) {
-                 const uU = lU(UU, Date.now());
-                 zU = "reload" === TU() ? uU : {
+           function Zs(ss) {
+             const ds = [],
+               xs = [...ss.issues].sort(((ss, ds) => (ss.path ?? []).length - (ds.path ?? []).length));
+             for (const fs of xs) ds.push(`\u2716 ${fs.message}`), fs.path?.length && ds.push(`  \u2192 at ${ys(fs.path)}`);
+             return ds.join("\n")
+           }
+           const Cs = ss => (ds, xs, fs, Gs) => {
+               const Ys = fs ? Object.assign(fs, {
+                   async: !1
+                 }) : {
+                   async: !1
+                 },
+                 rs = ds._zod.run({
+                   value: xs,
+                   issues: []
+                 }, Ys);
+ ... (25 more added lines; see GitHub link above)
```

#### 640. `bundles/bloxd.io/main.js` (Changed code · before: `L19307-L19308` → after: `L16003-L16017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16003-L16017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16003-L16017) · [Before (L19307-L19308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19307-L19308)

```diff
-                   unconfirmed: !0
-                 }
+                   async: !1
+                 } : {
+                   async: !1
+                 },
+                 Ys = ds._zod.run({
+                   value: xs,
+                   issues: []
+                 }, Gs);
+               if (Ys instanceof Promise) throw new Bs;
+               return Ys.issues.length ? {
+                 success: !1,
+                 error: new(ss ?? Us)(Ys.issues.map((ss => cs(ss, Gs, Xs()))))
+               } : {
+                 success: !0,
+                 data: Ys.value
```

#### 641. `bundles/bloxd.io/main.js` (Changed code · before: `L19310-L19329` → after: `L16019-L16184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16019-L16184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16019-L16184) · [Before (L19310-L19329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19310-L19329)

```diff
-               cU = [...au(), ...null === zU ? [] : [zU]]
-             }
-             return cU
-           }
- 
-           function fU() {
-             if (null !== cU && null !== zU) {
-               const UU = zU;
-               cU = cU.filter((uU => uU !== UU)), zU = null
-             }
-           }
- 
-           function lU(UU, uU) {
-             const FU = Au(UU.snapshot);
-             return {
-               at: UU.visible ? UU.beatAt : uU,
- ... (4 more removed lines; see GitHub link above)
+             }, os = ls(Ts), ms = ss => async (ds, xs, fs) => {
+               const Bs = fs ? Object.assign(fs, {
+                 async: !0
+               }) : {
+                 async: !0
+               };
+               let Gs = ds._zod.run({
+                 value: xs,
+                 issues: []
+               }, Bs);
+               return Gs instanceof Promise && (Gs = await Gs), Gs.issues.length ? {
+                 success: !1,
+                 error: new ss(Gs.issues.map((ss => cs(ss, Bs, Xs()))))
+               } : {
+                 success: !0,
+                 data: Gs.value
+ ... (150 more added lines; see GitHub link above)
```

#### 642. `bundles/bloxd.io/main.js` (Changed code · before: `L19331-L19452` → after: `L16186-L16201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16186-L16201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16186-L16201) · [Before (L19331-L19452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19331-L19452)

```diff
-             }
-           }
- 
-           function OU() {
-             return null !== window.opener && "navigate" === TU() && 1 === history.length
-           }
- 
-           function TU() {
-             var UU;
-             return null === (UU = performance.getEntriesByType("navigation")[0]) || void 0 === UU ? void 0 : UU.type
-           }
- 
-           function HU() {
-             if (void 0 === vU) {
-               var UU;
-               const uU = Fu(),
- ... (106 more removed lines; see GitHub link above)
+               Ls(ss, "~standard", (() => ({
+                 validate: ds => {
+                   try {
+                     const xs = os(ss, ds);
+                     return xs.success ? {
+                       value: xs.data
+                     } : {
+                       issues: xs.error?.issues
+                     }
+                   } catch (xs) {
+                     return Is(ss, ds).then((ss => ss.success ? {
+                       value: ss.data
+                     } : {
+                       issues: ss.error?.issues
+                     }))
+                   }
```

#### 643. `bundles/bloxd.io/main.js` (Changed code · before: `L19454-L19467` → after: `L16203-L16218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16203-L16218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16203-L16218) · [Before (L19454-L19467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19454-L19467)

```diff
-                 visit: uU,
-                 release: String(aU.c),
-                 build: (0, dU.g)()
-               };
-             if (nU.i.setItem(AU, FU)) {
-               if (UU.appCopy) {
-                 var tU;
-                 UU.hiddenAt = FU.visible ? null : null !== (tU = UU.hiddenAt) && void 0 !== tU ? tU : FU.beatAt;
-                 const aU = {
-                   ...FU,
-                   visit: uU,
-                   hiddenAt: UU.hiddenAt
-                 };
-                 nU.g.setItem(WU, aU) || (UU.appCopy = !1, nU.g.removeItem(WU))
+                 vendor: "zod",
+                 version: 1
+               })))
+             })),
+             jj = fs("$ZodString", ((ss, ds) => {
+               var xs;
+               sj.init(ss, ds), ss._zod.pattern = [...ss?._zod.bag?.patterns ?? []].pop() ?? (xs = ss._zod.bag, new RegExp(`^${xs?`[\\s\\S]{${xs?.minimum??0},${xs?.maximum??""}}`:"[\\s\\S]*"}$`)), ss._zod.parse = (xs, fs) => {
+                 if (ds.coerce) try {
+                   xs.value = String(xs.value)
+                 } catch (fs) {}
+                 return "string" === typeof xs.value || xs.issues.push({
+                   expected: "string",
+                   code: "invalid_type",
+                   input: xs.value,
+                   inst: ss
+                 }), xs
```

#### 644. `bundles/bloxd.io/main.js` (Changed code · before: `L19469-L19495` → after: `L16220-L16237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16220-L16237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16220-L16237) · [Before (L19469-L19495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19469-L19495)

```diff
-             } else MU()
-           }
- 
-           function du() {
-             return null === iU || "home" === iU.client ? null : Au(Wu(iU))
-           }
- 
-           function Au(UU) {
-             let {
-               renderDistance: uU,
-               renderDistanceVertical: FU
-             } = UU;
-             return "number" === typeof uU && "number" === typeof FU ? [uU, FU] : null
-           }
- 
-           function ou() {
- ... (11 more removed lines; see GitHub link above)
+             }));
+           const dj = fs("$ZodNumber", ((ss, ds) => {
+               sj.init(ss, ds), ss._zod.pattern = ss._zod.bag.pattern ?? Qs, ss._zod.parse = (xs, fs) => {
+                 if (ds.coerce) try {
+                   xs.value = Number(xs.value)
+                 } catch (Ys) {}
+                 const Bs = xs.value;
+                 if ("number" === typeof Bs && !Number.isNaN(Bs) && Number.isFinite(Bs)) return xs;
+                 const Gs = "number" === typeof Bs ? Number.isNaN(Bs) ? "NaN" : Number.isFinite(Bs) ? void 0 : "Infinity" : void 0;
+                 return xs.issues.push({
+                   expected: "number",
+                   code: "invalid_type",
+                   input: Bs,
+                   inst: ss,
+                   ...Gs ? {
+                     received: Gs
+ ... (2 more added lines; see GitHub link above)
```

#### 645. `bundles/bloxd.io/main.js` (Changed code · before: `L19497-L19506` → after: `L16239-L16264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16239-L16264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16239-L16264) · [Before (L19497-L19506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19497-L19506)

```diff
-             }
-           }
- 
-           function Wu(UU) {
-             try {
-               return UU.snapshot()
-             } catch (uU) {
-               return console.warn("Couldn't read the page kill snapshot", uU), {}
-             }
-           }
+             })),
+             xj = fs("$ZodBoolean", ((ss, ds) => {
+               sj.init(ss, ds), ss._zod.pattern = ks, ss._zod.parse = (xs, fs) => {
+                 if (ds.coerce) try {
+                   xs.value = Boolean(xs.value)
+                 } catch (Gs) {}
+                 const Bs = xs.value;
+                 return "boolean" === typeof Bs || xs.issues.push({
+                   expected: "boolean",
+                   code: "invalid_type",
+                   input: Bs,
+                   inst: ss
+                 }), xs
+               }
+             })),
+             fj = fs("$ZodUnknown", ((ss, ds) => {
+ ... (10 more added lines; see GitHub link above)
```

#### 646. `bundles/bloxd.io/main.js` (Changed code · before: `L19508-L19509` → after: `L16266-L16267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16266-L16267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16266-L16267) · [Before (L19508-L19509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19508-L19509)

```diff
-           function Ku() {
-             return Date.now() - performance.timeOrigin
+           function Bj(ss, ds, xs) {
+             ss.issues.length && ds.issues.push(...bs(xs, ss.issues)), ds.value[xs] = ss.value
```

#### 647. `bundles/bloxd.io/main.js` (Changed code · before: `L19511-L19520` → after: `L16269-L16288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16269-L16288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16269-L16288) · [Before (L19511-L19520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19511-L19520)

```diff
- 
-           function xu() {
-             var UU, uU;
-             const FU = performance.memory;
-             return {
-               pageAgeS: Math.round(Ku() / 1e3),
-               deviceMemory: null !== (UU = navigator.deviceMemory) && void 0 !== UU ? UU : null,
-               cores: null !== (uU = navigator.hardwareConcurrency) && void 0 !== uU ? uU : null,
-               jsHeapMiB: FU ? Lu(FU.pC) : null,
-               jsHeapLimitMiB: FU ? Lu(FU.nC) : null
+           const Gj = fs("$ZodArray", ((ss, ds) => {
+             sj.init(ss, ds), ss._zod.parse = (xs, fs) => {
+               const Bs = xs.value;
+               if (!Array.isArray(Bs)) return xs.issues.push({
+                 expected: "array",
+                 code: "invalid_type",
+                 input: Bs,
+                 inst: ss
+               }), xs;
+               xs.value = Array(Bs.length);
+               const Gs = [];
+               for (let ss = 0; ss < Bs.length; ss++) {
+                 const Ys = Bs[ss],
+                   Xs = ds.element._zod.run({
+                     value: Ys,
+                     issues: []
+ ... (4 more added lines; see GitHub link above)
```

#### 648. `bundles/bloxd.io/main.js` (Changed code · before: `L19522-L19526` → after: `L16290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16290) · [Before (L19522-L19526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19522-L19526)

```diff
-           }
- 
-           function Lu(UU) {
-             return Math.round(UU / qU * 10) / 10
-           }
+           }));
```

#### 649. `bundles/bloxd.io/main.js` (Changed code · before: `L19528-L19538` → after: `L16292-L16295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16292-L16295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16292-L16295) · [Before (L19528-L19538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19528-L19538)

```diff
-           function eu() {
-             if (null === yU && "undefined" !== typeof BroadcastChannel) try {
-               const UU = new BroadcastChannel(bU);
-               UU.onmessage = uU => {
-                 var FU;
-                 (null === (FU = uU.data) || void 0 === FU ? void 0 : FU.ask) === CU && UU.postMessage({
-                   alive: CU
-                 })
-               }, yU = UU
-             } catch (UU) {
-               console.warn("Couldn't open the page kill channel", UU)
+           function Yj(ss, ds, xs, fs, Bs) {
+             if (ss.issues.length) {
+               if (Bs && !(xs in fs)) return;
+               ds.issues.push(...bs(xs, ss.issues))
```

#### 650. `bundles/bloxd.io/main.js` (Changed code · before: `L19578-L19579` → after: `L16301-L16311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16301-L16311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16301-L16311) · [Before (L19578-L19579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19578-L19579)

```diff
-             return KU.push(UU), () => {
-               const uU = KU.indexOf(UU); - 1 !== uU && KU.splice(uU, 1)
+             const ds = Object.keys(ss.shape);
+             for (const Bs of ds)
+               if (!ss.shape?.[Bs]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${Bs}": expected a Zod schema`);
+             const xs = (fs = ss.shape, Object.keys(fs).filter((ss => "optional" === fs[ss]._zod.optin && "optional" === fs[ss]._zod.optout)));
+             var fs;
+             return {
+               ...ss,
+               keys: ds,
+               keySet: new Set(ds),
+               numKeys: ds.length,
+               optionalKeys: new Set(xs)
```

#### 651. `bundles/bloxd.io/main.js` (Changed code · before: `L19583-L19594` → after: `L16315-L16325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16315-L16325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16315-L16325) · [Before (L19583-L19594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19583-L19594)

```diff
-           function LU() {
-             let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gU.i;
-             const uU = (0, aU.d)(UU, dU),
-               FU = null !== uU && (0, aU.f)(UU, dU),
-               pU = FU ? uU : (0, tU.h)();
-             (0, aU.k)(UU, dU, pU);
-             const nU = WU ? "return" : "load";
-             if (WU = !0, !FU)
-               for (const tU of KU) try {
-                 tU(pU, nU)
-               } catch (NU) {
-                 console.error("Visit started listener failed", NU)
+           function rj(ss, ds, xs, fs, Bs, Gs) {
+             const Ys = [],
+               Xs = Bs.keySet,
+               rs = Bs.catchall._zod,
+               Es = rs.def.type,
+               qs = "optional" === rs.optout;
+             for (const Ns in ds) {
+               if (Xs.has(Ns)) continue;
+               if ("never" === Es) {
+                 Ys.push(Ns);
+                 continue
```

#### 652. `bundles/bloxd.io/main.js` (Changed code · before: `L19596-L19612` → after: `L16327-L16331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16327-L16331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16327-L16331) · [Before (L19596-L19612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19596-L19612)

```diff
-             return pU
-           }
- 
-           function eU() {
-             let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gU.i;
-             const uU = (0, aU.d)(UU, dU);
-             return null !== uU && (0, aU.f)(UU, dU) ? uU : null
-           }
- 
-           function bU(UU) {
-             let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gU.i;
-             CU(), (0, aU.g)(uU, dU);
-             const FU = setInterval((() => {
-               UU() ? (0, aU.f)(uU, dU) ? (0, aU.g)(uU, dU) : LU(uU) : AU === FU && CU()
-             }), nU);
-             return AU = FU, () => {
- ... (1 more removed lines; see GitHub link above)
+               const Bs = rs.run({
+                 value: ds[Ns],
+                 issues: []
+               }, fs);
+               Bs instanceof Promise ? ss.push(Bs.then((ss => Yj(ss, xs, Ns, ds, qs)))) : Yj(Bs, xs, Ns, ds, qs)
```

#### 653. `bundles/bloxd.io/main.js` (Changed code · before: `L19615-L19686` → after: `L16340-L16354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16340-L16354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16340-L16354) · [Before (L19615-L19686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19615-L19686)

```diff
- 
-           function qU() {
-             return null !== AU
-           }
- 
-           function CU() {
-             null !== AU && (clearInterval(AU), AU = null)
-           }
- 
-           function vU() {
-             return oU
-           }
- 
-           function iU() {
-             LU();
-             const UU = () => {
- ... (56 more removed lines; see GitHub link above)
+           const Ej = fs("$ZodObject", ((ss, ds) => {
+             sj.init(ss, ds);
+             const xs = Object.getOwnPropertyDescriptor(ds, "shape");
+             if (!xs?.get) {
+               const ss = ds.shape;
+               Object.defineProperty(ds, "shape", {
+                 get: () => {
+                   const xs = {
+                     ...ss
+                   };
+                   return Object.defineProperty(ds, "shape", {
+                     value: xs
+                   }), xs
+                 }
+               })
```

#### 654. `bundles/bloxd.io/main.js` (Changed code · before: `L19688-L19704` → after: `L16356-L16395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16356-L16395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16356-L16395) · [Before (L19688-L19704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19688-L19704)

```diff
-           }
-           FU.d(uU, {
-             e: () => aU,
-             g: () => tU
-           })
-         }, , (UU, uU, FU) => {
-           FU.d(uU, {
-             d: () => NU,
-             e: () => gU,
-             g: () => nU,
-             k: () => aU,
-             m: () => pU,
-             n: () => oU,
-             q: () => AU,
-             t: () => dU
-           });
- ... (1 more removed lines; see GitHub link above)
+             const fs = qs((() => Xj(ds)));
+             Ls(ss._zod, "propValues", (() => {
+               const ss = ds.shape,
+                 xs = {};
+               for (const ds in ss) {
+                 const fs = ss[ds]._zod;
+                 if (fs.values) {
+                   xs[ds] ?? (xs[ds] = new Set);
+                   for (const ss of fs.values) xs[ds].add(ss)
+                 }
+               }
+               return xs
+             }));
+             const Bs = Os,
+               Gs = ds.catchall;
+             let Ys;
+ ... (24 more added lines; see GitHub link above)
```

#### 655. `bundles/bloxd.io/main.js` (Changed code · before: `L19706-L19710` → after: `L16397-L16406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16397-L16406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16397-L16406) · [Before (L19706-L19710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19706-L19710)

```diff
-           function aU(UU) {
-             var uU, FU;
-             let aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nU();
-             const [gU, NU] = null !== (uU = null === (FU = pU(aU, UU)) || void 0 === FU ? void 0 : FU.split(":")) && void 0 !== uU ? uU : [];
-             return gU === String(tU.c) && void 0 !== NU ? NU : null
+           function qj(ss, ds, xs, fs) {
+             for (const Gs of ss)
+               if (0 === Gs.issues.length) return ds.value = Gs.value, ds;
+             const Bs = ss.filter((ss => !Ss(ss)));
+             return 1 === Bs.length ? (ds.value = Bs[0].value, Bs[0]) : (ds.issues.push({
+               code: "invalid_union",
+               input: ds.value,
+               inst: xs,
+               errors: ss.map((ss => ss.issues.map((ss => cs(ss, fs, Xs())))))
+             }), ds)
```

#### 656. `bundles/bloxd.io/main.js` (Changed code · before: `L19714-L19717` → after: `L16597-L16600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16597-L16600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16597-L16600) · [Before (L19714-L19717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19714-L19717)

```diff
-             let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nU();
-             try {
-               null === FU || void 0 === FU || FU.setItem(UU, `${String(tU.c)}:${uU}`)
-             } catch {}
+             return ss.issues.length && void 0 === ds ? {
+               issues: [],
+               value: void 0
+             } : ss
```

#### 657. `bundles/bloxd.io/main.js` (Changed code · before: `L19721-L19726` → after: `L16630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16630) · [Before (L19721-L19726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19721-L19726)

```diff
-             try {
-               var FU;
-               return null !== (FU = null === UU || void 0 === UU ? void 0 : UU.getItem(uU)) && void 0 !== FU ? FU : null
-             } catch {
-               return null
-             }
+             return void 0 === ss.value && (ss.value = ds.defaultValue), ss
```

#### 658. `bundles/bloxd.io/main.js` (Changed code · before: `L19729-L19734` → after: `L16662-L16666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16662-L16666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16662-L16666) · [Before (L19729-L19734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19729-L19734)

```diff
-           function nU() {
-             try {
-               return window.localStorage
-             } catch {
-               return null
-             }
+           function Sj(ss, ds, xs) {
+             return ss.issues.length ? (ss.aborted = !0, ss) : ds._zod.run({
+               value: ss.value,
+               issues: ss.issues
+             }, xs)
```

#### 659. `bundles/bloxd.io/main.js` (Changed code · before: `L19736-L19742` → after: `L16668-L16673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16668-L16673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16668-L16673) · [Before (L19736-L19742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19736-L19742)

```diff
-           const NU = 18e5;
- 
-           function dU() {
-             try {
-               return window.sessionStorage
-             } catch {
-               return null
+           const bj = fs("$ZodCustom", ((ss, ds) => {
+             Ps.init(ss, ds), sj.init(ss, ds), ss._zod.parse = (ss, ds) => ss, ss._zod.check = xs => {
+               const fs = xs.value,
+                 Bs = ds.FE(fs);
+               if (Bs instanceof Promise) return Bs.then((ds => Wj(ds, xs, fs, ss)));
+               Wj(Bs, xs, fs, ss)
```

#### 660. `bundles/bloxd.io/main.js` (Changed code · before: `L19744` → after: `L16675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16675) · [Before (L19744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19744)

```diff
-           }
+           }));
```

#### 661. `bundles/bloxd.io/main.js` (Changed code · before: `L19747-L19757` → after: `L16678-L16697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16678-L16697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16678-L16697) · [Before (L19747-L19757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19747-L19757)

```diff
-             var aU;
-             const gU = Number(null !== (aU = pU(UU, uU)) && void 0 !== aU ? aU : NaN);
-             return Number.isFinite(gU) && Math.abs(FU - gU) < tU
-           }
- 
-           function oU(UU, uU, FU) {
-             const tU = dU();
-             try {
-               null === tU || void 0 === tU || tU.setItem(UU, String(uU))
-             } catch {
-               return !1
+             if (!ss) {
+               const ss = {
+                 code: "custom",
+                 input: xs,
+                 inst: fs,
+                 path: [...fs._zod.def.path ?? []],
+                 continue: !fs._zod.def.abort
+               };
+               fs._zod.def.params && (ss.params = fs._zod.def.params), ds.issues.push(function() {
+                 for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
+                 const [fs, Bs, Gs] = ds;
+                 return "string" === typeof fs ? {
+                   message: fs,
+                   code: "custom",
+                   input: Bs,
+                   inst: Gs
+ ... (4 more added lines; see GitHub link above)
```

#### 662. `bundles/bloxd.io/main.js` (Changed code · before: `L19761-L19786` → after: `L16700-L16704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16700-L16704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16700-L16704) · [Before (L19761-L19786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19761-L19786)

```diff
-         }, , , (UU, uU, FU) => {
-           FU.d(uU, {
-             B: () => xU,
-             D: () => KU,
-             c: () => vU,
-             f: () => qU,
-             j: () => eU,
-             m: () => bU,
-             p: () => CU,
-             s: () => oU,
-             v: () => AU,
-             y: () => LU
-           });
-           var tU, aU = FU(787),
-             gU = FU(792),
-             pU = FU(209),
- ... (10 more removed lines; see GitHub link above)
+           var cj;
+           Symbol("ZodOutput"), Symbol("ZodInput");
+           class Hj {
+             constructor() {
+               this._map = new WeakMap, this._idmap = new Map
```

#### 663. `bundles/bloxd.io/main.js` (Changed code · before: `L19788-L19797` → after: `L16706-L16708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16706-L16708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16706-L16708) · [Before (L19788-L19797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19788-L19797)

```diff
-             if ("object" !== typeof FU || null === FU) return null;
-             const {
-               claim: tU,
-               accountId: pU,
-               badOutcome: nU
-             } = FU, NU = (0, aU.c)(tU);
-             return null === NU || uU >= NU.expMs || null !== pU && "string" !== typeof pU || null !== nU && !gU.c.includes(nU) ? null : {
-               claim: NU,
-               accountId: pU,
-               badOutcome: nU
+             add(ss) {
+               const ds = arguments.length <= 1 ? void 0 : arguments[1];
+               return this._map.set(ss, ds), ds && "object" === typeof ds && "id" in ds && this._idmap.set(ds.id, ss), this
```

#### 664. `bundles/bloxd.io/main.js` (Changed code · before: `L19799-L19809` → after: `L16710-L16733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16710-L16733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16710-L16733) · [Before (L19799-L19809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19799-L19809)

```diff
-           }
-           const AU = dU((0, nU.m)((0, nU.g)(), NU), Date.now()),
-             oU = null !== (tU = null === AU || void 0 === AU ? void 0 : AU.claim) && void 0 !== tU ? tU : null,
-             WU = null === (null === AU || void 0 === AU ? void 0 : AU.badOutcome) ? AU.claim : null;
- 
-           function KU(UU) {
-             const uU = (0, nU.g)();
-             try {
-               null === UU ? null === uU || void 0 === uU || uU.removeItem(NU) : null === uU || void 0 === uU || uU.setItem(NU, JSON.stringify(UU))
-             } catch (FU) {
-               console.warn("Couldn't keep the diag claim", FU)
+             clear() {
+               return this._map = new WeakMap, this._idmap = new Map, this
+             }
+             remove(ss) {
+               const ds = this._map.get(ss);
+               return ds && "object" === typeof ds && "id" in ds && this._idmap.delete(ds.id), this._map.delete(ss), this
+             }
+             get(ss) {
+               const ds = ss._zod.parent;
+               if (ds) {
+                 const xs = {
+                   ...this.get(ds) ?? {}
+                 };
+                 delete xs.id;
+                 const fs = {
+                   ...xs,
+ ... (8 more added lines; see GitHub link above)
```

#### 665. `bundles/bloxd.io/main.js` (Changed code · before: `L19813-L19814` → after: `L16746-L16751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16746-L16751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16746-L16751) · [Before (L19813-L19814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19813-L19814)

```diff
-           function xU() {
-             return dU((0, nU.m)((0, nU.g)(), NU), Date.now())
+           function Uj(ss, ds) {
+             return new Ms({
+               check: "min_length",
+               ...Rs(ds),
+               minimum: ss
+             })
```

#### 666. `bundles/bloxd.io/main.js` (Changed code · before: `L19817-L19821` → after: `L16754-L16759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16754-L16759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16754-L16759) · [Before (L19817-L19821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19817-L19821)

```diff
-           function LU(UU) {
-             const uU = xU();
-             null !== uU && null === uU.badOutcome && uU.claim.claimId === (null === oU || void 0 === oU ? void 0 : oU.claimId) && KU({
-               ...uU,
-               badOutcome: UU
+           function Tj(ss, ds) {
+             return new hs({
+               check: "string_format",
+               format: "regex",
+               ...Rs(ds),
+               pattern: ss
```

#### 667. `bundles/bloxd.io/main.js` (Changed code · before: `L19825-L19830` → after: `L16790-L16796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16790-L16796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16790-L16796) · [Before (L19825-L19830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19825-L19830)

```diff
-           function eU() {
-             let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WU;
-             return null === UU || null === UU.arm.client ? null : {
-               client: UU.arm.client,
-               iosCapOverride: UU.iosCapOverride
-             }
+           function Cj(ss) {
+             return function(ss, ds) {
+               return new ss({
+                 type: "string",
+                 ...Rs(ds)
+               })
+             }(Zj, ss)
```

#### 668. `bundles/bloxd.io/main.js` (Changed code · before: `L19833-L19836` → after: `L16802-L16809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16802-L16809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16802-L16809) · [Before (L19833-L19836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19833-L19836)

```diff
-           function bU() {
-             var UU;
-             let uU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WU;
-             return null !== (UU = null === uU || void 0 === uU ? void 0 : uU.arm.renderer) && void 0 !== UU ? UU : null
+           function zj(ss) {
+             return function(ss, ds) {
+               return new ss({
+                 type: "number",
+                 checks: [],
+                 ...Rs(ds)
+               })
+             }(Aj, ss)
```

#### 669. `bundles/bloxd.io/main.js` (Changed code · before: `L19840-L19842` → after: `L16816-L16821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16816-L16821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16816-L16821) · [Before (L19840-L19842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19840-L19842)

```diff
-             var uU;
-             let FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WU;
-             return null !== (uU = null === FU || void 0 === FU ? void 0 : FU.arm.clientOptions[UU]) && void 0 !== uU ? uU : null
+             return function(ss, ds) {
+               return new ss({
+                 type: "boolean",
+                 ...Rs(ds)
+               })
+             }(aj, ss)
```

#### 670. `bundles/bloxd.io/main.js` (Changed code · before: `L19846-L19847` → after: `L16828-L16832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16828-L16832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16828-L16832) · [Before (L19846-L19847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19846-L19847)

```diff
-             let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : oU;
-             return !0 === (null === UU || void 0 === UU ? void 0 : UU.arm.faro)
+             return function(ss) {
+               return new ss({
+                 type: "unknown"
+               })
+             }(oj)
```

#### 671. `bundles/bloxd.io/main.js` (Changed code · before: `L19851-L19860` → after: `L16839-L16855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16839-L16855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16839-L16855) · [Before (L19851-L19860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19851-L19860)

```diff
-             return null === UU ? [] : [{
-               abTestName: pU.Ib.diagRule,
-               bucket: UU.ruleId.replace(/[.@]/g, "_")
-             }, {
-               abTestName: pU.Ib.diagArm,
-               bucket: UU.arm.armId
-             }, {
-               abTestName: pU.Ib.diagClaim,
-               bucket: UU.claimId
-             }]
+             return function(ss, ds) {
+               return new ss({
+                 type: "never",
+                 ...Rs(ds)
+               })
+             }(Ij, ss)
+           }
+           const kj = fs("ZodMiniArray", ((ss, ds) => {
+             Gj.init(ss, ds), yj.init(ss, ds)
+           }));
+ 
+           function Pj(ss, ds) {
+             return new kj({
+               type: "array",
+               element: ss,
+               ...Rs(ds)
+ ... (1 more added lines; see GitHub link above)
```

#### 672. `bundles/bloxd.io/main.js` (Changed code · before: `L19862-L19867` → after: `L16857-L16859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16857-L16859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16857-L16859) · [Before (L19862-L19867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19862-L19867)

```diff
-         }, , , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             c: () => LU
-           });
-           var tU = FU(194),
-             aU = FU(202);
+           const nj = fs("ZodMiniObject", ((ss, ds) => {
+             Ej.init(ss, ds), yj.init(ss, ds), Ls(ss, "shape", (() => ds.shape))
+           }));
```

#### 673. `bundles/bloxd.io/main.js` (Changed code · before: `L19869-L19870` → after: `L16861-L16867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16861-L16867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16861-L16867) · [Before (L19869-L19870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19869-L19870)

```diff
-           function gU(UU) {
-             return "object" === typeof UU && null !== UU && !Array.isArray(UU)
+           function Mj(ss, ds) {
+             const xs = {
+               type: "object",
+               shape: ss ?? {},
+               ...Rs(ds)
+             };
+             return new nj(xs)
```

#### 674. `bundles/bloxd.io/main.js` (Changed code · before: `L19874` → after: `L16871-L16876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16871-L16876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16871-L16876) · [Before (L19874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19874)

```diff
-             return UU.includes(uU)
+             return new nj({
+               type: "object",
+               shape: ss,
+               catchall: Qj(),
+               ...Rs(ds)
+             })
```

#### 675. `bundles/bloxd.io/main.js` (Changed code · before: `L19876-L19923` → after: `L16878-L16886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16878-L16886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16878-L16886) · [Before (L19876-L19923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19876-L19923)

```diff
-           class nU {
-             constructor(UU, uU, FU) {
-               this.fields = UU, this.where = uU, this.errors = FU
-             }
-             fail(UU) {
-               this.errors.push(`${this.where}${UU}`)
-             }
-             onlyKnown(UU) {
-               for (const uU of Object.keys(this.fields)) UU.includes(uU) || this.fail(`unknown field ${JSON.stringify(uU)}`)
-             }
-             has(UU) {
-               return void 0 !== this.fields[UU]
-             }
-             string(UU, uU, FU) {
-               var tU;
-               const aU = null !== (tU = this.fields[UU]) && void 0 !== tU ? tU : FU;
- ... (32 more removed lines; see GitHub link above)
+ 
+           function hj(ss, ds) {
+             return function(ss, ds) {
+               if (!ps(ds)) throw new Error("Invalid input to extend: expected a plain object");
+               const xs = ss._zod.def.checks;
+               if (xs && xs.length > 0) {
+                 const xs = ss._zod.def.shape;
+                 for (const ss in ds)
+                   if (void 0 !== Object.getOwnPropertyDescriptor(xs, ss)) throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.")
```

#### 676. `bundles/bloxd.io/main.js` (Changed code · before: `L19925-L19937` → after: `L16888-L16895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16888-L16895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16888-L16895) · [Before (L19925-L19937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19925-L19937)

```diff
-             }
-             range(UU) {
-               const uU = this.fields[UU];
-               if (void 0 === uU) return;
-               const FU = UU => void 0 === UU || "number" === typeof UU && Number.isFinite(UU);
-               if (gU(uU) && Object.keys(uU).every((UU => "min" === UU || "max" === UU)) && FU(uU.min) && FU(uU.max) && !(uU.min > uU.max)) return function(UU) {
-                 return Object.fromEntries(Object.entries(UU).filter((UU => {
-                   let [, uU] = UU;
-                   return void 0 !== uU
-                 })))
-               }({
-                 min: uU.min,
-                 max: uU.max
+               const fs = Fs(ss._zod.def, {
+                 get shape() {
+                   const xs = {
+                     ...ss._zod.def.shape,
+                     ...ds
+                   };
+                   return Vs(this, "shape", xs), xs
+                 }
```

#### 677. `bundles/bloxd.io/main.js` (Changed code · before: `L19939-L19950` → after: `L16897-L16898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16897-L16898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16897-L16898) · [Before (L19939-L19950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19939-L19950)

```diff
-               this.fail(`${UU} must be {min?, max?}, numbers with min no more than max`)
-             }
-             object(UU) {
-               var uU;
-               let FU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-               const tU = null !== (uU = this.fields[UU]) && void 0 !== uU ? uU : FU ? null : {};
-               return gU(tU) || this.fail(`${UU} must be an object`), new nU(gU(tU) ? tU : {}, `${this.where}${UU}.`, this.errors)
-             }
-             objects(UU, uU, FU) {
-               const tU = this.fields[UU];
-               return !Array.isArray(tU) || tU.length < uU || tU.length > FU || !tU.every(gU) ? (this.fail(`${UU} must be a list of ${uU} to ${FU} objects`), []) : tU.map(((uU, FU) => new nU(uU, `${this.where}${UU}[${FU}].`, this.errors)))
-             }
+               return es(ss, fs)
+             }(ss, ds)
```

#### 678. `bundles/bloxd.io/main.js` (Changed code · before: `L19952-L19957` → after: `L16900-L16902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16900-L16902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16900-L16902) · [Before (L19952-L19957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19952-L19957)

```diff
-           const NU = ["js", "wasm"];
-           dU = tU.m, dU.filter((UU => UU !== aU.f));
-           var dU;
-           var AU = FU(789);
-           const oU = /^[a-z0-9][a-z0-9._@-]{0,63}$/,
-             WU = /^[a-z0-9_-]{1,16}$/;
+           const Dj = fs("ZodMiniUnion", ((ss, ds) => {
+             Nj.init(ss, ds), yj.init(ss, ds)
+           }));
```

#### 679. `bundles/bloxd.io/main.js` (Changed code · before: `L19959-L19967` → after: `L16904-L16909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16904-L16909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16904-L16909) · [Before (L19959-L19967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19959-L19967)

```diff
-           function KU(UU) {
-             const uU = Object.keys(AU.e);
-             UU.onlyKnown(uU);
-             const FU = {};
-             for (const tU of uU) {
-               const uU = UU.oneOf(tU, AU.e[tU].values);
-               null !== uU && (FU[tU] = uU)
-             }
-             return FU
+           function sd(ss, ds) {
+             return new Dj({
+               type: "union",
+               options: ss,
+               ...Rs(ds)
+             })
```

#### 680. `bundles/bloxd.io/main.js` (Changed code · before: `L19970-L19979` → after: `L16915-L16921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16915-L16921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16915-L16921) · [Before (L19970-L19979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19970-L19979)

```diff
-           function xU(UU, uU) {
-             var FU, tU;
-             return UU.onlyKnown(["armId", "faro", "topics", "client", "renderer", "clientOptions"]), {
-               armId: null !== uU && void 0 !== uU ? uU : UU.string("armId", WU),
-               faro: null === (FU = UU.boolean("faro")) || void 0 === FU || FU,
-               topics: null !== (tU = UU.list("topics", AU.h, AU.h.length, 0)) && void 0 !== tU ? tU : [],
-               client: UU.oneOf("client", NU),
-               renderer: UU.oneOf("renderer", AU.i),
-               clientOptions: KU(UU.object("clientOptions"))
-             }
+           function dd(ss, ds, xs) {
+             return new jd({
+               type: "union",
+               options: ds,
+               discriminator: ss,
+               ...Rs(xs)
+             })
```

#### 681. `bundles/bloxd.io/main.js` (Changed code · before: `L19982-L19996` → after: `L16927-L16933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16927-L16933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16927-L16933) · [Before (L19982-L19996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19982-L19996)

```diff
-           function LU(UU) {
-             var uU;
-             if (!gU(UU)) return null;
-             const FU = [],
-               tU = new nU(UU, "", FU);
-             tU.onlyKnown(["claimId", "ruleId", "arm", "perClientLines", "iosCapOverride", "expMs"]);
-             const aU = {
-               claimId: tU.string("claimId", AU.d),
-               ruleId: tU.string("ruleId", oU),
-               arm: xU(tU.object("arm"), null),
-               perClientLines: tU.whole("perClientLines", 1, AU.g),
-               iosCapOverride: null !== (uU = tU.boolean("iosCapOverride")) && void 0 !== uU && uU,
-               expMs: tU.whole("expMs", 0, Number.MAX_SAFE_INTEGER)
-             };
-             return FU.length > 0 ? null : aU
+           function fd(ss, ds, xs) {
+             return new xd({
+               type: "record",
+               keyType: ss,
+               valueType: ds,
+               ...Rs(xs)
+             })
```

#### 682. `bundles/bloxd.io/main.js` (Changed code · before: `L19998-L20056` → after: `L16935-L16937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16935-L16937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16935-L16937) · [Before (L19998-L20056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L19998-L20056)

```diff
-         }, , (UU, uU, FU) => {
-           FU.d(uU, {
-             d: () => nU,
-             e: () => gU,
-             g: () => pU,
-             h: () => tU,
-             i: () => aU
-           });
-           const tU = ["renderlite", "renderprobe", "frame", "webgpuloss", "scroll", "look", "memory", "leavecover", "boards", "menu"],
-             aU = ["lite", "webgl2"],
-             gU = {
-               terrainFetch: {
-                 renderer: "lite",
-                 values: ["texture", "storage"]
-               },
-               indirectDraws: {
- ... (43 more removed lines; see GitHub link above)
+           const Jd = fs("ZodMiniEnum", ((ss, ds) => {
+             Lj.init(ss, ds), yj.init(ss, ds), ss.options = Object.values(ds.entries)
+           }));
```

#### 683. `bundles/bloxd.io/main.js` (Changed code · before: `L20058-L20071` → after: `L16939-L16956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16939-L16956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16939-L16956) · [Before (L20058-L20071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20058-L20071)

```diff
-           function gU(UU) {
-             return [...null === UU.client ? [] : [{
-               setting: "client",
-               value: UU.client
-             }], ...null === UU.renderer ? [] : [{
-               setting: "renderer",
-               value: UU.renderer
-             }], ...Object.entries(UU.clientOptions).map((UU => {
-               let [uU, FU] = UU;
-               return {
-                 setting: uU,
-                 value: FU
-               }
-             }))]
+           function Bd(ss, ds) {
+             const xs = Array.isArray(ss) ? Object.fromEntries(ss.map((ss => [ss, ss]))) : ss;
+             return new Jd({
+               type: "enum",
+               entries: xs,
+               ...Rs(ds)
+             })
+           }
+           const Gd = fs("ZodMiniLiteral", ((ss, ds) => {
+             Vj.init(ss, ds), yj.init(ss, ds)
+           }));
+ 
+           function Yd(ss, ds) {
+             return new Gd({
+               type: "literal",
+               values: Array.isArray(ss) ? ss : [ss],
+ ... (2 more added lines; see GitHub link above)
```

#### 684. `bundles/bloxd.io/main.js` (Changed code · before: `L20075` → after: `L16963-L16966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16963-L16966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16963-L16966) · [Before (L20075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20075)

```diff
-             return "lite" === UU ? "webgpu" : "webgl"
+             return new Xd({
+               type: "transform",
+               transform: ss
+             })
```

#### 685. `bundles/bloxd.io/main.js` (Changed code · before: `L20077-L20082` → after: `L16968-L16970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16968-L16970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16968-L16970) · [Before (L20077-L20082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20077-L20082)

```diff
-           const nU = {
-               override: "renderer override",
-               setting: "saved WebGPU setting",
-               pack: "shader pack"
-             },
-             NU = ["none", "not_requested", "compatibility_mode"];
+           const Ed = fs("ZodMiniOptional", ((ss, ds) => {
+             Oj.init(ss, ds), yj.init(ss, ds)
+           }));
```

#### 686. `bundles/bloxd.io/main.js` (Changed code · before: `L20085` → after: `L16973-L16976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16973-L16976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16973-L16976) · [Before (L20085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20085)

```diff
-             return "missing" in UU ? "no renderer runs" : `drew ${UU.backend}${NU.includes(UU.reason)?"":`: ${UU.reason}`}`
+             return new Ed({
+               type: "optional",
+               innerType: ss
+             })
```

#### 687. `bundles/bloxd.io/main.js` (Changed code · before: `L20088-L20109` → after: `L16982-L16986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16982-L16986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16982-L16986) · [Before (L20088-L20109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20088-L20109)

```diff
-           function AU(UU, uU, FU, aU) {
-             return gU(UU).map((UU => {
-               let gU, {
-                 setting: NU,
-                 value: AU
-               } = UU;
-               return gU = "client" === NU ? uU.client === AU ? null : `played ${uU.client}: ${uU.reason}` : "js" === uU.client ? "played js" : "renderer" === NU ? function(UU, uU) {
-                 if (null === uU) return "no renderer build";
-                 if (!("missing" in uU) && uU.backend === pU(UU)) return null;
-                 const FU = "missing" in uU ? void 0 : nU[uU.source];
-                 return void 0 === FU ? dU(uU) : `${FU}, ${dU(uU)}`
-               }(AU, FU) : function(UU, uU, FU, aU) {
-                 if (null === FU) return "no renderer build";
-                 if ("missing" in FU || FU.backend !== pU(tU.e[UU].renderer)) return dU(FU);
-                 const gU = new URLSearchParams(aU).get(UU);
-                 return null !== gU && gU !== uU ? `address ?${UU}=${gU}` : "uploadCopies" === UU && "compatibility_mode" !== FU.reason ? "core WebGPU device, which never reads it" : null
- ... (6 more removed lines; see GitHub link above)
+           function Kd(ss) {
+             return new Nd({
+               type: "nullable",
+               innerType: ss
+             })
```

#### 688. `bundles/bloxd.io/main.js` (Changed code · before: `L20112-L20119` → after: `L16992-L17000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16992-L17000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L16992-L17000) · [Before (L20112-L20119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20112-L20119)

```diff
-           function oU(UU) {
-             if (0 === UU.length) return null;
-             const uU = [],
-               FU = [];
-             for (const {
-                 setting: tU,
-                 value: aU,
-                 lost: gU
+           function Ld(ss, ds) {
+             return new wd({
+               type: "default",
+               innerType: ss,
+               get defaultValue() {
+                 return "function" === typeof ds ? ds() : ps(ss = ds) ? {
+                   ...ss
+                 } : Array.isArray(ss) ? [...ss] : ss;
+                 var ss
```

#### 689. `bundles/bloxd.io/main.js` (Changed code · before: `L20121-L20122` → after: `L17002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L17002) · [Before (L20121-L20122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20121-L20122)

```diff
-               of UU) null === gU ? uU.push(`${tU} ${aU}`) : FU.push(`${tU} ${aU} (${gU})`);
-             return 0 === FU.length ? `diag arm applied: ${uU.join(", ")}` : `diag arm not applied: ${FU.join(", ")}${0===uU.length?"":`; applied: ${uU.join(", ")}`}`
+             })
```

#### 690. `bundles/bloxd.io/main.js` (Changed code · before: `L20125-L20174` → after: `L17008-L17013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17008-L17013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L17008-L17013) · [Before (L20125-L20174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20125-L20174)

```diff
-           function WU(UU, uU, FU, tU) {
-             return oU(AU(UU, uU, FU, tU))
-           }
-           const KU = new class {
-             constructor(UU, uU) {
-               this.ld = UU, this.search = uU, this.chosen = null, this.hK = void 0, this.line = null, this.done = !1, this.send = null
-             }
-             follow(UU) {
-               this.send = UU, this.flush()
-             }
-             noteClient(UU) {
-               const uU = this.forcing();
-               if (null === uU || null !== this.chosen) return;
-               this.chosen = UU;
-               const {
-                 arm: FU
- ... (34 more removed lines; see GitHub link above)
+           function Fd(ss, ds) {
+             return new Vd({
+               type: "catch",
+               innerType: ss,
+               catchValue: "function" === typeof ds ? ds : () => ds
+             })
```

#### 691. `bundles/bloxd.io/main.js` (Changed code · before: `L20178` → after: `L17020-L17024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17020-L17024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L17020-L17024) · [Before (L20178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20178)

```diff
-             return /Android/.test(UU) || "Linux armv81" === uU
+             return new id({
+               type: "pipe",
+               in: ss,
+               out: ds
+             })
```

#### 692. `bundles/bloxd.io/main.js` (Changed code · before: `L20180-L20184` → after: `L17026-L17040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17026-L17040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L17026-L17040) · [Before (L20180-L20184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20180-L20184)

```diff
-           FU.d(uU, {
-             d: () => aU,
-             f: () => tU
-           })
-         }, , , , , , , (UU, uU, FU) => {
+           const pd = fs("ZodMiniCustom", ((ss, ds) => {
+             bj.init(ss, ds), yj.init(ss, ds)
+           }));
+ 
+           function ud(ss) {
+             return function(ss, ds, xs) {
+               return new ss({
+                 type: "custom",
+                 check: "custom",
+                 FE: ds,
+                 ...Rs(xs)
+               })
+             }(pd, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
+           }
+         }, , , , , , (ss, ds, xs) => {
```

#### 693. `bundles/bloxd.io/main.js` (Changed code · before: `L20189-L20190` → after: `L17045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L17045) · [Before (L20189-L20190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20189-L20190)

```diff
-             j: () => NU,
-             k: () => WU,
+             m: () => ws,
```

#### 694. `bundles/bloxd.io/main.js` (Changed code · before: `L20193-L20223` → after: `L17048-L17076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17048-L17076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L17048-L17076) · [Before (L20193-L20223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20193-L20223)

```diff
-           const tU = "___Secure-3PSIDMC",
-             aU = "___Secure-3PSIDMCPT",
-             gU = "guestTokenBackup",
-             pU = `bloxd-${gU}`;
-           let nU = null;
- 
-           function NU() {
-             return nU
-           }
- 
-           function dU(UU) {
-             nU = UU
-           }
- 
-           function AU(UU) {
-             if ("undefined" === typeof document) return null;
- ... (15 more removed lines; see GitHub link above)
+           var fs = xs(817),
+             Bs = xs(827),
+             Gs = xs(831);
+           const Ys = fs.G({
+               safeArea: Bs.g,
+               notificationCanAsk: fs.j(),
+               pushToken: fs.A(fs.X()),
+               privacyOptionsRequired: fs.A(fs.j())
+             }),
+             Xs = fs.G({
+               protocol: fs.E(),
+               platform: fs.p(["ios", "android"]),
+               appVersion: fs.X(),
+               build: fs.X(),
+               capabilities: fs.L(fs.X(), fs.E())
+             }),
+ ... (13 more added lines; see GitHub link above)
```

#### 695. `bundles/bloxd.io/main.js` (Changed code · before: `L20225-L20226` → after: `L17078-L17080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17078-L17080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L17078-L17080) · [Before (L20225-L20226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20225-L20226)

```diff
-           function oU(UU) {
-             return "string" === typeof UU && "" !== UU && "undefined" !== UU ? UU : null
+           function ws(ss, ds) {
+             let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+             return Object.prototype.hasOwnProperty.call(ss.capabilities, ds) && ss.capabilities[ds] >= xs
```

#### 696. `bundles/bloxd.io/main.js` (Changed code · before: `L20228-L20243` → after: `L17082-L17101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17082-L17101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L17082-L17101) · [Before (L20228-L20243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20228-L20243)

```diff
- 
-           function WU(UU) {
-             var uU;
-             const FU = null !== (uU = oU(AU(tU))) && void 0 !== uU ? uU : oU(AU(aU));
-             if (null !== FU) return FU;
-             try {
-               var gU;
-               const uU = null !== (gU = null === UU || void 0 === UU ? void 0 : UU.getItem(pU)) && void 0 !== gU ? gU : null;
-               if (null === uU) return null;
-               try {
-                 return oU(JSON.parse(uU))
-               } catch {
-                 return oU(uU)
-               }
-             } catch {
-               return null
+         }, , , , (ss, ds, xs) => {
+           xs.d(ds, {
+             c: () => Ys,
+             d: () => Gs,
+             g: () => Bs
+           });
+           var fs = xs(817);
+           const Bs = fs.G({
+               top: fs.E(),
+               right: fs.E(),
+               bottom: fs.E(),
+               left: fs.E()
+             }),
+             Gs = {
+               setOrientation: fs.G({
+                 orientation: fs.p(["portrait", "landscape", "default"])
+ ... (4 more added lines; see GitHub link above)
```

#### 697. `bundles/bloxd.io/main.js` (Changed code · before: `L20245-L20251` → after: `L17103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L17103) · [Before (L20245-L20251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20245-L20251)

```diff
-           }
-         }, , , , , , (UU, uU, FU) => {
-           function tU(UU) {
-             let uU = 2166136261;
-             for (let FU = 0; FU < UU.length; FU++) uU = Math.imul(uU ^ UU.charCodeAt(FU), 16777619);
-             return uU = Math.imul(uU ^ uU >>> 16, 2246822507), uU = Math.imul(uU ^ uU >>> 13, 3266489909), (uU ^ uU >>> 16) >>> 0
-           }
+         }, , , , (ss, ds, xs) => {
```

#### 698. `bundles/bloxd.io/main.js` (Changed code · before: `L20254` → after: `L17107-L17124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17107-L17124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L17107-L17124) · [Before (L20254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20254)

```diff
-           })
+           });
+           var fs = xs(817);
+           const Bs = fs.G({
+               token: fs.X(),
+               fromRecovery: fs.j(),
+               accountId: fs.I(fs.X())
+             }),
+             Gs = {
+               store: {
+                 params: fs.G({
+                   token: fs.A(fs.X()),
+                   fromRecovery: fs.j(),
+                   accountId: fs.I(fs.X())
+                 }),
+                 result: fs.G({}),
+                 timeoutMs: 1e4
+ ... (2 more added lines; see GitHub link above)
```

#### 699. `bundles/bloxd.io/main.js` (Changed code · before: `L20257-L20259` → after: `L17127-L17150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17127-L17150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L17127-L17150) · [Before (L20257-L20259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20257-L20259)

```diff
-             b: () => nU,
-             c: () => aU,
-             f: () => pU
+             b: () => rs
+           });
+           var fs = xs(823),
+             Bs = xs(809),
+             Gs = xs(31),
+             Ys = xs(131);
+           const Xs = "appCheck";
+           const rs = function() {
+             if (Ys.currentUrl.hasSearchParam(Xs)) {
+               const ss = "1" === Ys.currentUrl.getSearchParam(Xs);
+               Ys.currentUrl.removeSearchParam(Xs), ss ? Gs.m.setItem(Xs, "1") : Gs.m.removeItem(Xs)
+             }
+             const ss = (0, Bs.c)();
+             return null !== ss ? (0, fs.m)(ss, "appCheck") : !!(0, Bs.f)() || "1" === Gs.m.getItem(Xs) && void 0 !== window.ReactNativeWebView
+           }()
+         }, , (ss, ds, xs) => {
+ ... (8 more added lines; see GitHub link above)
```

#### 700. `bundles/bloxd.io/main.js` (Changed code · before: `L20261` → after: `L17152-L17157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17152-L17157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L17152-L17157) · [Before (L20261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20261)

```diff
-           const tU = "wqMm7LRJ1jI9sp9B6bWKtsw3fJ7j";
+           var fs = xs(842);
+           const Bs = /vmware|svga3d|virtualbox|parallels|hyper-v|qxl|virgl|virtio|red hat|citrix|bochs|qemu|remote display/i,
+             Gs = /microsoft basic render|\bwarp\b/i,
+             Ys = /llvmpipe|softpipe|swrast|lavapipe|software rasterizer/i,
+             Xs = /swiftshader|\bsoftware\b/i,
+             rs = /^(mozilla|webkit|webkit webgl)?$/i;
```

#### 701. `bundles/bloxd.io/main.js` (Changed code · before: `L20264-L20265` → after: `L17160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L17160) · [Before (L20264-L20265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20264-L20265)

```diff
-             let uU = "";
-             return uU += UU[26], uU += tU[9], uU += UU[10], uU += tU[24], uU += UU[15], uU += tU[23], uU += tU[19], uU += tU[16], uU += tU[7], uU += UU[4], uU += UU[12], uU += tU[11], uU += tU[3], uU += UU[31], uU += UU[27], uU += UU[9], uU += UU[29], uU += UU[7], uU += UU[16], u … [truncated]
+             return rs.test(ss.trim())
```

#### 702. `bundles/bloxd.io/main.js` (Changed code · before: `L20269-L20271` → after: `L17163-L17164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17163-L17164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L17163-L17164) · [Before (L20269-L20271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20269-L20271)

```diff
-           function pU(UU, uU, FU) {
-             let tU = "";
-             return tU += gU[30], tU += uU[17], tU += gU[12], tU += gU[129], tU += gU[11], tU += gU[132], tU += gU[6], tU += gU[176], tU += FU[19], tU += uU[16], tU += gU[65], tU += gU[45], tU += gU[67], tU += uU[4], tU += gU[86], tU += uU[0], tU += UU[1], tU += gU[146], tU += gU[ … [truncated]
+           function qs(ss) {
+             return Gs.test(ss) || Ys.test(ss) || Xs.test(ss)
```

#### 703. `bundles/bloxd.io/main.js` (Changed code · before: `L20275-L20285` → after: `L17168-L17170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17168-L17170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L17168-L17170) · [Before (L20275-L20285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20275-L20285)

```diff
-             if (!UU || 250 !== UU.length) return null;
-             let uU = "";
-             if (uU += UU[221], uU += UU[18], uU += UU[226], uU += UU[209], uU += UU[139], uU += UU[150], uU += UU[6], uU += UU[53], uU += UU[181], uU += UU[86], uU += UU[83], uU += UU[4], uU += UU[2], uU += UU[178], uU += UU[202], uU += UU[228], uU += UU[38], uU += UU[174], uU += … [truncated]
-             let FU = "",
-               tU = "",
-               aU = "";
-             return FU += UU[95], FU += UU[16], FU += UU[46], FU += UU[198], FU += UU[195], FU += UU[196], FU += UU[132], FU += UU[72], FU += UU[201], FU += UU[215], FU += UU[26], FU += UU[113], FU += UU[110], FU += UU[77], FU += UU[25], FU += UU[73], FU += UU[210], FU += UU[241], … [truncated]
-               x: FU,
-               y: tU,
-               z: aU
-             }
+             if (null === ss) return "no_webgl";
+             const ds = `${ss.vendor} ${ss.renderer}`;
+             return Bs.test(ds) ? "vm" : ss.majorPerformanceCaveat && (qs(ds) || Es(ss.renderer)) ? "browser_fallback" : Gs.test(ds) ? "no_driver" : Ys.test(ds) ? "mesa" : Xs.test(ds) ? "other_software" : "none"
```

#### 704. `bundles/bloxd.io/main.js` (Changed code · before: `L20287` → after: `L17172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L17172) · [Before (L20287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20287)

```diff
-         }, , , , , , (UU, uU, FU) => {
+ 
```

#### 705. `bundles/bloxd.io/main.js` (Changed code · before: `L20289-L20290` → after: `L17174-L17194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17174-L17194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L17174-L17194) · [Before (L20289-L20290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20289-L20290)

```diff
-             const uU = /\b(?:iOS |iPadOS |FBSV\/)(\d+(?:[_.]\d+)*)/.exec(UU);
-             return null === uU ? null : uU[1].replaceAll("_", ".")
+             return "vm" === ss || fs.f.includes(ss)
+           }
+           const ws = {
+             antiAliasing: !1,
+             pixelScale: 2
+           };
+ 
+           function Ls(ss, ds) {
+             var xs, fs;
+             const Bs = {};
+             (null !== (xs = ss.antiAliasing) && void 0 !== xs ? xs : ds.antiAliasing) && ds.antiAliasing && (Bs.antiAliasing = ss.antiAliasing);
+             const Gs = null !== (fs = ss.pixelScale) && void 0 !== fs ? fs : ds.pixelScale;
+             return Gs < ws.pixelScale && Gs === ds.pixelScale && (Bs.pixelScale = ss.pixelScale), Bs
+           }
+ 
+           function Vs(ss, ds, xs) {
+ ... (5 more added lines; see GitHub link above)
```

#### 706. `bundles/bloxd.io/main.js` (Changed code · before: `L20294-L20295` → after: `L17203-L17211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17203-L17211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L17203-L17211) · [Before (L20294-L20295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20294-L20295)

```diff
-             d: () => tU,
-             g: () => gU
+             f: () => is,
+             h: () => rs,
+             l: () => Es,
+             p: () => qs,
+             q: () => fs,
+             r: () => Xs,
+             t: () => ws,
+             x: () => Fs,
+             z: () => Bs
```

#### 707. `bundles/bloxd.io/main.js` (Changed code · before: `L20297` → after: `L17213-L17216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17213-L17216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L17213-L17216) · [Before (L20297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20297)

```diff
-           const aU = 26;
+           const fs = ["intel", "nvidia", "qualcomm", "amd", "arm", "apple", "samsung", "powervr", "other", "_unloaded"],
+             Bs = ["rust_webgpu", "rust_webgl2", "rust_webgl1"],
+             Gs = ["1", "2", "webgpu"],
+             Ys = [...Gs, ...Bs, "_unloaded"];
```

#### 708. `bundles/bloxd.io/main.js` (Changed code · before: `L20300-L20303` → after: `L17219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L17219) · [Before (L20300-L20303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20300-L20303)

```diff
-             var uU, FU, gU;
-             const pU = null !== (uU = null !== (FU = tU(UU)) && void 0 !== FU ? FU : null === (gU = /\bVersion\/(\d+)/.exec(UU)) || void 0 === gU ? void 0 : gU[1]) && void 0 !== uU ? uU : null,
-               nU = null === pU ? NaN : parseInt(pU, 10);
-             return Number.isNaN(nU) || nU < aU ? null : nU
+             return Bs.includes(ss)
```

#### 709. `bundles/bloxd.io/main.js` (Changed code · before: `L20305` → after: `L17221-L17231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17221-L17231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L17221-L17231) · [Before (L20305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20305)

```diff
-         }, , , , , , (UU, uU, FU) => {
+           const rs = ["cap", "high_refresh_main_saturated", "high_refresh_main_partial", "high_refresh_downstream", "high_refresh_unclear", "throttled", "main_saturated", "main_partial", "downstream", "unclear", "unknown", "_unloaded"],
+             Es = ["windows_intel_low", "windows_intel_mid", "windows_intel_arc_igpu", "windows_intel_discrete", "windows_intel_unknown", "windows_nvidia", "windows_amd", "mac_apple", "mac_other", "chromeos_intel", "chromeos_other", "android_qualcomm", "android_arm", "android_othe … [truncated]
+             qs = ["mali_midgard", "mali_bifrost", "mali_valhall", "mali_5th_gen", "adreno_3_5", "adreno_6", "adreno_7", "adreno_8", "powervr_rogue", "powervr_b_d", "intel_gen7_8", "intel_gen9", "intel_gen11", "intel_xe_lp", "intel_xe_lpg_plus", "intel_arc", "nvidia_pre_turing", " … [truncated]
+             Ns = ["under_1", "1_to_2", "2_to_4", "4_plus", "_unloaded"],
+             Ks = ["on", "off", "auto_off", "_unloaded"],
+             ws = ["850_or_less", "851_1250", "1251_1700", "1701_plus", "_unloaded"],
+             Ls = ["none", "compatibility_mode", "not_requested", "webgl_holdback", "off_after_loss", "old_intel_driver", "intel_gen9", "gpu_class_webgl", "gpu_wasm_arm", "safari_26", "safari_27", "ios_27", "few_wasm_memories", "no_webgpu_api", "no_adapter", "compatibility_held",  … [truncated]
+             Vs = ["none", "hidden", "visible", "_unloaded"],
+             Fs = ["none", "browser_fallback", "no_driver", "mesa", "other_software", "vm", "no_webgl", "not_probed", "_unloaded"],
+             is = ["browser_fallback", "no_driver", "mesa", "other_software"]
+         }, , , , (ss, ds, xs) => {
```

#### 710. `bundles/bloxd.io/main.js` (Changed code · before: `L20307` → after: `L17233-L17238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17233-L17238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L17233-L17238) · [Before (L20307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20307)

```diff
-             c: () => AU,
+             C: () => Xs,
+             F: () => qs,
+             J: () => Gs,
+             M: () => Vs,
+             O: () => rs,
+             d: () => Ks,
```

#### 711. `bundles/bloxd.io/main.js` (Changed code · before: `L20311-L20312` → after: `L17244-L17247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17244-L17247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L17244-L17247) · [Before (L20311-L20312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20311-L20312)

```diff
-             m: () => WU,
-             p: () => bU
+             o: () => Fs,
+             s: () => Os,
+             w: () => is,
+             y: () => Ns
```

#### 712. `bundles/bloxd.io/main.js` (Changed code · before: `L20314-L20319` → after: `L17249-L17263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17249-L17263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L17249-L17263) · [Before (L20314-L20319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20314-L20319)

```diff
-           var tU = FU(301),
-             aU = FU(101),
-             gU = FU(831),
-             pU = FU(845);
-           const nU = 27,
-             NU = 26;
+           var fs = xs(849);
+           const Bs = "_unloaded",
+             Gs = ["mobile", "tablet", "desktop", "_unloaded"],
+             Ys = ["touchOnly", "mouseOnly", "hybrid", "_unloaded"],
+             Xs = ["windows", "macos", "linux", "android", "ios", "chrome_os", "other", "_unloaded"],
+             rs = ["portalCrossPromotion", "other", "_unloaded"],
+             Es = ["homePageDiscover", "homePageSearch", "homePageRecentlyPlayed", "gameInformationPageDirect", "friendJoin", "friendOnlineToast", "sameNetworkJoin", "partyJoin", "gameInvite", "customGamesBrowse", "customGamePlace", "studioLeaderboard", "customLobbyCard", "worldCr … [truncated]
+             qs = ["in_wasm", "wasm_stopped", "_unloaded"],
+             Ns = ["wasm", "none", "_unloaded"],
+             Ks = ["ready", "timeout", "unsupported", "fetch_failed", "integrity_failed", "compile_failed", "instantiate_failed", "call_failed", "_unloaded"],
+             ws = ["0.5_or_less", "1", "2", "4", "8_plus", "unreported", "_unloaded"],
+             Ls = ["1_2", "3_4", "5_6", "7_8", "9_12", "13_16", "17_plus", "unreported", "_unloaded"],
+             Vs = ["60_or_less", "61_90", "91_120", "121_165", "166_plus", "_unloaded"],
+             Fs = ["iphone_6gb", "iphone", "ipad_m", "ipad", "not_ios", "_unloaded"],
+             is = ["ad", "no_ad", "_unloaded"];
```

#### 713. `bundles/bloxd.io/main.js` (Changed code · before: `L20322-L20366` → after: `L17266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L17266) · [Before (L20322-L20366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20322-L20366)

```diff
-             const uU = null === UU ? NaN : parseInt(UU, 10);
-             return Number.isNaN(uU) ? null : uU
-           }
- 
-           function AU(UU, uU, FU, tU) {
-             if ("ios" !== UU) return !1;
-             if (FU) return function(UU) {
-               const uU = dU(UU);
-               return null === uU || uU >= nU
-             }(tU);
-             const aU = (0, gU.g)(uU);
-             return null === aU || aU >= nU
-           }
- 
-           function oU(UU, uU, FU) {
-             return "ios" === UU && uU && dU(FU) === NU
- ... (29 more removed lines; see GitHub link above)
+             return fs.H.some((ds => ds === ss))
```

#### 714. `bundles/bloxd.io/main.js` (Changed code · before: `L20370` → after: `L17345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L17345) · [Before (L20370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20370)

```diff
-             return UU && !xU()
+             return `queued_${Math.min(ss,Hs)}`
```

#### 715. `bundles/bloxd.io/main.js` (Changed code · before: `L20372` → after: `L17347-L17391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17347-L17391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L17347-L17391) · [Before (L20372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20372)

```diff
-         }, , , , , , , , (UU, uU, FU) => {
+           const Ts = Object.keys({
+               "0.5_or_less": !0,
+               1: !0,
+               2: !0,
+               4: !0,
+               "8_plus": !0,
+               unreported: !0
+             }),
+             ys = ["previews", "build", "load", "core"],
+             Zs = ["none", "compiling", "compiled"],
+             Cs = ["RangeError", "RuntimeError", "LinkError", "CompileError", "TypeError", "Error", "other"],
+             As = ["ok", "fetch", "timeout", "integrity", "compile", "call", ...Cs.flatMap((ss => [`instantiate_${ss}`, `core_${ss}`]))],
+             zs = ys.flatMap((ss => Zs.flatMap((ds => Ts.map((xs => `${ss}:${ds}:${xs}`)))))),
+             as = As.flatMap((ss => Ts.map((ds => `${ss}:${ds}`)))),
+             ls = ["wait_link", "wait_terrain", "wait_held", "wait_other", "wait_gaps", "wait_gap_ms", "wait_startup", "wait_total"],
+             os = ["phase_chunk", "phase_start", "phase_pack_begin", "phase_pack", "phase_gate", "phase_ahead_sent", "phase_ahead_answered", "phase_prepared", "phase_join_started", "phase_libs", "phase_own_answered", "phase_taken"],
+ ... (29 more added lines; see GitHub link above)
```

#### 716. `bundles/bloxd.io/main.js` (Changed code · before: `L20375-L20376` → after: `L17394-L17400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17394-L17400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L17394-L17400) · [Before (L20375-L20376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20375-L20376)

```diff
-             d: () => bU,
-             e: () => vU
+             e: () => fs,
+             g: () => Bs,
+             j: () => Ys,
+             m: () => Es,
+             n: () => rs,
+             r: () => qs,
+             u: () => Gs
```

#### 717. `bundles/bloxd.io/main.js` (Changed code · before: `L20378-L20428` → after: `L17402-L17425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17402-L17425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L17402-L17425) · [Before (L20378-L20428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20378-L20428)

```diff
-           var tU = FU(209),
-             aU = FU(101),
-             gU = FU(147),
-             pU = FU(112),
-             nU = FU(34);
-           const NU = "deviceId",
-             dU = "deviceInstalledAt",
-             AU = "iosVersion",
-             oU = "mobileAppInstall",
-             WU = "mobileAppIosVersion",
-             KU = /^\d+(\.\d+){0,2}$/;
- 
-           function xU(UU) {
-             const {
-               deviceId: uU,
-               installedAtMs: FU
- ... (35 more removed lines; see GitHub link above)
+           const fs = ["wasm", "js"],
+             Bs = ["arm", "x86"],
+             Gs = 16,
+             Ys = {
+               operatingSystem: "xY",
+               platformType: "DG",
+               gpuVendor: "sY",
+               gpuFamily: "YY",
+               softwareRenderer: "pY",
+               iosDeviceClass: "WY",
+               deviceMemory: "RY",
+               screenResolutionBand: "HY",
+               refreshHzBand: "bY",
+               renderBackend: "jY",
+               webgpuFallbackReason: "VY",
+               antiAliasing: "cY",
+ ... (8 more added lines; see GitHub link above)
```

#### 718. `bundles/bloxd.io/main.js` (Changed code · before: `L20431-L20433` → after: `L17428-L17432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17428-L17432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L17428-L17432) · [Before (L20431-L20433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20431-L20433)

```diff
-             f: () => bU,
-             j: () => qU,
-             k: () => LU
+             e: () => Ys,
+             h: () => Es,
+             l: () => qs,
+             n: () => Gs,
+             o: () => rs
```

#### 719. `bundles/bloxd.io/main.js` (Changed code · before: `L20435-L20453` → after: `L17434-L17903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17434-L17903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L17434-L17903) · [Before (L20435-L20453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20435-L20453)

```diff
-           var tU = FU(371),
-             aU = FU(858),
-             gU = FU(34),
-             pU = FU(862);
-           const nU = "ios27WebGpuPause",
-             NU = "ios26AppPackPause",
-             dU = "shaderPackPauseNoticed",
-             AU = ["packNoticeDue", "webGpuNoticeDue", "bothNoticeDue", "paused"];
- 
-           function oU(UU, uU, FU, tU) {
-             return UU ? (aU = uU, AU.includes(aU) ? uU : FU ? tU ? "bothNoticeDue" : "packNoticeDue" : tU ? "webGpuNoticeDue" : null) : null;
-             var aU
-           }
-           let WU = null,
-             KU = null;
- 
- ... (3 more removed lines; see GitHub link above)
+           var fs = xs(418),
+             Bs = xs(429);
+           const Gs = {
+               standing: [0, 0, 0],
+               sitting: [0, -.25, 0],
+               zombie: [0, 0, 0],
+               gliding: [0, -.25, 0],
+               driving: [0, -.25, 0],
+               sleeping: [0, -.58, 0],
+               riding: [0, -.25, 0]
+             },
+             Ys = {
+               droppedBlockSize: .3,
+               uV: .5,
+               gV: 1.8,
+               playerHitboxHeights: {
+ ... (454 more added lines; see GitHub link above)
```

#### 720. `bundles/bloxd.io/main.js` (Changed code · before: `L20456-L20478` → after: `L17906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L17906) · [Before (L20456-L20478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20456-L20478)

```diff
-             KU = UU;
-             try {
-               const uU = xU(UU),
-                 FU = gU.g.getItem(uU),
-                 nU = "guard" === UU && (!0 === gU.g.getItem(tU.sc) || !0 === gU.g.getItem(pU.b)),
-                 NU = !(!0 === gU.g.getItem(dU)) && !0 === gU.g.getItem(aU.b);
-               WU = oU(null !== UU, FU, NU, nU), null !== WU && WU !== FU && ("guard" === UU && (gU.g.removeItem(tU.sc), gU.g.removeItem(pU.b)), gU.g.setItem(uU, WU))
-             } catch (uU) {
-               console.error("Failed to read the iOS 27 WebGPU pause", uU)
-             }
-           }
- 
-           function eU() {
-             return null !== KU
-           }
- 
- ... (7 more removed lines; see GitHub link above)
+             return ss < Xs.serverDisconnected.code
```

#### 721. `bundles/bloxd.io/main.js` (Changed code · before: `L20480-L20499` → after: `L17908-L17913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17908-L17913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L17908-L17913) · [Before (L20480-L20499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20480-L20499)

```diff
-         }, , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             b: () => tU
-           });
-           const tU = "shaderPackActive"
-         }, , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             b: () => tU
-           });
-           const tU = "useWebGpu"
-         }, , , (UU, uU, FU) => {
-           FU.d(uU, {
-             e: () => aU
-           });
-           var tU = FU(869);
-           const aU = "undefined" !== typeof navigator && (gU = navigator.userAgent, (0, tU.d)(gU));
- ... (4 more removed lines; see GitHub link above)
+           const qs = atob("I0lW"),
+             Ns = new Set;
+           for (const Ks in Xs) {
+             const ss = Xs[Ks].code;
+             if (Ns.has(ss)) throw new Error(`Duplicate leave code: ${ss}`);
+             Ns.add(ss)
```

#### 722. `bundles/bloxd.io/main.js` (Changed code · before: `L20514-L20633` → after: `L17916-L17921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17916-L17921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L17916-L17921) · [Before (L20514-L20633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20514-L20633)

```diff
-           FU.d(uU, {
-             c: () => pU,
-             e: () => tU,
-             i: () => gU,
-             j: () => aU
-           });
-           const tU = 30,
-             aU = 10,
-             gU = 120,
-             pU = 5
-         }, , (UU, uU, FU) => {
-           FU.d(uU, {
-             d: () => oU,
-             f: () => LU,
-             g: () => eU,
-             k: () => xU
- ... (104 more removed lines; see GitHub link above)
+           xs.r(ds), xs.d(ds, {
+             canonicaliseZonesWhenIdle: () => Os,
+             countryTimezones: () => qs,
+             isTimezoneCountryOneOf: () => ps,
+             shouldUseUkPrivacyPolicy: () => us,
+             ukCountryCodes: () => Ns
```

#### 723. `bundles/bloxd.io/main.js` (Changed code · before: `L20635-L20649` → after: `L17923-L18017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17923-L18017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L17923-L18017) · [Before (L20635-L20649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20635-L20649)

```diff
-           var tU = FU(825),
-             aU = FU(761),
-             gU = FU(152),
-             pU = FU(163),
-             nU = FU(34),
-             NU = FU(888);
-           const dU = "guestBackupUnreadGuest";
-           var AU = FU(101),
-             oU = FU(328),
-             WU = FU(814);
-           const KU = "recoveredGuestId",
-             xU = "recoveredGuestIdPT",
-             LU = {
-               partitioned: !0
-             };
+           var fs = xs(870),
+             Bs = xs.n(fs),
+             Gs = xs(872),
+             Ys = xs.n(Gs),
+             Xs = xs(878),
+             rs = xs.n(Xs),
+             Es = xs(883);
+           Bs().extend(Ys()), Bs().extend(rs());
+           const qs = {
+               AT: ["Europe/Vienna"],
+               BE: ["Europe/Brussels"],
+               BG: ["Europe/Sofia"],
+               HR: ["Europe/Zagreb"],
+               CY: ["Asia/Famagusta", "Asia/Nicosia"],
+               CZ: ["Europe/Prague"],
+               DK: ["Europe/Copenhagen"],
+ ... (79 more added lines; see GitHub link above)
```

#### 724. `bundles/bloxd.io/main.js` (Changed code · before: `L20652-L20665` → after: `L18020-L18025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18020-L18025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18020-L18025) · [Before (L20652-L20665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20652-L20665)

```diff
-             const uU = nU.c.getItem(UU);
-             return (0, nU.r)(uU) ? uU : null
-           }
- 
-           function bU() {
-             const UU = nU.g.getItem(WU.d);
-             return "string" === typeof UU ? UU : null
-           }
- 
-           function qU(UU, uU) {
-             const FU = eU(UU);
-             return null === FU ? null : {
-               token: FU,
-               recoveredGuestId: eU(uU)
+             try {
+               return new Intl.DateTimeFormat("en", {
+                 timeZone: ss
+               }).resolvedOptions().timeZone
+             } catch {
+               return null
```

#### 725. `bundles/bloxd.io/main.js` (Changed code · before: `L20669-L20709` → after: `L18031-L18033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18031-L18033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18031-L18033) · [Before (L20669-L20709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20669-L20709)

```diff
-           function CU() {
-             var UU, uU;
-             return null !== (UU = null !== (uU = qU(WU.e, KU)) && void 0 !== uU ? uU : qU(WU.i, xU)) && void 0 !== UU ? UU : function() {
-               const UU = bU(),
-                 uU = nU.g.getItem(KU);
-               return null === UU ? null : {
-                 token: UU,
-                 recoveredGuestId: "string" === typeof uU ? uU : null
-               }
-             }()
-           }
- 
-           function vU() {
-             var UU, uU;
-             return null !== (UU = null === (uU = CU()) || void 0 === uU ? void 0 : uU.token) && void 0 !== UU ? UU : null
-           }
- ... (25 more removed lines; see GitHub link above)
+           function Vs(ss, ds) {
+             let xs = Ls.get(ds);
+             return void 0 === xs && (xs = Ks(ds), null === xs && console.error(`LocationDetection: "${ds}" (listed for ${ss}) is not a timezone this browser recognises`), Ls.set(ds, xs)), xs
```

#### 726. `bundles/bloxd.io/main.js` (Changed code · before: `L20713-L20722` → after: `L18037-L18038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18037-L18038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18037-L18038) · [Before (L20713-L20722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20713-L20722)

```diff
-             const FU = CU(),
-               tU = {
-                 token: UU,
-                 recoveredGuestId: uU ? sU(UU) : UU === (null === FU || void 0 === FU ? void 0 : FU.token) ? FU.recoveredGuestId : null
-               };
-             PU(WU.e, KU, tU), (0, oU.f)() ? eU(WU.e) === UU ? function() {
-               null !== eU(WU.i) && nU.c.removeItem(WU.i, LU);
-               null !== eU(xU) && nU.c.removeItem(xU, LU);
-               null !== bU() && (nU.g.removeItem(WU.d), nU.g.removeItem(KU))
-             }() : (PU(WU.i, xU, tU, LU), hU(tU)) : (0, AU.isMobileApp)() && hU(tU)
+             var xs;
+             return (null !== (xs = ws[ss]) && void 0 !== xs ? xs : []).some((xs => Vs(ss, xs) === ds))
```

#### 727. `bundles/bloxd.io/main.js` (Changed code · before: `L20726` → after: `L18042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18042) · [Before (L20726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20726)

```diff
-             (0, WU.o)(null), EU(UU, uU.fromRecovery), jU.keep(cU(UU))
+             return ss.some((ss => Fs(ss, ds)))
```

#### 728. `bundles/bloxd.io/main.js` (Changed code · before: `L20730-L20735` → after: `L18046-L18059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18046-L18059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18046-L18059) · [Before (L20730-L20735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20730-L20735)

```diff
-             var uU;
-             return {
-               token: UU,
-               fromRecovery: null !== zU(UU),
-               accountId: null !== (uU = sU(UU)) && void 0 !== uU ? uU : void 0
-             }
+             const ds = [...new Set([...ss, ...Object.keys(ws)])].flatMap((ss => {
+               var ds;
+               return (null !== (ds = ws[ss]) && void 0 !== ds ? ds : []).map((ds => ({
+                 code: ss,
+                 zone: ds
+               })))
+             }));
+             let xs = 0;
+             const fs = ss => {
+               const Bs = Math.min(xs + 8, ds.length);
+               for (; xs < Bs && ss.timeRemaining() > 0;) Vs(ds[xs].code, ds[xs].zone), xs++;
+               xs < ds.length && (0, Es.d)(fs)
+             };
+             (0, Es.d)(fs)
```

#### 729. `bundles/bloxd.io/main.js` (Changed code · before: `L20739-L20741` → after: `L18063-L18066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18063-L18066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18063-L18066) · [Before (L20739-L20741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20739-L20741)

```diff
-             var uU, FU;
-             const tU = null !== (uU = null === (FU = CU()) || void 0 === FU ? void 0 : FU.recoveredGuestId) && void 0 !== uU ? uU : null;
-             return null !== tU && sU(UU) === tU ? tU : null
+             const ds = Ks(Bs().tz.guess());
+             if (null === ds || !is(ss, ds)) return !1;
+             const xs = Object.keys(ws).find((ss => Fs(ss, ds)));
+             return void 0 !== xs && ss.includes(xs)
```

#### 730. `bundles/bloxd.io/main.js` (Changed code · before: `L20743-L20745` → after: `L18068-L18070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18068-L18070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18068-L18070) · [Before (L20743-L20745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20743-L20745)

```diff
- 
-           function JU() {
-             return (0, WU.o)(null), nU.c.removeItem(WU.e), nU.c.removeItem(KU), nU.c.removeItem(WU.i, LU), nU.c.removeItem(xU, LU), nU.g.removeItem(WU.d), nU.g.removeItem(KU), jU.keep(null)
+           const us = () => {
+             const ss = Ks(Bs().tz.guess());
+             return null !== ss && is(Ns, ss)
```

#### 731. `bundles/bloxd.io/main.js` (Changed code · before: `L20747-L20774` → after: `L18072-L18097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18072-L18097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18072-L18097) · [Before (L20747-L20774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20747-L20774)

```diff
-           const SU = "undefined" !== typeof window,
-             ZU = SU ? (0, gU.d)() : null,
-             jU = new class {
-               constructor(UU, uU, FU, tU, aU) {
-                 this.loadBridge = UU, this.page = uU, this.appHello = FU, this.repliesWithHello = tU, this.read = !1, this.conflicting = null, this.ld = void 0, this.wanted = void 0, this.lastStore = Promise.resolve(), this.listeners = new Set, this.markReplied = () => {}, this.r … [truncated]
-                   this.markReplied = UU
-                 })), this.replyWait = null, this.switchedOff = !1, void 0 !== aU && this.take(aU)
-               }
-               state() {
-                 return null !== this.conflicting ? "conflict" : this.read ? "known" : this.mayHoldUnseenGuest() ? "unread" : "none"
-               }
-               keepsGuestLogin() {
-                 return !this.switchedOff && this.listsGuestBackup()
-               }
-               policyApplied(UU) {
-                 this.switchedOff = UU, this.changed()
- ... (12 more removed lines; see GitHub link above)
+         }, , , , , , , , , function(ss) {
+           ss.exports = function() {
+             var ss = 1e3,
+               ds = 6e4,
+               xs = 36e5,
+               fs = "millisecond",
+               Bs = "second",
+               Gs = "minute",
+               Ys = "hour",
+               Xs = "day",
+               rs = "week",
+               Es = "month",
+               qs = "quarter",
+               Ns = "year",
+               Ks = "date",
+               ws = "Invalid Date",
+ ... (10 more added lines; see GitHub link above)
```

#### 732. `bundles/bloxd.io/main.js` (Changed code · before: `L20776-L20809` → after: `L18099-L18149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18099-L18149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18099-L18149) · [Before (L20776-L20809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20776-L20809)

```diff
-               }
-               helloAnswered(UU) {
-                 let {
-                   state: uU,
-                   guestToken: FU,
-                   ...tU
-                 } = UU;
-                 this.appHello = tU, this.markReplied(!this.read && void 0 !== FU && this.take(FU)), this.changed(), this.sync()
-               }
-               waitForReply() {
-                 return this.replyWait ??= new Promise((UU => {
-                   let uU = null,
-                     FU = !1;
-                   const tU = tU => {
-                       var gU;
-                       FU || (FU = !0, clearTimeout(aU), null === (gU = uU) || void 0 === gU || gU.stop(), UU(tU))
- ... (18 more removed lines; see GitHub link above)
+               },
+               is = function(ss, ds, xs) {
+                 var fs = String(ss);
+                 return !fs || fs.length >= ds ? ss : "" + Array(ds + 1 - fs.length).join(xs) + ss
+               },
+               Os = {
+                 s: is,
+                 z: function(ss) {
+                   var ds = -ss.utcOffset(),
+                     xs = Math.abs(ds),
+                     fs = Math.floor(xs / 60),
+                     Bs = xs % 60;
+                   return (ds <= 0 ? "+" : "-") + is(fs, 2, "0") + ":" + is(Bs, 2, "0")
+                 },
+                 m: function ss(ds, xs) {
+                   if (ds.date() < xs.date()) return -ss(xs, ds);
+ ... (35 more added lines; see GitHub link above)
```

#### 733. `bundles/bloxd.io/main.js` (Changed code · before: `L20811-L20816` → after: `L18151-L18159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18151-L18159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18151-L18159) · [Before (L20811-L20816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20811-L20816)

```diff
-                 const uU = null === (UU = this.page.stored()) || void 0 === UU ? void 0 : UU.accountId,
-                   FU = this.switchedOff ? null : this.conflicting;
-                 return null === FU || void 0 === uU ? null : {
-                   pageAccountId: uU,
-                   backup: FU,
-                   unread: nU.g.getItem(dU) === uU
+                 if (!ds) return ps;
+                 if ("string" == typeof ds) {
+                   var Gs = ds.toLowerCase();
+                   us[Gs] && (Bs = Gs), xs && (us[Gs] = xs, Bs = Gs);
+                   var Ys = ds.split("-");
+                   if (!Bs && Ys.length > 1) return ss(Ys[0])
+                 } else {
+                   var Xs = ds.name;
+                   us[Xs] = ds, Bs = Xs
```

#### 734. `bundles/bloxd.io/main.js` (Changed code · before: `L20819-L20829` → after: `L18440-L18527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18440-L18527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18440-L18527) · [Before (L20819-L20829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20819-L20829)

```diff
-               settle() {
-                 this.conflicting = null;
-                 const UU = this.page.stored();
-                 return null === UU ? Promise.resolve() : this.keep(UU)
-               }
-               keep(UU) {
-                 var uU, FU;
-                 return null !== UU && UU.accountId === (null === (uU = this.conflicting) || void 0 === uU ? void 0 : uU.accountId) && (null === (FU = this.page.stored()) || void 0 === FU ? void 0 : FU.accountId) === UU.accountId && (this.conflicting = null), this.wanted = UU, thi … [truncated]
-               }
-               sync() {
-                 return this.lastStore = this.lastStore.then((() => this.store())), this.lastStore
+             })), Ss.extend = function(ss, ds) {
+               return ss.$i || (ss(ds, Ws, Ss), ss.$i = !0), Ss
+             }, Ss.locale = Rs, Ss.isDayjs = es, Ss.unix = function(ss) {
+               return Ss(1e3 * ss)
+             }, Ss.en = us[ps], Ss.Ls = us, Ss.p = {}, Ss
+           }()
+         }, , function(ss) {
+           ss.exports = function() {
+             var ss = "minute",
+               ds = /[+-]\d\d(?::?\d\d)?/g,
+               xs = /([+-]|\d\d)/g;
+             return function(fs, Bs, Gs) {
+               var Ys = Bs.prototype;
+               Gs.utc = function(ss) {
+                 return new Bs({
+                   date: ss,
+ ... (72 more added lines; see GitHub link above)
```

#### 735. `bundles/bloxd.io/main.js` (Changed code · before: `L20831-L20842` → after: `L18529-L18571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18529-L18571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18529-L18571) · [Before (L20831-L20842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20831-L20842)

```diff
-               async store() {
-                 const UU = this.wanted;
-                 if (!(void 0 === UU || "known" !== this.state() || this.switchedOff && null !== UU)) {
-                   try {
-                     const uU = await this.loadBridge();
-                     if (await uU.ready, !this.listsGuestBackup() || this.holds(UU)) return;
-                     await uU.request("guestBackup.store", null !== UU && void 0 !== UU ? UU : {
-                       token: null,
-                       fromRecovery: !1
-                     }), this.ld = UU, null !== UU && UU.accountId === nU.g.getItem(dU) && nU.g.removeItem(dU)
-                   } catch (uU) {
-                     this.ld = void 0, console.error("The app's guest token backup may keep an outdated token, as storing the current one failed:", uU)
+             }
+           }()
+         }, , , , , , function(ss) {
+           ss.exports = function() {
+             var ss = {
+                 year: 0,
+                 month: 1,
+                 day: 2,
+                 hour: 3,
+                 minute: 4,
+                 second: 5
+               },
+               ds = {};
+             return function(xs, fs, Bs) {
+               var Gs, Ys = function(ss, xs, fs) {
+                   void 0 === fs && (fs = {});
+ ... (27 more added lines; see GitHub link above)
```

#### 736. `bundles/bloxd.io/main.js` (Changed code · before: `L20844-L20864` → after: `L18573-L18633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18573-L18633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18573-L18633) · [Before (L20844-L20864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20844-L20864)

```diff
-                   this.changed()
-                 }
-               }
-               holds(UU) {
-                 const uU = this.ld;
-                 return void 0 === uU || null === UU || null === uU ? uU === UU : uU.token === UU.token && uU.fromRecovery === UU.fromRecovery && uU.accountId === UU.accountId
-               }
-               take(UU) {
-                 this.read = !0, this.ld = UU;
-                 const uU = null === UU ? null : this.page.idOf(UU.token);
-                 null !== UU && null === uU && console.warn("The app's guest token backup holds a token that doesn't decode, so the page starts a new guest");
-                 const FU = null === UU || null === uU ? null : {
-                     ...UU,
-                     accountId: uU
-                   },
-                   tU = this.page.stored();
- ... (5 more removed lines; see GitHub link above)
+                   var Ks = Gs[3],
+                     ws = 24 === Ks ? 0 : Ks,
+                     Ls = Gs[0] + "-" + Gs[1] + "-" + Gs[2] + " " + ws + ":" + Gs[4] + ":" + Gs[5] + ":000",
+                     Vs = +ds;
+                   return (Bs.utc(Ls).valueOf() - (Vs -= Vs % 1e3)) / 6e4
+                 },
+                 rs = fs.prototype;
+               rs.tz = function(ss, ds) {
+                 void 0 === ss && (ss = Gs);
+                 var xs, fs = this.utcOffset(),
+                   Ys = this.toDate(),
+                   Xs = Ys.toLocaleString("en-US", {
+                     timeZone: ss
+                   }),
+                   rs = Math.round((Ys - new Date(Xs)) / 1e3 / 60),
+                   Es = 15 * -Math.round(Ys.getTimezoneOffset() / 15) - rs;
+ ... (45 more added lines; see GitHub link above)
```

#### 737. `bundles/bloxd.io/main.js` (Changed code · before: `L20866-L20867` → after: `L18635-L18658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18635-L18658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18635-L18658) · [Before (L20866-L20867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20866-L20867)

```diff
-               listsGuestBackup() {
-                 return null !== this.appHello && (0, pU.k)(this.appHello, "guestBackup")
+             }
+           }()
+         }, , , , , (ss, ds, xs) => {
+           xs.d(ds, {
+             d: () => Bs
+           });
+           const fs = {
+               timeRemaining: () => 1 / 0
+             },
+             Bs = function(ss) {
+               var ds;
+               let {
+                 timeoutMs: xs
+               } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+               const Bs = globalThis,
+                 Gs = null !== (ds = Bs.nativeRequestIdleCallback) && void 0 !== ds ? ds : Bs.requestIdleCallback,
+ ... (8 more added lines; see GitHub link above)
```

#### 738. `bundles/bloxd.io/main.js` (Changed code · before: `L20869-L20870` → after: `L18660-L18664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18660-L18664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18660-L18664) · [Before (L20869-L20870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20869-L20870)

```diff
-               changed() {
-                 for (const UU of this.listeners) UU()
+               const Xs = setTimeout((() => {
+                 ss(fs)
+               }), 100);
+               return () => {
+                 clearTimeout(Xs)
```

#### 739. `bundles/bloxd.io/main.js` (Changed code · before: `L20872-L20905` → after: `L18666-L18667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18666-L18667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18666-L18667) · [Before (L20872-L20905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20872-L20905)

```diff
-             }((async () => (await Promise.resolve().then((() => FU(2085)))).appBridge), {
-               stored: () => {
-                 const UU = vU();
-                 return null === UU ? null : cU(UU)
-               },
-               restore: UU => {
-                 let {
-                   token: uU,
-                   fromRecovery: FU
-                 } = UU;
-                 EU(uU, FU)
-               },
-               idOf: sU
-             }, ZU, SU && null === ZU && (0, gU.h)(), SU ? (0, gU.l)() : void 0),
-             QU = null === vU(),
-             rU = QU && "unread" === jU.state() ? jU.waitForReply() : Promise.resolve(!1),
- ... (18 more removed lines; see GitHub link above)
+             }
+         }, , (ss, ds, xs) => {
```

#### 740. `bundles/bloxd.io/main.js` (Changed code · before: `L20909` → after: `L18670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18670) · [Before (L20909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20909)

```diff
-             f: () => tU,
+             e: () => Ks,
```

#### 741. `bundles/bloxd.io/main.js` (Changed code · before: `L20912-L20978` → after: `L18673-L18677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18673-L18677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18673-L18677) · [Before (L20912-L20978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20912-L20978)

```diff
- 
-           function tU() {
-             return "undefined" !== typeof document && document.hidden
-           }
-           class aU extends Error {}
-           class gU {
-             constructor(UU, uU) {
-               let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tU;
-               this.ms = UU, this.onExpired = uU, this.hidden = FU, this.left = 0, this.last = 0, this.visible = !0, this.timer = null, this.restart()
-             }
-             restart() {
-               this.stop(), this.left = this.ms, this.last = performance.now(), this.visible = !this.hidden(), this.timer = setInterval((() => {
-                 this.Bo()
-               }), 250)
-             }
-             elapsedMs() {
- ... (51 more removed lines; see GitHub link above)
+           var fs = xs(892),
+             Bs = xs(898),
+             Gs = xs(117),
+             Ys = xs(904),
+             Xs = xs(801);
```

#### 742. `bundles/bloxd.io/main.js` (Changed code · before: `L20982-L20990` → after: `L18681-L18686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18681-L18686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18681-L18686) · [Before (L20982-L20990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20982-L20990)

```diff
-             return "undefined" !== typeof window && "function" === typeof window.addEventListener && "undefined" !== typeof document && !!document.documentElement
-           }
- 
-           function oU(UU, uU) {
-             return UU > 0 && uU >= UU
-           }
- 
-           function WU() {
-             return AU() && (0, tU.d)(oU)
+             var ss, ds, xs, Bs;
+             if ((0, Ys.h)()) return !1;
+             if (null !== rs) return rs;
+             if ("intel" !== (0, Gs.getGpuVendor)()) return !0;
+             const Es = null !== (ss = null !== (ds = null === (xs = (0, Xs.o)()) || void 0 === xs ? void 0 : xs.renderer) && void 0 !== ds ? ds : null === (Bs = (0, Xs.z)()) || void 0 === Bs ? void 0 : Bs.renderer) && void 0 !== ss ? ss : "";
+             return ws((0, fs.j)(Es).family)
```

#### 743. `bundles/bloxd.io/main.js` (Changed code · before: `L20995-L21012` → after: `L18690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18690) · [Before (L20995-L21012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L20995-L21012)

```diff
-             return "undefined" !== typeof HTMLElement && UU instanceof HTMLElement && (!(!UU.isContentEditable && "TEXTAREA" !== UU.tagName) || "INPUT" === UU.tagName && !KU.has(UU.type))
-           }
-           const LU = 600;
-           let eU = 0;
-           const bU = new Set;
- 
-           function qU() {
-             eU = document.documentElement.clientWidth,
-               function(UU) {
-                 if (UU !== dU) {
-                   dU = UU;
-                   for (const uU of [...bU]) uU(UU)
-                 }
-               }(WU())
-           }
- 
- ... (2 more removed lines; see GitHub link above)
+             return !(0, Ys.h)() && Ns(ss)
```

#### 744. `bundles/bloxd.io/main.js` (Changed code · before: `L21016-L21026` → after: `L18694-L18697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18694-L18697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18694-L18697) · [Before (L21016-L21026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21016-L21026)

```diff
-             xU(UU.relatedTarget) || setTimeout((() => {
-               xU(document.activeElement) || qU()
-             }), LU)
-           }
- 
-           function iU() {
-             if (null === dU) {
-               if (!AU()) return dU = !1, !1;
-               eU = document.documentElement.clientWidth, dU = WU(), (0, tU.n)(CU), window.addEventListener("focusout", vU)
-             }
-             return dU
+             if (null === ss || "" === ss.vendor) return null;
+             if ("intel" !== (0, Gs.normaliseGpuVendor)(ss.vendor)) return !0;
+             const ds = (0, Bs.e)(ss.vendor, ss.architecture);
+             return "other_intel" === ds ? null : ws(ds)
```

#### 745. `bundles/bloxd.io/main.js` (Changed code · before: `L21030-L21031` → after: `L18701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18701) · [Before (L21030-L21031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21030-L21031)

```diff
-             var uU;
-             return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iU()) && null !== (uU = UU.cameraFOVPortrait) && void 0 !== uU ? uU : UU.cameraFOV
+             rs = Ns(ss)
```

#### 746. `bundles/bloxd.io/main.js` (Changed code · before: `L21035-L21061` → after: `L18705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18705) · [Before (L21035-L21061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21035-L21061)

```diff
-             return iU(), bU.add(UU), () => {
-               bU.delete(UU)
-             }
-           }
-           const PU = 1 / 64,
-             hU = 1,
-             EU = .2,
-             yU = 64;
- 
-           function cU(UU, uU, FU, tU, aU) {
-             const gU = uU + tU,
-               pU = gU + hU;
-             if (!Number.isFinite(UU) || !Number.isFinite(FU) || !Number.isFinite(uU) || !Number.isFinite(pU)) return 1 / 0;
-             const nU = Math.floor(UU),
-               NU = Math.floor(FU),
-               dU = Math.floor(UU - EU),
- ... (11 more removed lines; see GitHub link above)
+             return "intel_arc" === ss || "intel_xe_lpg_plus" === ss
```

#### 747. `bundles/bloxd.io/main.js` (Changed code · before: `L21064-L21067` → after: `L18719-L18733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18719-L18733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18719-L18733) · [Before (L21064-L21067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21064-L21067)

```diff
-           function zU(UU, uU, FU, tU) {
-             const aU = Math.tan(FU / 2),
-               gU = uU * Math.sqrt(1 + aU * aU * (1 + tU * tU));
-             return Math.max(UU - gU - PU, UU / 2)
+           function Gs(ss, ds, xs) {
+             switch (ss) {
+               case "windows":
+                 return "intel" === ds ? `windows_intel_${xs()}` : "nvidia" === ds || "amd" === ds ? `windows_${ds}` : "other";
+               case "macos":
+                 return "apple" === ds ? "mac_apple" : "mac_other";
+               case "chrome_os":
+                 return "intel" === ds ? "chromeos_intel" : "chromeos_other";
+               case "android":
+                 return "qualcomm" === ds || "arm" === ds ? `android_${ds}` : "android_other";
+               case "ios":
+                 return "ios";
+               default:
+                 return "other"
+             }
```

#### 748. `bundles/bloxd.io/main.js` (Changed code · before: `L21071-L21073` → after: `L18788-L18789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18788-L18789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18788-L18789) · [Before (L21071-L21073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21071-L21073)

```diff
-             const uU = UU.getRenderWidth(),
-               FU = UU.getRenderHeight();
-             return uU > 0 && FU > 0 ? uU / FU : 1
+             var ds, xs;
+             return null === (ds = /\(0x(?:0000)?([0-9a-f]{4})\)/i.exec(ss)) || void 0 === ds || null === (xs = ds[1]) || void 0 === xs ? void 0 : xs.toLowerCase()
```

#### 749. `bundles/bloxd.io/main.js` (Changed code · before: `L21077` → after: `L18794-L18806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18794-L18806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18794-L18806) · [Before (L21077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21077)

```diff
-             return Math.min(aU * UU / 100, gU)
+             const ds = ss.toLowerCase(),
+               xs = qs(ds),
+               fs = void 0 === xs ? void 0 : Ks(xs);
+             if (void 0 !== fs) return fs;
+             for (const [Bs, Gs, Ys] of Es)
+               if (Bs.test(ds)) return {
+                 family: Gs,
+                 tier: Ys
+               };
+             return {
+               family: "other_intel",
+               tier: "unknown"
+             }
```

#### 750. `bundles/bloxd.io/main.js` (Changed code · before: `L21081-L21116` → after: `L18810-L18819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18810-L18819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18810-L18819) · [Before (L21081-L21116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21081-L21116)

```diff
-             const uU = SU(sU(UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iU()));
-             return UU.touchscreenSensitivity * Math.tan(uU / 2) / Math.tan(SU(pU) / 2)
-           }
-         }, , , , , , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             b: () => qU,
-             d: () => CU,
-             h: () => xU,
-             i: () => LU,
-             m: () => iU,
-             n: () => vU
-           });
-           var tU = FU(55),
-             aU = FU(76),
-             gU = FU(913);
-           const pU = 100,
- ... (20 more removed lines; see GitHub link above)
+             for (const [ds, xs, fs] of Ys)
+               if (ds.includes(ss)) return {
+                 family: xs,
+                 tier: fs
+               };
+             for (const [ds, xs, fs] of Xs)
+               if (ds.includes(ss.slice(0, 2))) return {
+                 family: xs,
+                 tier: fs
+               }
```

#### 751. `bundles/bloxd.io/main.js` (Changed code · before: `L21120-L21130` → after: `L18824-L18830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18824-L18830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18824-L18830) · [Before (L21120-L21130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21120-L21130)

```diff
-             if (null !== NU && (clearTimeout(NU), NU = null), oU) return void(WU = !0);
-             const UU = performance.now();
-             CU(xU) !== dU && (AU = UU + pU), UU < AU ? eU() : NU = setTimeout(eU, pU)
-           }
- 
-           function qU(UU) {
-             oU = UU, UU && null !== NU && (clearTimeout(NU), NU = null, WU = !0), !UU && WU && (WU = !1, eU())
-           }
- 
-           function CU(UU) {
-             return UU(document.documentElement.clientWidth, document.documentElement.clientHeight)
+             var ss;
+             return ws ??= function() {
+               const ss = (0, fs.getOperatingSystem)();
+               if ("windows" !== ss) return Fs(ss, (0, fs.getGpuVendor)());
+               const ds = (0, Bs.z)();
+               return null === ds ? null : is(ds)
+             }(), null !== (ss = ws) && void 0 !== ss ? ss : "other"
```

#### 752. `bundles/bloxd.io/main.js` (Changed code · before: `L21134-L21137` → after: `L18834-L18839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18834-L18839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18834-L18839) · [Before (L21134-L21137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21134-L21137)

```diff
-             window.addEventListener("resize", UU), window.addEventListener("orientationchange", UU);
-             const uU = "function" === typeof window.matchMedia ? (0, gU.i)("(orientation: portrait)", UU) : null;
-             return () => {
-               window.removeEventListener("resize", UU), window.removeEventListener("orientationchange", UU), null === uU || void 0 === uU || uU()
+             if (null !== ws) return ws;
+             const ds = (0, fs.getOperatingSystem)(),
+               xs = (0, Bs.v)();
+             if ("windows" === ds) {
+               const ss = null === xs ? (0, Bs.x)() : xs;
+               return ss ? is(ss) : null
```

#### 753. `bundles/bloxd.io/main.js` (Changed code · before: `L21141-L21154` → after: `L18845-L18846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18845-L18846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18845-L18846) · [Before (L21141-L21154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21141-L21154)

```diff
-           function iU(UU) {
-             const [uU, FU] = (0, tU.useState)((() => CU(UU))), aU = (0, tU.useRef)(UU);
-             aU.current = UU;
-             const gU = (0, tU.useRef)(uU);
-             return gU.current = uU, (0, tU.useEffect)((() => {
-               const UU = () => {
-                 const UU = CU(aU.current);
-                 UU !== gU.current && (gU.current = UU, FU(UU))
-               };
-               return 0 === nU.size && (dU = CU(xU), AU = 0, KU = vU(bU)), nU.add(UU), UU(), () => {
-                 var uU;
-                 (nU.delete(UU), 0 === nU.size) && (null === (uU = KU) || void 0 === uU || uU(), KU = null)
-               }
-             }), []), uU
+           function Fs(ss, ds) {
+             return Gs(ss, ds, (() => "unknown"))
```

#### 754. `bundles/bloxd.io/main.js` (Changed code · before: `L21165` → after: `L18850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18850) · [Before (L21165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21165)

```diff
-             return "undefined" !== typeof window && window.matchMedia(UU).matches
+             return Gs("windows", (0, fs.normaliseGpuVendor)(ss.vendor), (() => Ns(ss.renderer).tier))
```

#### 755. `bundles/bloxd.io/main.js` (Changed code · before: `L21169-L21180` → after: `L18854-L18855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18854-L18855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18854-L18855) · [Before (L21169-L21180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21169-L21180)

```diff
-             const FU = window.matchMedia(UU),
-               tU = () => {
-                 uU(FU.matches)
-               };
-             return FU.addEventListener("change", tU), () => {
-               FU.removeEventListener("change", tU)
-             }
-           }
- 
-           function pU(UU) {
-             const [uU, FU] = (0, tU.useState)((() => aU(UU)));
-             return (0, tU.useEffect)((() => (FU(aU(UU)), gU(UU, FU))), [UU]), uU
+             const xs = ss * ds / 1e6;
+             return xs < 1 ? "under_1" : xs < 2 ? "1_to_2" : xs < 4 ? "2_to_4" : "4_plus"
```

#### 756. `bundles/bloxd.io/main.js` (Changed code · before: `L21182` → after: `L18857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18857) · [Before (L21182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21182)

```diff
-         }, , , , (UU, uU, FU) => {
+         }, , , , , , (ss, ds, xs) => {
```

#### 757. `bundles/bloxd.io/main.js` (Changed code · before: `L21184-L21185` → after: `L18859-L18861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18859-L18861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18859-L18861) · [Before (L21184-L21185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21184-L21185)

```diff
-             b: () => AU,
-             f: () => oU,
+             d: () => Ws,
+             e: () => ps,
+             g: () => Os,
```

#### 758. `bundles/bloxd.io/main.js` (Changed code · before: `L21189-L21190` → after: `L18865-L18866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18865-L18866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18865-L18866) · [Before (L21189-L21190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21189-L21190)

```diff
-             p: () => KU,
-             r: () => eU
+             r: () => cs,
+             t: () => es
```

#### 759. `bundles/bloxd.io/main.js` (Changed code · before: `L21192-L21223` → after: `L18868-L18973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18868-L18973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18868-L18973) · [Before (L21192-L21223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21192-L21223)

```diff
-           var tU = FU(895),
-             aU = FU(301),
-             gU = FU(34);
-           const pU = 160,
-             nU = "cameraFOVPortraitFollowsDefault",
-             NU = "portraitFovCohort";
- 
-           function dU() {
-             return "wide" === aU.d.portrait_fov_v1 ? pU : tU.b
-           }
- 
-           function AU() {
-             return null !== gU.g.getItem("cameraFOV")
-           }
- 
-           function oU() {
- ... (16 more removed lines; see GitHub link above)
+           var fs = xs(842),
+             Bs = xs(117),
+             Gs = xs(801),
+             Ys = xs(838),
+             Xs = xs(31),
+             rs = xs(892);
+           const Es = [
+               [/mali-t\d/, "mali_midgard"],
+               [/\bg(31|51|52|71|72|76)\b/, "mali_bifrost"],
+               [/\bg(57|68|77|78|310|510|610|615|710|715)\b/, "mali_valhall"],
+               [/\bg(620|625|720|725|925)\b/, "mali_5th_gen"]
+             ],
+             qs = {
+               3: "adreno_3_5",
+               4: "adreno_3_5",
+               5: "adreno_3_5",
+ ... (90 more added lines; see GitHub link above)
```

#### 760. `bundles/bloxd.io/main.js` (Changed code · before: `L21225` → after: `L18975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18975) · [Before (L21225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21225)

```diff
-           function LU() {
+           function is(ss, ds) {
```

#### 761. `bundles/bloxd.io/main.js` (Changed code · before: `L21227-L21245` → after: `L18977-L18980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18977-L18980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18977-L18980) · [Before (L21227-L21245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21227-L21245)

```diff
-             return null !== (UU = gU.g.getItem("cameraFOVPortrait")) && void 0 !== UU ? UU : WU()
-           }
- 
-           function eU(UU, uU, FU, tU) {
-             const aU = UU.cameraFOV !== uU.cameraFOV;
-             (aU || UU.cameraFOVPortrait !== uU.cameraFOVPortrait) && gU.g.setItem(NU, tU);
-             const pU = !oU() && aU;
-             pU && !FU && gU.g.setItem(nU, !0), (UU.cameraFOVPortrait !== uU.cameraFOVPortrait || pU) && (UU.cameraFOVPortrait === WU() ? gU.g.removeItem("cameraFOVPortrait") : gU.g.setItem("cameraFOVPortrait", UU.cameraFOVPortrait))
-           }
-         }, , , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             e: () => gU,
-             i: () => pU
-           });
-           var tU = FU(34);
-           const aU = "purchaseProtectionPending";
- ... (3 more removed lines; see GitHub link above)
+             return null === (xs = ss.find((ss => {
+               let [xs] = ss;
+               return xs.test(ds)
+             }))) || void 0 === xs ? void 0 : xs[1]
```

#### 762. `bundles/bloxd.io/main.js` (Changed code · before: `L21248-L21249` → after: `L18983-L19017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18983-L19017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L18983-L19017) · [Before (L21248-L21249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21248-L21249)

```diff
-           function pU(UU) {
-             null === UU ? tU.g.removeItem(aU) : tU.g.setItem(aU, UU)
+           function Os(ss, ds) {
+             var xs, fs;
+             if ((0, Ys.g)(ds)) return "unknown";
+             if ((0, Ys.i)(ds)) return "other";
+             const Gs = ds.toLowerCase().trim();
+             var Xs;
+             if (/\b(mali|immortalis)\b/.test(Gs)) return null !== (Xs = is(Es, Gs)) && void 0 !== Xs ? Xs : "other_arm";
+             const Fs = /\badreno\D*(\d)\d\d/.exec(Gs);
+             var Os;
+             if (Fs) return null !== (Os = qs[Fs[1]]) && void 0 !== Os ? Os : "other_qualcomm";
+             if (/powervr|\bimg\b/.test(Gs)) return /rogue|\bg[emt]\d{4}/.test(Gs) ? "powervr_rogue" : /[bd]-series|\b[bd]x[met]\b/.test(Gs) ? "powervr_b_d" : "other_powervr";
+             if (/xclipse/.test(Gs)) return "samsung_xclipse";
+             if (/\bapple\b/.test(Gs)) return "apple";
+             const ps = null !== (xs = is(Ls, Gs)) && void 0 !== xs ? xs : (0, Bs.normaliseGpuVendor)(ss),
+               us = rs.e.test(Gs) ? void 0 : function(ss, ds) {
+                 switch (ss) {
+ ... (19 more added lines; see GitHub link above)
```

#### 763. `bundles/bloxd.io/main.js` (Changed code · before: `L21261-L21263` → after: `L19020-L19024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19020-L19024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19020-L19024) · [Before (L21261-L21263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21261-L21263)

```diff
-           function NU(UU) {
-             for (const uU of Array.from(UU.querySelectorAll(tU))) uU.remove();
-             for (const uU of Array.from(UU.querySelectorAll(aU))) uU.closest(gU) || uU.remove()
+           function ps(ss, ds) {
+             var xs, fs, Gs;
+             const Ys = (0, Bs.normaliseGpuVendor)(ss),
+               Xs = ds.toLowerCase().replace(/[^a-z0-9]/g, "");
+             return null !== (xs = null !== (fs = null === (Gs = Fs[Ys]) || void 0 === Gs ? void 0 : Gs[Xs]) && void 0 !== fs ? fs : Vs[Ys]) && void 0 !== xs ? xs : "other"
```

#### 764. `bundles/bloxd.io/main.js` (Changed code · before: `L21266-L21267` → after: `L19027-L19029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19027-L19029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19027-L19029) · [Before (L21266-L21267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21266-L21267)

```diff
-           function dU(UU) {
-             return Array.from(UU.addedNodes).some((UU => UU instanceof Element && (UU.matches(pU) || null !== UU.querySelector(pU))))
+           function us(ss, ds) {
+             const xs = Fs[(0, Bs.normaliseGpuVendor)(ss)];
+             return void 0 !== xs && Object.values(xs).includes(ds)
```

#### 765. `bundles/bloxd.io/main.js` (Changed code · before: `L21270-L21278` → after: `L19033-L19035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19033-L19035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19033-L19035) · [Before (L21270-L21278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21270-L21278)

```diff
-           function AU(UU) {
-             NU(UU);
-             const uU = new MutationObserver((uU => {
-               uU.some(dU) && NU(UU)
-             }));
-             return uU.observe(UU, {
-               childList: !0,
-               subtree: !0
-             }), () => uU.disconnect()
+           function es(ss, ds) {
+             const xs = Os(ss, ds);
+             Xs.i.getItem(gs) !== xs && Xs.i.setItem(gs, xs)
```

#### 766. `bundles/bloxd.io/main.js` (Changed code · before: `L21410-L21418` → after: `L19040-L19041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19040-L19041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19040-L19041) · [Before (L21410-L21418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21410-L21418)

```diff
-             return uU[UU]
-           }();
- 
-           function JU() {
-             return cU ? PU : LU.Wb
-           }
- 
-           function SU() {
-             return cU ? 2 : 1
+             const ds = Xs.i.getItem(gs);
+             return null !== (ss = fs.p.find((ss => ss === ds && "_unloaded" !== ss))) && void 0 !== ss ? ss : null
```

#### 767. `bundles/bloxd.io/main.js` (Changed code · before: `L21422` → after: `L19045-L19046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19045-L19046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19045-L19046) · [Before (L21422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21422)

```diff
-             return yU
+             const ss = (0, Gs.o)();
+             return null === ss ? Rs() : Os(ss.vendor, ss.renderer)
```

#### 768. `bundles/bloxd.io/main.js` (Changed code · before: `L21424-L21429` → after: `L19048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19048) · [Before (L21424-L21429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21424-L21429)

```diff
-           const jU = null === zU || void 0 === zU ? void 0 : zU.gameConfigOverrides;
-           if (jU)
-             for (const MU in jU) {
-               const UU = aU.c[MU];
-               UU && Object.assign(UU, jU[MU])
-             }
+           let bs = null;
```

#### 769. `bundles/bloxd.io/main.js` (Changed code · before: `L21432` → after: `L19051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19051) · [Before (L21432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21432)

```diff
-             return zU
+             return bs ??= Hs(), bs
```

#### 770. `bundles/bloxd.io/main.js` (Changed code · before: `L21437-L21445` → after: `L19056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19056) · [Before (L21437-L21445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21437-L21445)

```diff
-             const uU = null !== (UU = QU().availableGameNamesWithVariation.categoryGroup) && void 0 !== UU ? UU : [];
-             return (0, AU.f)(uU)
-           }
- 
-           function IU() {
-             const UU = rU();
-             return cU ? function(UU) {
-               return UU.filter((UU => !EU.has(UU)))
-             }(UU) : UU
+             return null !== (ss = bs) && void 0 !== ss ? ss : Hs()
```

#### 771. `bundles/bloxd.io/main.js` (Changed code · before: `L21449-L21450` → after: `L19060-L19068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19060-L19068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19060-L19068) · [Before (L21449-L21450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21449-L21450)

```diff
-             const UU = (0, oU.e)(QU());
-             return tU.c.filter((uU => UU.includes(uU)))
+             const ss = (0, Gs.o)();
+             if (null !== ss) return Os(ss.vendor, ss.renderer);
+             const ds = (0, Gs.m)();
+             if (null === ds) return null;
+             if ("" === ds.architecture || (0, Gs.i)()) {
+               const ss = Rs();
+               if (null !== ss && us(ds.vendor, ss)) return ss
+             }
+             return ps(ds.vendor, ds.architecture)
```

#### 772. `bundles/bloxd.io/main.js` (Changed code · before: `L21454-L21461` → after: `L19072-L19091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19072-L19091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19072-L19091) · [Before (L21454-L21461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21454-L21461)

```diff
-             const FU = UU.trim().toLowerCase();
-             if (!FU) return [];
-             const tU = new Set((0, LU.nc)(FU));
-             return [...new Set((0, oU.e)(QU()))].filter((UU => {
-               if ((0, eU.g)(UU)) return !1;
-               const gU = aU.c[UU];
-               return !(0, xU.Q)(gU) && (uU(gU.title).toLowerCase().includes(FU) || uU(gU.description).toLowerCase().includes(FU) || tU.has(gU.type))
-             }))
+             if (ss) {
+               const ds = ss.trim(),
+                 xs = rs.e.test(ds),
+                 fs = function(ss) {
+                   var ds, xs, fs;
+                   const Bs = /^angle \((.*)\)$/i.exec(ss);
+                   if (!Bs) return ss;
+                   const Gs = Bs[1].split(", "),
+                     Ys = null !== (ds = Gs[1]) && void 0 !== ds ? ds : Gs[0];
+                   return null !== (xs = null === (fs = /^vulkan [\d.]+ \((.*)\)$/i.exec(Ys)) || void 0 === fs ? void 0 : fs[1]) && void 0 !== xs ? xs : Ys.replace(/^angle metal renderer:\s*/i, "")
+                 }(ds.replace(rs.e, "")).replace(/\s+(direct3d\d*|d3d\d+|opengl|vulkan|metal)\b.*$/i, ""),
+                 Bs = (0, rs.n)(fs),
+                 Gs = `${void 0===Bs?"":`:${Bs}`}${xs?":similar":""}`;
+               return `${fs.replace(/\(0x[0-9a-f]+\)/gi,"").replace(/\((r|tm)\)|[\xae\u2122]/gi,"").toLowerCase().replace(/[^a-z0-9.-]+/g,"_").replace(/^_+|_+$/g,"").slice(0,64-Gs.length)}${Gs}`
+             }
+             if (ds) {
+ ... (4 more added lines; see GitHub link above)
```

#### 773. `bundles/bloxd.io/main.js` (Changed code · before: `L21463` → after: `L19093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19093) · [Before (L21463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21463)

```diff
-         }, , , , (UU, uU, FU) => {
+         }, , , , , , (ss, ds, xs) => {
```

#### 774. `bundles/bloxd.io/main.js` (Changed code · before: `L21465-L21489` → after: `L19095-L19115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19095-L19115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19095-L19115) · [Before (L21465-L21489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21465-L21489)

```diff
-             c: () => KU,
-             e: () => bU,
-             g: () => oU,
-             j: () => eU
-           });
-           var tU = FU(949),
-             aU = FU(301),
-             gU = FU(147),
-             pU = FU(34);
-           const nU = "cg_first_screen_v1_games",
-             NU = {
-               hero_bedwars: {
-                 game: "bedwars",
-                 taglineKey: "homePage:cgHeroBedwarsTagline"
-               },
-               hero_factory: {
- ... (9 more removed lines; see GitHub link above)
+             d: () => is,
+             h: () => ps,
+             l: () => ws,
+             m: () => us
+           });
+           var fs = xs(943),
+             Bs = xs(961),
+             Gs = xs(910),
+             Ys = xs(117),
+             Xs = xs(925),
+             rs = xs(952);
+           const Es = "iosMemCut",
+             qs = new Set(Object.values(fs.e).flatMap((ss => ss.filter((ss => {
+               let [ds] = ss;
+               return fs.g.includes(ds)
+             })).flatMap((ss => {
+ ... (5 more added lines; see GitHub link above)
```

#### 775. `bundles/bloxd.io/main.js` (Changed code · before: `L21492` → after: `L19118-L19126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19118-L19126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19118-L19126) · [Before (L21492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21492)

```diff
-             return null !== WU && WU in NU ? WU : null
+             if ("ios" !== (0, Ys.getOperatingSystem)()) return !1;
+             const {
+               screenWidth: ss,
+               screenHeight: ds,
+               devicePixelRatio: xs
+             } = (0, Xs.f)();
+             return function(ss, ds, xs) {
+               return qs.has((0, fs.j)(ss, ds, xs))
+             }(ss, ds, xs)
```

#### 776. `bundles/bloxd.io/main.js` (Changed code · before: `L21496-L21497` → after: `L19131-L19132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19131-L19132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19131-L19132) · [Before (L21496-L21497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21496-L21497)

```diff
-             const UU = pU.g.getItem(nU);
-             return "number" === typeof UU && Number.isFinite(UU) ? UU : 0
+             return Ks ? (void 0 === Ls && (ss = new URLSearchParams(window.location.search).get(Es), Ls = "msaa" === ss || "none" !== ss && null), Ls) : null;
+             var ss
```

#### 777. `bundles/bloxd.io/main.js` (Changed code · before: `L21501` → after: `L19136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19136) · [Before (L21501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21501)

```diff
-             null !== xU() && pU.g.setItem(nU, LU() + 1)
+             return null !== Fs()
```

#### 778. `bundles/bloxd.io/main.js` (Changed code · before: `L21505-L21506` → after: `L19140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19140) · [Before (L21505-L21506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21505-L21506)

```diff
-             const UU = xU();
-             return null === UU || (0, gU.is99NightsCrazyGamesBundle)() || LU() >= dU ? null : NU[UU]
+             return void 0 === Vs && (Vs = ws() && "msaa_off" === Gs.d.ios_lowmem_msaa_v1), Vs
```

#### 779. `bundles/bloxd.io/main.js` (Changed code · before: `L21526-L21542` → after: `L19143-L19145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19143-L19145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19143-L19145) · [Before (L21526-L21542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21526-L21542)

```diff
-           function WU(UU, uU) {
-             if ("undefined" === typeof window || !(0, aU.n)(UU)) return {
-               inCohort: !1,
-               joinedThisLoad: !1
-             };
-             const FU = NU.g.getItem(dU[UU]);
-             if ("in" === FU || "out" === FU) return {
-               inCohort: "in" === FU,
-               joinedThisLoad: !1
-             };
-             const tU = uU(),
-               gU = NU.g.setItem(dU[UU], tU ? "in" : "out"),
-               pU = tU && gU;
-             return {
-               inCohort: pU,
-               joinedThisLoad: pU
- ... (1 more removed lines; see GitHub link above)
+           function ps() {
+             var ss;
+             return !!Ks && (null !== (ss = Fs()) && void 0 !== ss ? ss : Os() && Ns.on())
```

#### 780. `bundles/bloxd.io/main.js` (Changed code · before: `L21546-L21556` → after: `L19149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19149) · [Before (L21546-L21556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21546-L21556)

```diff
-             var uU;
-             if ("crazygames" !== gU.siteUsed || "true" !== pU.currentUrl.getSearchParam("isFirstSession") || !nU.j || (0, tU.k)()) return !1;
-             if ((0, gU.is99NightsCrazyGamesBundle)()) return "cg_first_screen_v1" === UU && "in" !== NU.g.getItem(dU.classic_home_v1);
-             const FU = null !== (uU = oU) && void 0 !== uU ? uU : NU.g.getItem(AU);
-             if ("string" === typeof(WU = FU) && WU in dU) return FU === UU;
-             var WU;
-             const KU = "classic_home_v1" === UU ? "cg_first_screen_v1" : "classic_home_v1";
-             return ! function(UU) {
-               const uU = NU.g.getItem(dU[UU]);
-               return "in" === uU || "out" === uU
-             }(KU) && (!(0, aU.n)(KU) || (oU = Math.random() < .5 ? UU : KU, NU.g.setItem(AU, oU), oU === UU))
+             null === Fs() && Os() && Ns.read(ss)
```

#### 781. `bundles/bloxd.io/main.js` (Changed code · before: `L21558` → after: `L19151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19151) · [Before (L21558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21558)

```diff
-         }, , , , , , , , (UU, uU, FU) => {
+         }, , , , , , (ss, ds, xs) => {
```

#### 782. `bundles/bloxd.io/main.js` (Changed code · before: `L21560` → after: `L19153-L19154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19153-L19154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19153-L19154) · [Before (L21560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21560)

```diff
-             e: () => WU,
+             d: () => Xs,
+             f: () => ws,
```

#### 783. `bundles/bloxd.io/main.js` (Changed code · before: `L21562-L21563` → after: `L19156-L19157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19156-L19157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19156-L19157) · [Before (L21562-L21563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21562-L21563)

```diff
-             k: () => nU,
-             n: () => AU
+             i: () => rs,
+             l: () => Ns
```

#### 784. `bundles/bloxd.io/main.js` (Changed code · before: `L21565-L21574` → after: `L19159-L19161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19159-L19161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19159-L19161) · [Before (L21565-L21574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21565-L21574)

```diff
-           var tU = FU(25),
-             aU = FU(147),
-             gU = FU(112),
-             pU = FU(966);
- 
-           function nU() {
-             return (0, pU.q)() || gU.currentUrl.hasSearchParam("g") || (0, aU.is99NightsCrazyGamesBundle)()
-           }
-           const NU = ["findingLobby", "loadingScreen"],
-             dU = new Set;
+           var fs = xs(912),
+             Bs = xs(31),
+             Gs = xs(919);
```

#### 785. `bundles/bloxd.io/main.js` (Changed code · before: `L21576-L21577` → after: `L19163-L19176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19163-L19176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19163-L19176) · [Before (L21576-L21577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21576-L21577)

```diff
-           function AU() {
-             for (const UU of [...dU]) UU()
+           function Ys(ss) {
+             return function(ss, ds) {
+               const xs = Gs.ab[ss].bucketWeights;
+               return (0, fs.b)(xs, ds, ss)
+             }(ss, function(ss) {
+               const ds = `ab_p_${ss}`;
+               let xs = NaN;
+               try {
+                 xs = parseFloat(Bs.i.getItem(ds))
+               } catch (fs) {
+                 console.error(`Failed to parse user percentile for "${ss}", defaulting to a random percentile:`, fs)
+               }
+               return (isNaN(xs) || xs < 0 || xs >= 1) && (xs = Math.random()), Bs.i.setItem(ds, xs), xs
+             }(ss))
```

#### 786. `bundles/bloxd.io/main.js` (Changed code · before: `L21581-L21582` → after: `L19185-L19189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19185-L19189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19185-L19189) · [Before (L21581-L21582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21581-L21582)

```diff
-             let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pU.q;
-             return NU.includes(UU) || "inGame" !== UU && uU()
+             const ds = Gs.ab[ss].bucketWeights;
+             return Object.entries(ds).some((ss => {
+               let [ds, xs] = ss;
+               return "control" !== ds && xs > 0
+             }))
```

#### 787. `bundles/bloxd.io/main.js` (Changed code · before: `L21602-L21603` → after: `L19194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19194) · [Before (L21602-L21603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21602-L21603)

```diff
-             const uU = UU.toLowerCase();
-             return "/play" === uU || uU.startsWith("/play/")
+             return `ab_exposed_${ss}`
```

#### 788. `bundles/bloxd.io/main.js` (Changed code · before: `L21617` → after: `L19198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19198) · [Before (L21617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21617)

```diff
-             return UU.toLowerCase() === aU
+             Es.add(ss), Bs.i.setItem(qs(ss), !0)
```

#### 789. `bundles/bloxd.io/main.js` (Changed code · before: `L21620-L21621` → after: `L19201-L19202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19201-L19202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19201-L19202) · [Before (L21620-L21621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21620-L21621)

```diff
-           function pU() {
-             return gU(window.location.pathname)
+           function Ks(ss) {
+             return Es.has(ss) || !0 === Bs.i.getItem(qs(ss))
```

#### 790. `bundles/bloxd.io/main.js` (Changed code · before: `L21625` → after: `L19206-L19207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19206-L19207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19206-L19207) · [Before (L21625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21625)

```diff
-             return tU(window.location.pathname)
+             const ss = Xs.ez_towering_v2;
+             return "off" === ss ? null : "v2" === ss ? "jump" : "grow"
```

#### 791. `bundles/bloxd.io/main.js` (Changed code · before: `L21649-L21667` → after: `L19210-L19216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19210-L19216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19210-L19216) · [Before (L21649-L21667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21649-L21667)

```diff
-           FU.d(uU, {
-             b: () => KU,
-             e: () => WU
-           });
-           var tU = FU(984),
-             aU = FU(957),
-             gU = FU(101),
-             pU = FU(966),
-             nU = FU(34),
-             NU = FU(884);
-           const dU = "onboarding_popup_v1_cohort";
- 
-           function AU() {
-             return gU.featureFlags.tellsNewPlayers && pU.j && !(0, aU.k)() && !tU.e
-           }
- 
- ... (3 more removed lines; see GitHub link above)
+           function fs(ss, ds, xs) {
+             let fs = 0;
+             for (const Gs in ss) fs += ss[Gs];
+             let Bs = 0;
+             for (const Gs in ss)
+               if (Bs += ss[Gs], ss[Gs] > 0 && ds <= Bs / fs) return Gs;
+             throw new Error(`Failed to determine A/B testing bucket: test key=${xs} user percentile=${ds} bucket weights=${JSON.stringify(ss)}`)
```

#### 792. `bundles/bloxd.io/main.js` (Changed code · before: `L21677-L21685` → after: `L19219-L19223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19219-L19223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19219-L19223) · [Before (L21677-L21685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21677-L21685)

```diff
-             e: () => tU,
-             i: () => aU
-           });
-           const tU = "undefined" !== typeof window && void 0 !== window.bloxdRecoveryLink;
- 
-           function aU() {
-             var UU;
-             const uU = null !== (UU = window.bloxdRecoveryLink) && void 0 !== UU ? UU : null;
-             return delete window.bloxdRecoveryLink, uU
+             b: () => fs
+           })
+         }, , , , , , , (ss, ds, xs) => {
+           function fs(ss) {
+             return ss in Ss
```

#### 793. `bundles/bloxd.io/main.js` (Changed code · before: `L21689` → after: `L19226-L19239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19226-L19239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19226-L19239) · [Before (L21689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21689)

```diff
-             c: () => au,
+             A: () => ws,
+             B: () => Vs,
+             D: () => is,
+             H: () => Xs,
+             J: () => Ys,
+             N: () => ps,
+             Q: () => rs,
+             S: () => Es,
+             V: () => qs,
+             W: () => Rs,
+             Z: () => Bs,
+             ab: () => Ss,
+             b: () => Gs,
+             db: () => fs,
```

#### 794. `bundles/bloxd.io/main.js` (Changed code · before: `L21691-L21692` → after: `L19241-L19247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19241-L19247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19241-L19247) · [Before (L21691-L21692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21691-L21692)

```diff
-             h: () => nu,
-             k: () => pu
+             j: () => gs,
+             m: () => us,
+             o: () => es,
+             q: () => Ls,
+             t: () => Ks,
+             v: () => Fs,
+             w: () => Ns
```

#### 795. `bundles/bloxd.io/main.js` (Changed code · before: `L21694-L21787` → after: `L19249-L19268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19249-L19268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19249-L19268) · [Before (L21694-L21787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21694-L21787)

```diff
-           var tU = FU(229),
-             aU = FU(998),
-             gU = FU(1002);
-           var pU = FU(1011),
-             nU = FU(1018),
-             NU = FU(1026),
-             dU = FU(1033),
-             AU = FU(1039),
-             oU = FU(1042),
-             WU = FU(1051);
-           const KU = {
-             type: "Survival",
-             title: "game:buildAFactory2",
-             description: "game:buildAFactory2Description",
-             smallPicture: "bloxd_factory2_thumbnail_small",
-             largePicture: "bloxd_factory2_thumbnail_large",
- ... (78 more removed lines; see GitHub link above)
+           const Bs = "firefox_exempt",
+             Gs = "unexposed",
+             Ys = "saved_fov",
+             Xs = "not_new_device",
+             rs = ["iphone", "iphone_6gb"],
+             Es = ["ipad", "ipad_m"],
+             qs = ["ipad", "ipad_m"],
+             Ns = "not_ios_lowmem",
+             Ks = "not_iphone_lowmem",
+             ws = "not_ios_mid_frames",
+             Ls = "not_ios_bloxd_web",
+             Vs = "not_ios_model_workers",
+             Fs = "not_ios_safari",
+             is = "not_ios_26_app",
+             Os = "not_android_chromium",
+             ps = "not_weak_phone",
+ ... (4 more added lines; see GitHub link above)
```

#### 796. `bundles/bloxd.io/main.js` (Changed code · before: `L21789-L21812` → after: `L19270-L19281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19270-L19281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19270-L19281) · [Before (L21789-L21812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21789-L21812)

```diff
-               parkour: aU.d,
-               fishing: gU.d,
-               flagCapture: {
-                 type: "Duels",
-                 title: "Capture The Flag",
-                 description: "Get the flag and return it to your base. First to 3 wins!",
-                 smallPicture: "ctf_image-compressed",
-                 largePicture: "ctf_image-compressed",
-                 thumbnailUseLongRatio: !1,
-                 badges: [{
-                   type: "limitedTimeGame"
-                 }],
-                 useRejoinLastLobbyButton: !1,
-                 additionalMetaTags: []
-               },
-               horrorHotel: {
- ... (8 more removed lines; see GitHub link above)
+               bedwars_tutorial_v1: {
+                 name: "Bedwars new-player tutorial",
+                 summary: "Whether brand-new Bedwars players are guided through their first game.",
+                 arms: {
+                   off: {
+                     label: "No tutorial (current)",
+                     description: "New players start with no guidance."
+                   },
+                   on: {
+                     label: "Tutorial",
+                     description: "New players are guided to collect coal, then buy wool in the shop."
+                   }
```

#### 797. `bundles/bloxd.io/main.js` (Changed code · before: `L21814-L21963` → after: `L19283-L19288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19283-L19288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19283-L19288) · [Before (L21814-L21963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21814-L21963)

```diff
-                 thumbnailUseLongRatio: !1,
-                 useRejoinLastLobbyButton: !1,
-                 additionalMetaTags: []
-               },
-               testGym: NU.e,
-               dressUp: lU.e,
-               eatToGrow: DU.c,
-               backrooms: Uu.b,
-               heroesvbrainrots: HU.e,
-               coreDefenders: mU.c,
-               containmentBreach: wU.e,
-               containmentBreach_contained: {
-                 ...wU.e,
-                 variationTitle: "Contained"
-               },
-               containmentBreach_breached: {
- ... (134 more removed lines; see GitHub link above)
+                 bucketWeights: {
+                   off: 50,
+                   on: 50
+                 },
+                 recordCcuAnalytics: !0,
+                 ccuAnalyticsOtherLabels: ["game_name_with_variation"]
```

#### 798. `bundles/bloxd.io/main.js` (Changed code · before: `L21965-L21968` → after: `L19290-L19308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19290-L19308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19290-L19308) · [Before (L21965-L21968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21965-L21968)

```diff
-               greenville_spleefMM: {
-                 ...sU.d,
-                 smallPicture: "spleef_selector",
-                 variationTitle: "Spleef"
+               pirates_tutorial_v1: {
+                 name: "Pirates new-player tutorial",
+                 summary: "Whether first-time Pirates players are guided to a cannon.",
+                 arms: {
+                   off: {
+                     label: "No tutorial (current)",
+                     description: "First-time players start with no guidance."
+                   },
+                   on: {
+                     label: "Tutorial",
+                     description: "An arrow leads first-time players to the nearest cannon until they fire it."
+                   }
+                 },
+                 bucketWeights: {
+                   off: 50,
+                   on: 50
+ ... (3 more added lines; see GitHub link above)
```

#### 799. `bundles/bloxd.io/main.js` (Changed code · before: `L21970-L21979` → after: `L19310-L19328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19310-L19328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19310-L19328) · [Before (L21970-L21979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21970-L21979)

```diff
-               bedwars: {
-                 ...GU.c,
-                 description: "game:bedwars4v4v4v4Description",
-                 defaultListedVariation: "bedwars_4v4v4v4",
-                 badges: [{
-                   type: "popular"
-                 }, {
-                   type: "newMap",
-                   dateAdded: new Date("2026-09-18T12:00:00Z")
-                 }]
+               tsunami_tutorial_v1: {
+                 name: "Tsunami new-player tutorial",
+                 summary: "Whether brand-new Tsunami players are guided through their first brainrot.",
+                 arms: {
+                   off: {
+                     label: "No tutorial (current)",
+                     description: "New players start with no guidance."
+                   },
+                   on: {
+                     label: "Tutorial",
+                     description: "Arrows and text guide new players to grab a brainrot, place it at their base and collect gold."
+                   }
+                 },
+                 bucketWeights: {
+                   off: 50,
+                   on: 50
+ ... (3 more added lines; see GitHub link above)
```

#### 800. `bundles/bloxd.io/main.js` (Changed code · before: `L21981-L21989` → after: `L19330-L19348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19330-L19348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19330-L19348) · [Before (L21981-L21989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21981-L21989)

```diff
-               bedwars_solo: {
-                 ...GU.c,
-                 description: "game:bedwarsSolosDescription",
-                 badges: [{
-                   type: "newMap",
-                   dateAdded: new Date("2025-08-21T10:00:00Z")
-                 }],
-                 variationTitle: "game:bedwarsSolos",
-                 variationThumbnailPicture: "bedwars_mode_solo_small"
+               containment_breach_thumbnail_v1: {
+                 name: "Containment Breach thumbnail",
+                 summary: "Ended 07-22: which picture Containment Breach's game card showed; the red-eyes picture is now everyone's.",
+                 arms: {
+                   redEyes: {
+                     label: "Red eyes",
+                     description: "The thumbnail picture with red eyes."
+                   },
+                   noRedEyes: {
+                     label: "Original picture",
+                     description: "The thumbnail picture it had before, without red eyes."
+                   }
+                 },
+                 bucketWeights: {
+                   redEyes: 50,
+                   noRedEyes: 50
+ ... (3 more added lines; see GitHub link above)
```

#### 801. `bundles/bloxd.io/main.js` (Changed code · before: `L21991-L21999` → after: `L19350-L19374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19350-L19374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19350-L19374) · [Before (L21991-L21999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L21991-L21999)

```diff
-               bedwars_4v4v4v4: {
-                 ...GU.c,
-                 description: "game:bedwars4v4v4v4Description",
-                 badges: [{
-                   type: "newMap",
-                   dateAdded: new Date("2026-02-09T09:00:00Z")
-                 }],
-                 variationTitle: "game:bedwars4v4v4v4",
-                 variationThumbnailPicture: "bedwars_mode_squads_small"
+               ez_towering_v2: {
+                 name: "Easy towering",
+                 summary: "What help players get when towering up by jumping and placing a block under themselves.",
+                 arms: {
+                   v2: {
+                     label: "Jump and place",
+                     description: "The game jumps the player and places the block under them as their feet clear it."
+                   },
+                   v1: {
+                     label: "Grow under feet",
+                     description: "The block grows in the player's feet and lifts them, as in the first towering test."
+                   },
+                   off: {
+                     label: "No help (current)",
+                     description: "No towering help, and no setting for it."
+                   }
+ ... (9 more added lines; see GitHub link above)
```

#### 802. `bundles/bloxd.io/main.js` (Changed code · before: `L22001-L22009` → after: `L19376-L19399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19376-L19399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19376-L19399) · [Before (L22001-L22009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22001-L22009)

```diff
-               bedwars_duo: {
-                 ...GU.c,
-                 description: "game:bedwarsDuosDescription",
-                 badges: [{
-                   type: "newMap",
-                   dateAdded: new Date("2025-08-21T10:00:00Z")
-                 }],
-                 variationTitle: "game:bedwarsDuos",
-                 variationThumbnailPicture: "bedwars_mode_duo_small"
+               skyblock_toll_v1: {
+                 name: "Skyblock hub portal toll",
+                 summary: "Ended 10-30: what brand-new Skyblock players paid to use each gated hub portal; free won and is now everyone's.",
+                 arms: {
+                   toll_5000: {
+                     label: "5,000 coins (old price)",
+                     description: "Each gated hub portal costs 5,000 coins, the old price."
+                   },
+                   toll_250: {
+                     label: "250 coins",
+                     description: "Each gated hub portal costs 250 coins."
+                   },
+                   toll_free: {
+                     label: "Free",
+                     description: "Gated hub portals are free, and the Market visit before them is skipped."
+                   }
+ ... (8 more added lines; see GitHub link above)
```

#### 803. `bundles/bloxd.io/main.js` (Changed code · before: `L22011-L22019` → after: `L19401-L19419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19401-L19419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19401-L19419) · [Before (L22011-L22019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22011-L22019)

```diff
-               bedwars_trio: {
-                 ...GU.c,
-                 description: "game:bedwarsTriosDescription",
-                 badges: [{
-                   type: "newMap",
-                   dateAdded: new Date("2026-02-09T09:00:00Z")
-                 }],
-                 variationTitle: "game:bedwarsTrios",
-                 variationThumbnailPicture: "bedwars_mode_trios_small"
+               webgl_holdback_v1: {
+                 name: "Some devices kept on WebGL",
+                 summary: "Keeps a share of devices on WebGL by default, to compare frame rates with WebGPU.",
+                 arms: {
+                   lite_default: {
+                     label: "WebGPU (current)",
+                     description: "WebGPU is on by default, the usual setting."
+                   },
+                   webgl_default: {
+                     label: "WebGL",
+                     description: "WebGPU is off by default, so the game draws with WebGL; players can still turn it on."
+                   }
+                 },
+                 bucketWeights: {
+                   lite_default: 95,
+                   webgl_default: 5
+ ... (3 more added lines; see GitHub link above)
```

#### 804. `bundles/bloxd.io/main.js` (Changed code · before: `L22021-L22033` → after: `L19421-L19444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19421-L19444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19421-L19444) · [Before (L22021-L22033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22021-L22033)

```diff
-               bedwars_4v4: {
-                 ...GU.c,
-                 smallPicture: "bloxd_ranked_bedwars_thumbnail_small",
-                 largePicture: "bloxd_ranked_bedwars_thumbnail_large",
-                 description: "game:bedwars4v4Description",
-                 badges: [{
-                   type: "ranked"
-                 }],
-                 thumbnailUseLongRatio: !1,
-                 variationTitle: "game:bedwars4v4",
-                 variationThumbnailPicture: "bedwars_mode_4v4_small",
-                 playAdBeforeMatchmaking: !0,
-                 canJoinPublicRequestedLobbyName: !1
+               intel_gen9_lite_v1: {
+                 name: "WebGPU on older Intel Windows PCs",
+                 summary: "On Windows PCs with Intel HD or UHD 500-600 series graphics (about 2015 to 2020), which renderer each client defaults to.",
+                 arms: {
+                   lite_default: {
+                     label: "WebGPU on both clients",
+                     description: "The old JS client and the new wasm client both default to WebGPU."
+                   },
+                   wasm_webgpu_default: {
+                     label: "WebGPU on new client (current)",
+                     description: "The new wasm client defaults to WebGPU; the JS client defaults to WebGL."
+                   },
+                   webgl_default: {
+                     label: "WebGL",
+                     description: "Both clients default to WebGL, kept to compare with WebGPU."
+                   }
+ ... (8 more added lines; see GitHub link above)
```

#### 805. `bundles/bloxd.io/main.js` (Changed code · before: `L22035-L22047` → after: `L19446-L19464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19446-L19464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19446-L19464) · [Before (L22035-L22047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22035-L22047)

```diff
-               bedwars_1v1: {
-                 ...GU.c,
-                 smallPicture: "bloxd_ranked_bedwars_thumbnail_small",
-                 largePicture: "bloxd_ranked_bedwars_thumbnail_large",
-                 description: "game:bedwars1v1Description",
-                 badges: [{
-                   type: "ranked"
-                 }],
-                 thumbnailUseLongRatio: !1,
-                 variationTitle: "game:bedwars1v1",
-                 variationThumbnailPicture: "bedwars_mode_1v1_small",
-                 playAdBeforeMatchmaking: !0,
-                 canJoinPublicRequestedLobbyName: !1
+               gpu_class_webgl_v1: {
+                 name: "WebGPU on GPUs that default to WebGL2",
+                 summary: "On GPUs where the new client defaults to WebGL2, and Windows PCs without full WebGPU, whether some keep WebGPU.",
+                 arms: {
+                   webgpu_default: {
+                     label: "WebGPU",
+                     description: "WebGPU stays the default on these GPUs."
+                   },
+                   webgl_default: {
+                     label: "WebGL2 (current)",
+                     description: "WebGL2 is the default on these GPUs, as it ran faster or failed less there."
+                   }
+                 },
+                 bucketWeights: {
+                   webgpu_default: 10,
+                   webgl_default: 90
+ ... (3 more added lines; see GitHub link above)
```

#### 806. `bundles/bloxd.io/main.js` (Changed code · before: `L22049-L22057` → after: `L19466-L19485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19466-L19485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19466-L19485) · [Before (L22049-L22057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22049-L22057)

```diff
-               murderMystery: PU.d,
-               ranked: QU.c,
-               duels: {
-                 ...QU.c,
-                 title: "game:swordFight",
-                 badges: [],
-                 description: "A simple 1v1 PvP ranked game with armour and a sword.\nFight to the death!",
-                 largePicture: "bloxd_pvp_thumbnail_large",
-                 smallPicture: "bloxd_pvp_thumbnail_small"
+               gpu_class_webgl_v2_bifrost: {
+                 name: "WebGPU on older Mali Android phones",
+                 summary: "On Android phones with Mali-G31 to G76 graphics, whether a few keep WebGPU as the default instead of WebGL2.",
+                 arms: {
+                   bifrost_webgpu: {
+                     label: "WebGPU",
+                     description: "WebGPU stays the default on these phones."
+                   },
+                   bifrost_webgl2: {
+                     label: "WebGL2 (current)",
+                     description: "WebGL2 is the default on these phones, as their WebGPU froze and loaded slower."
+                   }
+                 },
+                 bucketWeights: {
+                   bifrost_webgpu: 5,
+                   bifrost_webgl2: 95
+ ... (4 more added lines; see GitHub link above)
```

#### 807. `bundles/bloxd.io/main.js` (Changed code · before: `L22059-L22065` → after: `L19487-L19507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19487-L19507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19487-L19507) · [Before (L22059-L22065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22059-L22065)

```diff
-               duels_build: {
-                 ...QU.c,
-                 title: "game:buildFight",
-                 description: "Build UHC PvP.\nFight with Nets, Spikes and Bows!",
-                 badges: [],
-                 largePicture: "bloxd_pvp_thumbnail_large",
-                 smallPicture: "bloxd_pvp_thumbnail_small"
+               mobile_action_buttons_v2: {
+                 name: "Attack and Use buttons for new mobile players",
+                 summary: "Whether new touch players get on-screen Attack and Use buttons and a crosshair by default.",
+                 arms: {
+                   on: {
+                     label: "Buttons",
+                     description: "Attack and Use buttons and a crosshair are on by default."
+                   },
+                   off: {
+                     label: "No buttons (current)",
+                     description: "No Attack and Use buttons or crosshair by default."
+                   }
+                 },
+                 bucketWeights: {
+                   on: 1,
+                   off: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 808. `bundles/bloxd.io/main.js` (Changed code · before: `L22067-L22073` → after: `L19509-L19558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19509-L19558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19509-L19558) · [Before (L22067-L22073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22067-L22073)

```diff
-               duels_bed: {
-                 ...QU.c,
-                 title: "game:bedFight",
-                 description: "Bed PvP.\nDestroy the opponent's bed and eliminate them to win!",
-                 badges: [],
-                 largePicture: "bloxd_bedwars_thumbnail_large",
-                 smallPicture: "bloxd_bedwars_thumbnail_small"
+               mobile_walk_curve_v1: {
+                 name: "Mobile walking speed",
+                 summary: "How the joystick's push sets walking speed when Precise Walking is on, the default.",
+                 arms: {
+                   short_creep: {
+                     label: "Shorter slow zone",
+                     description: "The slow walking band ends sooner, so a lighter push walks faster."
+                   },
+                   long_creep: {
+                     label: "Longer slow zone",
+                     description: "The slow walking band lasts longer, for finer control."
+                   },
+                   small_dead_zone: {
+                     label: "Smaller dead zone",
+                     description: "The player starts moving from a smaller push."
+                   },
+ ... (34 more added lines; see GitHub link above)
```

#### 809. `bundles/bloxd.io/main.js` (Changed code · before: `L22075-L22082` → after: `L19560-L19579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19560-L19579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19560-L19579) · [Before (L22075-L22082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22075-L22082)

```diff
-               bridge: {
-                 ...QU.c,
-                 title: "game:bridgeFight",
-                 description: "game:bridgeDescription",
-                 customLobbyCustomSchematicLimit: 10,
-                 badges: [],
-                 largePicture: "bloxd_bridge_thumbnail_large_1",
-                 smallPicture: "bloxd_bridge_thumbnail_small_1"
+               first_world_setup_v1: {
+                 name: "First My World setup (round 1)",
+                 summary: "Stopped 11-16: whether a player's first My World starts with picking its gamemode and map; too many left before Play.",
+                 arms: {
+                   setup: {
+                     label: "Setup first",
+                     description: "Players pick their world's gamemode and map before it opens."
+                   },
+                   control: {
+                     label: "Straight in",
+                     description: "Players go straight into a Survival world."
+                   }
+                 },
+                 bucketWeights: {
+                   setup: 0,
+                   control: 1
+ ... (4 more added lines; see GitHub link above)
```

#### 810. `bundles/bloxd.io/main.js` (Changed code · before: `L22084-L22095` → after: `L19581-L19600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19581-L19600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19581-L19600) · [Before (L22084-L22095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22084-L22095)

```diff
-               hideseek: hU.d,
-               schematicTester: {
-                 type: "Other",
-                 title: "Test Mode",
-                 description: "Test Mode",
-                 smallPicture: "bloxd_testGame_thumbnail_small",
-                 largePicture: "bloxd_testGame_thumbnail_large",
-                 badges: [],
-                 thumbnailUseLongRatio: !1,
-                 useRejoinLastLobbyButton: !0,
-                 additionalMetaTags: [],
-                 shaderPackPolicy: "allow"
+               first_world_setup_v2: {
+                 name: "First My World setup (round 2)",
+                 summary: "Stopped: whether a player's first My World starts with picking its gamemode, map and basic rules.",
+                 arms: {
+                   setup: {
+                     label: "Setup first",
+                     description: "Players pick gamemode, map, day and night, fall damage and guns before the world opens."
+                   },
+                   control: {
+                     label: "Straight in",
+                     description: "Players go straight into a Survival world."
+                   }
+                 },
+                 bucketWeights: {
+                   setup: 0,
+                   control: 1
+ ... (4 more added lines; see GitHub link above)
```

#### 811. `bundles/bloxd.io/main.js` (Changed code · before: `L22097-L22111` → after: `L19602-L19622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19602-L19622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19602-L19622) · [Before (L22097-L22111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22097-L22111)

```diff
-               classic: {
-                 ...EU.c,
-                 description: "game:peacefulDescription",
-                 urlGameName: "peaceful",
-                 smallPicture: "bloxd_peaceful_thumbnail_small",
-                 largePicture: "bloxd_peaceful_thumbnail_large",
-                 thumbnailUseLongRatio: !1,
-                 badges: [{
-                   type: "updated",
-                   dateAdded: new Date("2025-05-16T15:00:00Z")
-                 }],
-                 variationTitle: "game:peaceful",
-                 listedVariations: Fu,
-                 cardEyebrow: tu,
-                 showWorldsInsteadOfCustomLobbies: !0
+               first_world_setup_v3: {
+                 name: "First My World popup with Play first",
+                 summary: "Whether a player's first My World opens a popup leading with Play, options folded away, or goes straight in.",
+                 arms: {
+                   setup: {
+                     label: "Play first",
+                     description: "A popup with one big Play and options behind Customize; closing it starts the world too."
+                   },
+                   control: {
+                     label: "Straight in (current)",
+                     description: "Players go straight into a Survival world."
+                   }
+                 },
+                 bucketWeights: {
+                   setup: 0,
+                   control: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 812. `bundles/bloxd.io/main.js` (Changed code · before: `L22113-L22131` → after: `L19624-L19643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19624-L19643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19624-L19643) · [Before (L22113-L22131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22113-L22131)

```diff
-               classic_survival: {
-                 ...EU.c,
-                 description: "game:survivalDescription",
-                 urlGameName: "survival",
-                 smallPicture: "bloxd_survival_thumbnail_small",
-                 largePicture: "bloxd_survival_thumbnail_large",
-                 videoPreview: "bloxd_survival_preview_video",
-                 seoStandalonePage: !0,
-                 thumbnailUseLongRatio: !0,
-                 badges: [{
-                   type: "popular"
-                 }, {
-                   type: "updated",
-                   dateAdded: new Date("2026-09-22T12:00:00Z")
-                 }],
-                 variationTitle: "game:survival",
- ... (3 more removed lines; see GitHub link above)
+               loading_bar_v1: {
+                 name: "Loading screen progress",
+                 summary: "How the game's loading screen shows progress.",
+                 arms: {
+                   ring: {
+                     label: "Logo ring (current)",
+                     description: "A ring around the logo fills as the game loads."
+                   },
+                   bar: {
+                     label: "Progress bar",
+                     description: "A bar fills as the game loads."
+                   }
+                 },
+                 bucketWeights: {
+                   ring: 50,
+                   bar: 50
+ ... (4 more added lines; see GitHub link above)
```

#### 813. `bundles/bloxd.io/main.js` (Changed code · before: `L22133-L22149` → after: `L19645-L19665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19645-L19665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19645-L19665) · [Before (L22133-L22149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22133-L22149)

```diff
-               classic_creative: {
-                 ...EU.c,
-                 description: "game:creativeDescription",
-                 urlGameName: "creative",
-                 smallPicture: "bloxd_creative_thumbnail_small",
-                 largePicture: "bloxd_creative_thumbnail_large",
-                 seoStandalonePage: !0,
-                 thumbnailUseLongRatio: !1,
-                 badges: [{
-                   type: "updated",
-                   dateAdded: new Date("2025-05-16T15:00:00Z")
-                 }],
-                 variationTitle: "game:creative",
-                 listedVariations: Fu,
-                 cardEyebrow: tu,
-                 showWorldsInsteadOfCustomLobbies: !0,
- ... (1 more removed lines; see GitHub link above)
+               world_social_popup_v1: {
+                 name: "World invite popup",
+                 summary: "Whether a world's invite popup opens by itself when its owner spawns there.",
+                 arms: {
+                   off: {
+                     label: "Invite icon only",
+                     description: "The popup opens only when the owner taps the invite icon."
+                   },
+                   auto_open: {
+                     label: "Opens by itself (current)",
+                     description: "The popup opens as the owner spawns in their world."
+                   }
+                 },
+                 bucketWeights: {
+                   off: 1,
+                   auto_open: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 814. `bundles/bloxd.io/main.js` (Changed code · before: `L22151-L22166` → after: `L19667-L19686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19667-L19686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19667-L19686) · [Before (L22151-L22166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22151-L22166)

```diff
-               classic_creativeFlat: {
-                 ...EU.c,
-                 description: "game:creativeFlatDescription",
-                 urlGameName: "superflat-creative",
-                 smallPicture: "bloxd_creativeFlat_thumbnail_small",
-                 largePicture: "bloxd_creativeFlat_thumbnail_large",
-                 seoStandalonePage: !0,
-                 thumbnailUseLongRatio: !1,
-                 badges: [{
-                   type: "new",
-                   dateAdded: new Date("2026-10-08T12:00:00Z")
-                 }],
-                 variationTitle: "game:creativeFlat",
-                 listedVariations: Fu,
-                 cardEyebrow: tu,
-                 showWorldsInsteadOfCustomLobbies: !0
+               intel_gen78_wasm_v1: {
+                 name: "New client on old Intel GPUs",
+                 summary: "On Intel gen 7-8 graphics (about 2012 to 2015): new wasm client vs old JS client; all now get the new one.",
+                 arms: {
+                   wasm_webgl: {
+                     label: "New client",
+                     description: "The game runs on the new wasm client with WebGL2."
+                   },
+                   js_client: {
+                     label: "Old JS client",
+                     description: "The game runs on the old JS client."
+                   }
+                 },
+                 bucketWeights: {
+                   wasm_webgl: 100,
+                   js_client: 0
+ ... (4 more added lines; see GitHub link above)
```

#### 815. `bundles/bloxd.io/main.js` (Changed code · before: `L22168-L22174` → after: `L19688-L19712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19688-L19712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19688-L19712) · [Before (L22168-L22174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22168-L22174)

```diff
-               classic_worlds: {
-                 ...EU.c,
-                 description: "game:worldsDescription",
-                 smallPicture: "bloxd_my_world_thumbnail_small",
-                 variationTitle: "game:worlds",
-                 cardEyebrow: tu,
-                 showWorldsInsteadOfCustomLobbies: !0
+               safari26_lite_v1: {
+                 name: "WebGPU on Safari 26",
+                 summary: "On Safari 26 in the browser (Mac, iPhone; iPads stay on WebGL2), whether the old JS client defaults to WebGPU.",
+                 arms: {
+                   lite_default: {
+                     label: "WebGPU",
+                     description: "WebGPU is the default on Macs and iPhones; iPads keep WebGL2."
+                   },
+                   iphone_lite_default: {
+                     label: "WebGPU on iPhones only",
+                     description: "WebGPU is the default on iPhones only; Macs and iPads get WebGL2."
+                   },
+                   webgl_default: {
+                     label: "WebGL2 (current)",
+                     description: "WebGL2 is the default, the usual setting here."
+                   }
+ ... (9 more added lines; see GitHub link above)
```

#### 816. `bundles/bloxd.io/main.js` (Changed code · before: `L22176-L22183` → after: `L19714-L19739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19714-L19739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19714-L19739) · [Before (L22176-L22183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22176-L22183)

```diff
-               classic_2d: {
-                 ...EU.c,
-                 title: "game:2d_classic",
-                 description: "game:2dClassicDescription",
-                 smallPicture: "2d-thumbnail-compressed",
-                 badges: [{
-                   type: "limitedTimeGame"
-                 }]
+               onboarding_popup_v1: {
+                 name: "New-player welcome screen",
+                 summary: "Whether a new player's first home page asks for a name and a look.",
+                 arms: {
+                   one_screen: {
+                     label: "Name and look screen",
+                     description: "New players pick a name and a look on one screen."
+                   },
+                   one_screen_signin: {
+                     label: "Name and look with log in",
+                     description: "As the name and look screen, with an optional log in row for guests in the apps."
+                   },
+                   control: {
+                     label: "No screen (current)",
+                     description: "New players land on the home page with nothing shown, as before."
+                   }
+ ... (10 more added lines; see GitHub link above)
```

#### 817. `bundles/bloxd.io/main.js` (Changed code · before: `L22185-L22193` → after: `L19741-L19761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19741-L19761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19741-L19761) · [Before (L22185-L22193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22185-L22193)

```diff
-               classic_skyGrid: {
-                 ...EU.c,
-                 title: "Sky Grid",
-                 description: "Survive on an endless grid of blocks in the sky.",
-                 smallPicture: "bloxd_skygrid_thumbnail_small",
-                 largePicture: "bloxd_skygrid_thumbnail_large",
-                 badges: [{
-                   type: "limitedTimeGame"
-                 }]
+               ios_lowmem_msaa_v1: {
+                 name: "Antialiasing off on low-memory iOS",
+                 summary: "On iPhones and iPads with 3 GB or less, whether antialiasing off by default cuts crashes (only while switched on).",
+                 arms: {
+                   msaa_off: {
+                     label: "Antialiasing off",
+                     description: "Antialiasing is off by default, to save memory; players can turn it on."
+                   },
+                   control: {
+                     label: "Usual default (current)",
+                     description: "Antialiasing keeps its usual default."
+                   }
+                 },
+                 bucketWeights: {
+                   msaa_off: 50,
+                   control: 50
+ ... (5 more added lines; see GitHub link above)
```

#### 818. `bundles/bloxd.io/main.js` (Changed code · before: `L22195-L22199` → after: `L19763-L19787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19763-L19787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19763-L19787) · [Before (L22195-L22199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22195-L22199)

```diff
-               classic_anarchy: {
-                 ...EU.c,
-                 title: "Anarchy",
-                 description: "Fight for your mere existence in a brutal persistent open world",
-                 smallPicture: "gamemode_selector"
+               mobile_edge_guard_v1: {
+                 name: "Mobile stop at edges",
+                 summary: "On touch, whether running toward a drop of 3 or more blocks, or lava, stops the player at the edge.",
+                 arms: {
+                   short: {
+                     label: "Short stop",
+                     description: "The player stops at the edge; pushing on for 0.4 s or jumping goes over."
+                   },
+                   long: {
+                     label: "Long stop",
+                     description: "The player stops at the edge; pushing on for 1 s or jumping goes over."
+                   },
+                   off: {
+                     label: "No stop (current)",
+                     description: "The player can run off edges, as before."
+                   }
+ ... (9 more added lines; see GitHub link above)
```

#### 819. `bundles/bloxd.io/main.js` (Changed code · before: `L22201-L22216` → after: `L19789-L19819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19789-L19819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19789-L19819) · [Before (L22201-L22216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22201-L22216)

```diff
-               classic_smp2: {
-                 ...EU.c,
-                 title: "game:smp",
-                 description: "game:smpDescription",
-                 urlGameName: "smp",
-                 smallPicture: "bloxd_smp2_thumbnail_small",
-                 largePicture: "bloxd_smp2_thumbnail_large",
-                 thumbnailUseLongRatio: !0,
-                 canCreateCustomLobbies: !1,
-                 canCreatePublicRequestedLobbyName: !1,
-                 badges: [{
-                   type: "new",
-                   dateAdded: new Date("2026-06-05T11:00:00Z")
-                 }],
-                 cardEyebrow: tu,
-                 cardTitle: "game:smpCardTitle"
+               save_prompt_where_v1: {
+                 name: "Where guests are asked to save",
+                 summary: "Where a guest who plays is asked to log in to keep their progress, beyond today's homepage pop-up (not CrazyGames).",
+                 arms: {
+                   in_game: {
+                     label: "Card in the game",
+                     description: "A small corner card at a calm moment after 10 minutes of play."
+                   },
+                   exit_sheet: {
+                     label: "Ask on leaving",
+                     description: "A sheet asks them to save when they press Leave Lobby."
+                   },
+                   hud_chip: {
+                     label: "Save button",
+                     description: "A small Save button in the corner from 5 minutes of play."
+                   },
+ ... (15 more added lines; see GitHub link above)
```

#### 820. `bundles/bloxd.io/main.js` (Changed code · before: `L22218-L22228` → after: `L19821-L19841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19821-L19841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19821-L19841) · [Before (L22218-L22228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22218-L22228)

```diff
-               classic_survivalGuns: {
-                 ...EU.c,
-                 title: "game:survivalGuns",
-                 description: "game:survivalGunsDescription",
-                 urlGameName: "survival-with-guns",
-                 smallPicture: "bloxd_survivalguns_thumbnail_small",
-                 largePicture: "bloxd_survivalguns_thumbnail_large",
-                 badges: [],
-                 thumbnailUseLongRatio: !1,
-                 cardEyebrow: tu,
-                 cardTitle: "game:survivalGunsCardTitle"
+               save_prompt_look_v1: {
+                 name: "Save prompt wording",
+                 summary: "What the save pop-up says to a guest (not CrazyGames).",
+                 arms: {
+                   value: {
+                     label: "Save your progress",
+                     description: "Says how long they played and that guest progress lives only in this browser."
+                   },
+                   classic: {
+                     label: "Log in (current)",
+                     description: 'Today\'s "Log in to keep your progress".'
+                   }
+                 },
+                 bucketWeights: {
+                   value: 1,
+                   classic: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 821. `bundles/bloxd.io/main.js` (Changed code · before: `L22230-L22244` → after: `L19843-L19863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19843-L19863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19843-L19863) · [Before (L22230-L22244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22230-L22244)

```diff
-               survivalFactory: {
-                 ...EU.c,
-                 title: "game:survivalFactory",
-                 description: "game:survivalFactoryDescription",
-                 urlGameName: "build-a-factory",
-                 smallPicture: "bloxd_factory_thumbnail_small",
-                 largePicture: "bloxd_factory_thumbnail_large",
-                 badges: [{
-                   type: "updated",
-                   dateAdded: new Date("2026-06-12T11:00:00Z")
-                 }],
-                 thumbnailUseLongRatio: !1,
-                 customLobbyCustomSchematicLimit: 0,
-                 lastVariationSelectedKey: "survivalFactory",
-                 listedVariations: ["classic_survivalFactory", "classic_survivalFactoryPersistent"]
+               app_prompt_ingame_v1: {
+                 name: "Get the app, in the game",
+                 summary: "Phone and tablet browser players on bloxd.io are also asked to get the app inside a game.",
+                 arms: {
+                   in_game: {
+                     label: "Card in the game",
+                     description: "A small corner card at a calm moment after 10 minutes of play."
+                   },
+                   control: {
+                     label: "Homepage only (current)",
+                     description: "Only today's homepage pop-up."
+                   }
+                 },
+                 bucketWeights: {
+                   in_game: 1,
+                   control: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 822. `bundles/bloxd.io/main.js` (Changed code · before: `L22246-L22259` → after: `L19865-L19885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19865-L19885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19865-L19885) · [Before (L22246-L22259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22246-L22259)

```diff
-               classic_survivalFactory: {
-                 ...EU.c,
-                 title: "game:survivalFactory",
-                 description: "game:survivalFactoryDescription",
-                 smallPicture: "bloxd_factory_thumbnail_small",
-                 largePicture: "bloxd_factory_thumbnail_large",
-                 badges: [{
-                   type: "updated",
-                   dateAdded: new Date("2026-06-12T11:00:00Z")
-                 }],
-                 thumbnailUseLongRatio: !1,
-                 customLobbyCustomSchematicLimit: 0,
-                 lastVariationSelectedKey: "survivalFactory",
-                 listedVariations: ["classic_survivalFactory", "classic_survivalFactoryPersistent"]
+               daily_drop_ingame_v1: {
+                 name: "Daily chest ready, in the game",
+                 summary: "Players are told in the game when their Lucky Skin Block is ready.",
+                 arms: {
+                   toast: {
+                     label: "Card in the game",
+                     description: "A card at 3 minutes of play, once per chest, opening the Store over the game."
+                   },
+                   control: {
+                     label: "Homepage only (current)",
+                     description: "Only the homepage pointer and the Store."
+                   }
+                 },
+                 bucketWeights: {
+                   toast: 0,
+                   control: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 823. `bundles/bloxd.io/main.js` (Changed code · before: `L22261-L22275` → after: `L19887-L19907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19887-L19907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19887-L19907) · [Before (L22261-L22275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22261-L22275)

```diff
-               classic_survivalFactoryPersistent: {
-                 ...EU.c,
-                 title: "game:survivalFactory",
-                 description: "game:survivalFactoryPersistentDescription",
-                 smallPicture: "bloxd_factory_thumbnail_small",
-                 largePicture: "bloxd_factory_thumbnail_large",
-                 badges: [{
-                   type: "updated",
-                   dateAdded: new Date("2026-06-12T11:00:00Z")
-                 }],
-                 thumbnailUseLongRatio: !1,
-                 customLobbyCustomSchematicLimit: 0,
-                 variationTitle: "game:survivalFactoryPersistentVariation",
-                 lastVariationSelectedKey: "survivalFactory",
-                 listedVariations: ["classic_survivalFactory", "classic_survivalFactoryPersistent"]
+               ios_iphone_lowmem_v1: {
+                 name: "Lighter memory use on iPhones",
+                 summary: "On iPhone Safari, except models known to have 6 GB, whether using less memory cuts crashes.",
+                 arms: {
+                   lighter: {
+                     label: "Lighter memory",
+                     description: "When memory runs high, the game frees stored sounds and sheds load, such as render distance."
+                   },
+                   control: {
+                     label: "Usual memory (current)",
+                     description: "Memory is used as usual."
+                   }
+                 },
+                 bucketWeights: {
+                   lighter: 0,
+                   control: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 824. `bundles/bloxd.io/main.js` (Changed code · before: `L22277-L22287` → after: `L19909-L19929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19909-L19929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19909-L19929) · [Before (L22277-L22287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22277-L22287)

```diff
-               classic_survivalDayNight: {
-                 ...EU.c,
-                 title: "game:survivalDayNight",
-                 description: "game:survivalDayNightDescription",
-                 urlGameName: "day-night-survival",
-                 smallPicture: "bloxd_survivalDayNight_thumbnail_small",
-                 largePicture: "bloxd_survivalDayNight_thumbnail_large",
-                 badges: [],
-                 thumbnailUseLongRatio: !1,
-                 cardEyebrow: tu,
-                 cardTitle: "game:survivalDayNightCardTitle"
+               ios_mid_frames_v1: {
+                 name: "Extra frames on 120 Hz iPhones and iPads",
+                 summary: "On iPhones and iPads with 120 Hz screens, whether drawing an extra frame between the usual ones makes turning smoother.",
+                 arms: {
+                   mid_frames: {
+                     label: "Extra in-between frames",
+                     description: "Between its usual frames the game draws one more, turning the camera by the latest touch."
+                   },
+                   control: {
+                     label: "Usual frames (current)",
+                     description: "The game draws its frames as usual."
+                   }
+                 },
+                 bucketWeights: {
+                   mid_frames: 10,
+                   control: 90
+ ... (5 more added lines; see GitHub link above)
```

#### 825. `bundles/bloxd.io/main.js` (Changed code · before: `L22289-L22291` → after: `L19931-L19956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19931-L19956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19931-L19956) · [Before (L22289-L22291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22289-L22291)

```diff
-               testGym_empty: {
-                 ...NU.e,
-                 variationTitle: "Empty"
+               ios_banner_v1: {
+                 name: "Lighter banner ads on iOS",
+                 summary: "On bloxd.io in an iPhone or iPad browser, whether fewer or unloaded banner ads cut crashes.",
+                 arms: {
+                   clear: {
+                     label: "Unload hidden banners",
+                     description: "A banner ad seen for 3 s, then hidden for 30 s, is unloaded instead of kept in the background."
+                   },
+                   nobanner: {
+                     label: "No in-game banners",
+                     description: "No banner ads on the respawn screen, in-game menu or inventory, and hidden ones are unloaded."
+                   },
+                   control: {
+                     label: "Usual banners (current)",
+                     description: "Banner ads show and stay loaded as usual."
+                   }
+ ... (10 more added lines; see GitHub link above)
```

#### 826. `bundles/bloxd.io/main.js` (Changed code · before: `L22293-L22295` → after: `L19958-L19977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19958-L19977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19958-L19977) · [Before (L22293-L22295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22293-L22295)

```diff
-               testGym_mobs: {
-                 ...NU.e,
-                 variationTitle: "Mobs"
+               auto_pickup_v1: {
+                 bucketWeights: {
+                   on: 10,
+                   off: 90
+                 },
+                 recordCcuAnalytics: !0,
+                 ccuAnalyticsOtherLabels: ["game_name_with_variation"],
+                 primaryMetric: "day_play_minutes",
+                 name: "Drops fly to your inventory",
+                 summary: "Whether drops from broken blocks and killed mobs flying straight into the inventory keeps players playing longer.",
+                 arms: {
+                   on: {
+                     label: "Auto pickup",
+                     description: "Drops fly to the player and go into the inventory; full inventory leaves them on the ground."
+                   },
+                   off: {
+ ... (4 more added lines; see GitHub link above)
```

#### 827. `bundles/bloxd.io/main.js` (Changed code · before: `L22297-L22299` → after: `L19979-L19998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19979-L19998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L19979-L19998) · [Before (L22297-L22299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22297-L22299)

```diff
-               testGym_mobs_and_worldgen: {
-                 ...NU.e,
-                 variationTitle: "Mobs & Worldgen"
+               safari27_lite_v1: {
+                 name: "WebGPU on iPadOS 27",
+                 summary: "On iPads on iPadOS 27 in the browser, whether the old JS client defaults to WebGPU.",
+                 arms: {
+                   lite_default: {
+                     label: "WebGPU",
+                     description: "WebGPU is the default on iPads."
+                   },
+                   webgl_default: {
+                     label: "WebGL2 (current)",
+                     description: "WebGL2 is the default on iPads."
+                   }
+                 },
+                 bucketWeights: {
+                   lite_default: 10,
+                   webgl_default: 90
+ ... (4 more added lines; see GitHub link above)
```

#### 828. `bundles/bloxd.io/main.js` (Changed code · before: `L22301-L22303` → after: `L20000-L20025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20000-L20025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L20000-L20025) · [Before (L22301-L22303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22301-L22303)

```diff
-               testGym_imported_mobs: {
-                 ...NU.e,
-                 variationTitle: "Imported Mobs"
+               loading_character_v1: {
+                 bucketWeights: {
+                   immediate: 1,
+                   at_ready: 0,
+                   control: 0
+                 },
+                 recordCcuAnalytics: !0,
+                 ccuAnalyticsOtherLabels: ["site_used"],
+                 ccuFromExposure: !0,
+                 primaryMetric: "return_day_1",
+                 name: "Your character on the loading screen",
+                 summary: "Ended 12-03: every player's loading screen shows their character and party from the start.",
+                 arms: {
+                   immediate: {
+                     label: "From the start (current)",
+                     description: "Your character and party stand on the loading screen as soon as it shows."
+ ... (10 more added lines; see GitHub link above)
```

#### 829. `bundles/bloxd.io/main.js` (Changed code · before: `L22305-L22307` → after: `L20027-L20047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20027-L20047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L20027-L20047) · [Before (L22305-L22307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22305-L22307)

```diff
-               testGym_schematic: {
-                 ...NU.e,
-                 variationTitle: "Schematic"
+               enter_prompt_navy_v1: {
+                 name: "Plain prompt after leaving fullscreen",
+                 summary: "In game on Android and desktop browsers, whether a plain prompt after leaving fullscreen keeps players playing.",
+                 arms: {
+                   navy: {
+                     label: "Plain navy",
+                     description: "After leaving fullscreen, the Enter Bloxd prompt is plain navy with the game hidden behind it."
+                   },
+                   control: {
+                     label: "Blurred game (current)",
+                     description: "After leaving fullscreen, the Enter Bloxd prompt shows the blurred game behind it."
+                   }
+                 },
+                 bucketWeights: {
+                   navy: 1,
+                   control: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 830. `bundles/bloxd.io/main.js` (Changed code · before: `L22309-L22311` → after: `L20049-L20069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20049-L20069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L20049-L20069) · [Before (L22309-L22311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22309-L22311)

```diff
-               testGym_enchant_fragment_shader: {
-                 ...NU.e,
-                 variationTitle: "Fragment Shader"
+               new_player_games_v1: {
+                 name: "Great First Games row for new players",
+                 summary: "New players on bloxd.io and the apps: does a first-week row of the player-made games new players return to bring more back?",
+                 arms: {
+                   row: {
+                     label: "Great First Games row",
+                     description: "A row below Top Games of player-made games new players come back from most."
+                   },
+                   control: {
+                     label: "No row (current)",
+                     description: "The homepage stays as it is."
+                   }
+                 },
+                 bucketWeights: {
+                   row: 0,
+                   control: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 831. `bundles/bloxd.io/main.js` (Changed code · before: `L22313-L22315` → after: `L20071-L20095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20071-L20095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L20071-L20095) · [Before (L22313-L22315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22313-L22315)

```diff
-               testGym_enchant_item_drops: {
-                 ...NU.e,
-                 variationTitle: "Item Drops"
+               smp2_first_goal_v1: {
+                 name: "SMP first goal",
+                 summary: "For players new to the Bloxd SMP: today's one-step tutorial, a five-step Starter Path card, or the portal first.",
+                 bucketWeights: {
+                   starter_path: 0,
+                   portal_first: 0,
+                   control: 1
+                 },
+                 arms: {
+                   starter_path: {
+                     label: "Starter Path",
+                     description: "A card with five steps, from selling the starter dirt to a first wood pickaxe, then 100 gold."
+                   },
+                   portal_first: {
+                     label: "Portal first",
+                     description: "A card with two steps: jump into the portal, then chop 3 logs."
+ ... (9 more added lines; see GitHub link above)
```

#### 832. `bundles/bloxd.io/main.js` (Changed code · before: `L22317-L22319` → after: `L20097-L20116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20097-L20116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L20097-L20116) · [Before (L22317-L22319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22317-L22319)

```diff
-               testGym_enchant_bot_armour: {
-                 ...NU.e,
-                 variationTitle: "Bot Armour"
+               smp2_landing_v1: {
+                 name: "SMP safe first landings",
+                 summary: "For players new to the Bloxd SMP: where the portal drops them on their first three trips.",
+                 bucketWeights: {
+                   safe: 0,
+                   control: 1
+                 },
+                 arms: {
+                   safe: {
+                     label: "Safe landings",
+                     description: "The first three portal trips land in a forest at least 150 blocks from any protected base."
+                   },
+                   control: {
+                     label: "Anywhere (current)",
+                     description: "Each trip lands anywhere 100 to 9,999 blocks out."
+                   }
+ ... (4 more added lines; see GitHub link above)
```

#### 833. `bundles/bloxd.io/main.js` (Changed code · before: `L22321-L22323` → after: `L20118-L20158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20118-L20158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L20118-L20158) · [Before (L22321-L22323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22321-L22323)

```diff
-               testGym_void: {
-                 ...NU.e,
-                 variationTitle: "Void"
+               smp2_starter_kit_v1: {
+                 name: "SMP starter kit",
+                 summary: "For players new to the Bloxd SMP: tools and food on their first portal landing.",
+                 bucketWeights: {
+                   kit: 0,
+                   control: 1
+                 },
+                 arms: {
+                   kit: {
+                     label: "Starter kit",
+                     description: "A wood pickaxe, a wood axe and 3 bread on the first landing."
+                   },
+                   control: {
+                     label: "No kit (current)",
+                     description: "Nothing extra."
+                   }
+ ... (25 more added lines; see GitHub link above)
```

#### 834. `bundles/bloxd.io/main.js` (Changed code · before: `L22325-L22327` → after: `L20160-L20180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20160-L20180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L20160-L20180) · [Before (L22325-L22327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22325-L22327)

```diff
-               testGym_nametag_occlusion: {
-                 ...NU.e,
-                 variationTitle: "Nametag Occlusion"
+               ios_model_workers_v1: {
+                 name: "One model worker on iOS",
+                 summary: "On iPhones and iPads not known to have 6 GB or more, whether building 3D models on one worker, not two, cuts crashes.",
+                 arms: {
+                   one: {
+                     label: "One model worker",
+                     description: "3D models build on one background worker, to save memory."
+                   },
+                   control: {
+                     label: "Two model workers (current)",
+                     description: "3D models build on two background workers, as before."
+                   }
+                 },
+                 bucketWeights: {
+                   one: 50,
+                   control: 50
+ ... (5 more added lines; see GitHub link above)
```

#### 835. `bundles/bloxd.io/main.js` (Changed code · before: `L22329-L22331` → after: `L20182-L20202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20182-L20202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L20182-L20202) · [Before (L22329-L22331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22329-L22331)

```diff
-               testGym_busy: {
-                 ...NU.e,
-                 variationTitle: "Busy"
+               gifting_system_v1: {
+                 name: "Gifting system",
+                 summary: "Gift senders: wraps, messages, gifter levels and gift openings, against today's gifts (accounts, split by the server).",
+                 arms: {
+                   gifting: {
+                     label: "Wraps, messages and levels",
+                     description: "Senders pick wraps and messages, earn gifter levels, and gifts open with a show."
+                   },
+                   control: {
+                     label: "Today's gifts (current)",
+                     description: "Gifts send and arrive as they do today."
+                   }
+                 },
+                 bucketWeights: {
+                   gifting: 1,
+                   control: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 836. `bundles/bloxd.io/main.js` (Changed code · before: `L22333-L22335` → after: `L20204-L20223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20204-L20223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L20204-L20223) · [Before (L22333-L22335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22333-L22335)

```diff
-               testGym_particles: {
-                 ...NU.e,
-                 variationTitle: "Particles"
+               post_match_screen_v1: {
+                 name: "Match results screen",
+                 summary: "After a session-mode match, whether players see a results screen or today's text line.",
+                 arms: {
+                   results: {
+                     label: "Results screen",
+                     description: "Victory or Defeat, the winners, every player's stats with Advanced stats, MVP and SVPs, and Play Again."
+                   },
+                   control: {
+                     label: "Text line (current)",
+                     description: 'The usual "team wins" text over the match.'
+                   }
+                 },
+                 bucketWeights: {
+                   results: 1,
+                   control: 1
+ ... (4 more added lines; see GitHub link above)
```

#### 837. `bundles/bloxd.io/main.js` (Changed code · before: `L22337-L22339` → after: `L20225-L20255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20225-L20255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L20225-L20255) · [Before (L22337-L22339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22337-L22339)

```diff
-               testGym_interest: {
-                 ...NU.e,
-                 variationTitle: "Interest"
+               cg_first_screen_v1: {
+                 name: "CrazyGames first screen",
+                 summary: "What a new CrazyGames player's first home page shows.",
+                 arms: {
+                   control: {
+                     label: "Current page",
+                     description: "Today's home page."
+                   },
+                   hero_bedwars: {
+                     label: "Big Bedwars card",
+                     description: "A big Play now card for Bedwars above Top Games, until they've started 3 games."
+                   },
+                   hero_factory: {
+                     label: "Big Factory card",
+                     description: "A big Play now card for Build a Factory 2 above Top Games, until 3 games."
+                   },
+ ... (15 more added lines; see GitHub link above)
```

#### 838. `bundles/bloxd.io/main.js` (Changed code · before: `L22341-L22343` → after: `L20257-L20282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20257-L20282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L20257-L20282) · [Before (L22341-L22343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22341-L22343)

```diff
-               testGym_options: {
-                 ...NU.e,
-                 variationTitle: "Options"
+               cg_save_progress_v1: {
+                 name: "CrazyGames save your progress",
+                 summary: "Whether CrazyGames guests back from 10+ minutes of play are asked to log in to save their progress.",
+                 arms: {
+                   control: {
+                     label: "Sign-in prompt only (current)",
+                     description: "Only the existing sign-in prompt."
+                   },
+                   home_card: {
+                     label: "Home page card",
+                     description: "A card above Top Games on each return home once they have played 10+ minutes that visit, until closed."
+                   },
+                   popup: {
+                     label: "Popup",
+                     description: "The same ask as a popup, once per device."
+                   }
+ ... (10 more added lines; see GitHub link above)
```

#### 839. `bundles/bloxd.io/main.js` (Changed code · before: `L22345-L22347` → after: `L20284-L20304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20284-L20304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L20284-L20304) · [Before (L22345-L22347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22345-L22347)

```diff
-               testGym_cosmetic_studio: {
-                 ...NU.e,
-                 variationTitle: "Cosmetic Studio"
+               classic_home_v1: {
+                 name: "Old home page for new players",
+                 summary: "Whether new players do better on the home page from before September's redesign.",
+                 arms: {
+                   control: {
+                     label: "Current page",
+                     description: "Today's home page."
+                   },
+                   classic: {
+                     label: "Old home page",
+                     description: "The narrow friends strip, the header with its button row, a second page of Top Games and 8 games per row."
+                   }
+                 },
+                 bucketWeights: {
+                   control: 1,
+                   classic: 0
+ ... (5 more added lines; see GitHub link above)
```

#### 840. `bundles/bloxd.io/main.js` (Changed code · before: `L22349-L22359` → after: `L20306-L20327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20306-L20327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L20306-L20327) · [Before (L22349-L22359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22349-L22359)

```diff
-               infection: yU.b,
-               bingo: {
-                 type: "Survival",
-                 title: "game:bingo",
-                 description: "Craft Your Way to Bingo Glory!",
-                 smallPicture: "bloxd_bingo_thumbnail_small_1",
-                 largePicture: "bloxd_bingo_thumbnail_large_1",
-                 thumbnailUseLongRatio: !0,
-                 badges: [],
-                 useRejoinLastLobbyButton: !1,
-                 additionalMetaTags: []
+               portrait_fov_v1: {
+                 name: "Wider view when upright",
+                 summary: "Whether upright screens (phones, tablets, tall windows) get a wider default field of view, for players with no view setting saved.",
+                 arms: {
+                   wide: {
+                     label: "Wider view",
+                     description: "Upright screens default to a wider view; sideways play is unchanged."
+                   },
+                   control: {
+                     label: "Current view (current)",
+                     description: "Upright screens keep today's default view setting (120)."
+                   }
+                 },
+                 bucketWeights: {
+                   wide: 1,
+                   control: 1
+ ... (6 more added lines; see GitHub link above)
```

#### 841. `bundles/bloxd.io/main.js` (Changed code · before: `L22361-L22370` → after: `L20329-L20369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20329-L20369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L20329-L20369) · [Before (L22361-L22370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22361-L22370)

```diff
-               paintball: cU.e,
-               naturalDisaster: zU.b,
-               ninetyNineNights: JU.e,
-               lastStand: SU.c,
-               rocketParkour: {
-                 ...ZU.c,
-                 badges: [{
-                   type: "newMap",
-                   dateAdded: new Date("2025-07-14T11:00:00Z")
-                 }]
+               interest_picker_v1: {
+                 name: "Ask new players what they like to play",
+                 summary: "New players on bloxd.io and the apps: does asking what they like to play, and showing those games first, bring more back?",
+                 arms: {
+                   strip_reorder: {
+                     label: "Strip, picks first",
+                     description: "A strip above Top Games asks what they like to play; the picked kinds of game move to the front."
+                   },
+                   strip_ask: {
+                     label: "Strip, nothing moves",
+                     description: "The same strip, but the homepage stays as it is: what asking alone does."
+                   },
+                   strip_row: {
+                     label: "Strip, Picked for you row",
+                     description: "The same strip; the picks fill a Picked for you row above Top Games instead."
+                   },
+ ... (25 more added lines; see GitHub link above)
```

#### 842. `bundles/bloxd.io/main.js` (Changed code · before: `L22372-L22376` → after: `L20371-L20391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20371-L20391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L20371-L20391) · [Before (L22372-L22376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22372-L22376)

```diff
-               rocketParkour_sheep: {
-                 ...ZU.c,
-                 variationTitle: "game:rocketObby_sheep",
-                 variationThumbnailPicture: "rocketParkour_sheep",
-                 description: "game:rocketObby_sheep_desc"
+               rotate_prompt_v1: {
+                 name: "Turn your phone prompt",
+                 summary: "How a game that needs a sideways screen asks a phone held upright to turn.",
+                 arms: {
+                   turn_prompt: {
+                     label: "Turning phone",
+                     description: "A phone turning sideways on a loop, with a button to play upright instead."
+                   },
+                   control: {
+                     label: "Rotate Screen (current)",
+                     description: 'Today\'s rotate icon with "Rotate Screen" text and a Hide button.'
+                   }
+                 },
+                 bucketWeights: {
+                   turn_prompt: 90,
+                   control: 10
+ ... (5 more added lines; see GitHub link above)
```

#### 843. `bundles/bloxd.io/main.js` (Changed code · before: `L22378-L22382` → after: `L20393-L20412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20393-L20412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L20393-L20412) · [Before (L22378-L22382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22378-L22382)

```diff
-               rocketParkour_january: {
-                 ...ZU.c,
-                 variationTitle: "game:rocketObby_january",
-                 variationThumbnailPicture: "rocketParkour_january",
-                 description: "game:rocketObby_january_desc"
+               khr_warm_links_v1: {
+                 name: "Older Intel Windows WebGL2 shader warm-up pacing",
+                 summary: "Ended 12-01: compiling warm-up shaders one at a time won and is now how older Intel Windows PCs run the new client's WebGL2.",
+                 arms: {
+                   capped: {
+                     label: "One at a time (current)",
+                     description: "Shaders prepared after the world first shows compile one at a time."
+                   },
+                   control: {
+                     label: "All at once",
+                     description: "Shaders prepared after the world first shows all compile at once."
+                   }
+                 },
+                 bucketWeights: {
+                   capped: 1,
+                   control: 0
+ ... (4 more added lines; see GitHub link above)
```

#### 844. `bundles/bloxd.io/main.js` (Changed code · before: `L22384-L22394` → after: `L20414-L20434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20414-L20434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L20414-L20434) · [Before (L22384-L22394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22384-L22394)

```diff
-               arcadeMode: pU.d,
-               bridgeBattle: jU.d,
-               tsunami: rU.c,
-               cooking: IU.e,
-               knockout: RU.b,
-               skyIslands: OU.b,
-               skyIslands_solo: {
-                 ...OU.b,
-                 badges: [],
-                 variationTitle: "Solo",
-                 description: "Explore floating islands, mine resources, and battle for diamonds and glory!"
+               firefox_check_on_page_v1: {
+                 name: "Firefox browser check on the page",
+                 summary: "In Firefox, whether running the browser check unseen on the page, not in a hidden popup, asks fewer players to click.",
+                 arms: {
+                   on_page: {
+                     label: "Unseen on the page",
+                     description: "The browser check runs on the page, unseen; its popup shows only if Cloudflare asks for a click."
+                   },
+                   control: {
+                     label: "In the hidden popup (current)",
+                     description: "The browser check runs inside the closed popup, which shows if Cloudflare asks for a click."
+                   }
+                 },
+                 bucketWeights: {
+                   on_page: 0,
+                   control: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 845. `bundles/bloxd.io/main.js` (Changed code · before: `L22396-L22400` → after: `L20436-L20461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20436-L20461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L20436-L20461) · [Before (L22396-L22400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22396-L22400)

```diff
-               skyIslands_teams: {
-                 ...OU.b,
-                 badges: [],
-                 variationTitle: "Teams",
-                 description: "Explore floating islands, mine resources, and conquer the islands for your team!"
+               login_ask_v1: {
+                 name: "Ask guests with 20+ minutes to log in",
+                 summary: "Whether guests with 20+ minutes of account play are asked on the home page to log in, by a banner or a popup (not CrazyGames).",
+                 arms: {
+                   banner: {
+                     label: "Top banner",
+                     description: "A line at the top of the home page with Log in, until closed."
+                   },
+                   popup: {
+                     label: "Popup",
+                     description: "The login popup, titled Save your progress, once per device."
+                   },
+                   control: {
+                     label: "Sign-in prompt only (current)",
+                     description: "Only the existing sign-in prompt."
+                   }
+ ... (10 more added lines; see GitHub link above)
```

#### 846. `bundles/bloxd.io/main.js` (Changed code · before: `L22402-L22409` → after: `L20463-L20483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20463-L20483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L20463-L20483) · [Before (L22402-L22409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22402-L22409)

```diff
-               skyIslands_blitz: {
-                 ...OU.b,
-                 badges: [{
-                   type: "updated",
-                   dateAdded: new Date("2026-04-18T09:00:00Z")
-                 }],
-                 variationTitle: "Blitz",
-                 description: "Fast-paced version of Sky Islands keeping you on your toes while you rush through the phases!"
+               ios_jsfloor_v1: {
+                 name: "iOS memory budget counts JS",
+                 summary: "On iOS Safari, whether a memory budget that counts the browser's JavaScript memory cuts crashes.",
+                 arms: {
+                   floor: {
+                     label: "Budget counts JS",
+                     description: "Fewer chunks kept from the start, and memory shed sooner, on lower-memory devices."
+                   },
+                   control: {
+                     label: "Usual budget (current)",
+                     description: "The memory budget as before."
+                   }
+                 },
+                 bucketWeights: {
+                   floor: 50,
+                   control: 50
+ ... (5 more added lines; see GitHub link above)
```

#### 847. `bundles/bloxd.io/main.js` (Changed code · before: `L22411-L22418` → after: `L20485-L20505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20485-L20505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L20485-L20505) · [Before (L22411-L22418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22411-L22418)

```diff
-               skyIslands_pve: {
-                 ...OU.b,
-                 badges: [{
-                   type: "updated",
-                   dateAdded: new Date("2026-04-19T09:00:00Z")
-                 }],
-                 variationTitle: "PvE",
-                 description: "No damage to other players, claim your island, fight mobs and explore the islands in this more peaceful mode"
+               android_prejoin_warm_v1: {
+                 name: "Shader warm-up before joining on Android",
+                 summary: "Android Chrome-engine pages on WebGPU: does preparing first-view shaders before joining load games faster? Load time decides.",
+                 arms: {
+                   on: {
+                     label: "Warm-up before join (current)",
+                     description: "The first view's shaders are prepared at home and while joining."
+                   },
+                   off: {
+                     label: "No warm-up",
+                     description: "The first view's shaders are prepared once the game starts drawing it."
+                   }
+                 },
+                 bucketWeights: {
+                   on: 90,
+                   off: 10
+ ... (5 more added lines; see GitHub link above)
```

#### 848. `bundles/bloxd.io/main.js` (Changed code · before: `L22420-L22424` → after: `L20507-L20531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20507-L20531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L20507-L20531) · [Before (L22420-L22424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22420-L22424)

```diff
-               pvpCiv: VU.b,
-               clutch: fU.b,
-               clutch_1v1: {
-                 ...fU.b,
-                 variationTitle: "1v1"
+               android_held_frames_v1: {
+                 name: "Frozen frames on Android browsers",
+                 summary: "On Android browsers playing the new client, two ways to stop the picture freezing for seconds while the graphics chip catches up.",
+                 arms: {
+                   flush: {
+                     label: "Send frames on at once",
+                     description: "Each finished frame is sent to the graphics chip straight away."
+                   },
+                   pause_compiles: {
+                     label: "Pause shader prep",
+                     description: "Shaders prepared in the background wait while frames are stuck, and go one at a time."
+                   },
+                   control: {
+                     label: "As before (current)",
+                     description: "Frames and background shader prep as before."
+                   }
+ ... (9 more added lines; see GitHub link above)
```

#### 849. `bundles/bloxd.io/main.js` (Changed code · before: `L22426-L22428` → after: `L20533-L20554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20533-L20554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L20533-L20554) · [Before (L22426-L22428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22426-L22428)

```diff
-               clutch_2v2: {
-                 ...fU.b,
-                 variationTitle: "2v2"
+               shader_pack_preset_v1: {
+                 name: "Shader pack on by default",
+                 summary: "Whether players who can run shader packs and have none get the Low preset by default.",
+                 arms: {
+                   low: {
+                     label: "Low preset",
+                     description: "The Low shader pack preset is on by default, from their first game."
+                   },
+                   control: {
+                     label: "No pack (current)",
+                     description: "No shader pack: Bloxd as it looks today."
+                   }
+                 },
+                 bucketWeights: {
+                   low: 1,
+                   control: 1
+ ... (6 more added lines; see GitHub link above)
```
