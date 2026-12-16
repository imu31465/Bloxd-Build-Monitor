# Changed — Bundle Modifications Report (Part 083 / 083)

- **Updated at**: `2026-12-17T00:52 JST`
- **Part**: `83 / 83` (**298** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 082](part-082.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/main.js` (f5x29.8b65fa83 → kqlyxh.90a31328 · continued)

- **File**: `bundles/preprod.bloxd.io/main.js` (2220 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78)

#### 1923. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29477` → after: `L29724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L29724) · [Before (L29477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29477)

```diff
-               "number" === typeof kD && Number.isInteger(kD) && kD >= 1 && kD <= DD ? this.index = kD : (null !== kD && console.warn(`Stored static server ${String(kD)} is not one of 1-${DD}; picking again`), this.index = 1 + Math.floor(FD() * DD), JD.setItem(eD, this.index))
+               "number" === typeof pI && Number.isInteger(pI) && pI >= 1 && pI <= II ? this.index = pI : (null !== pI && console.warn(`Stored static server ${String(pI)} is not one of 1-${II}; picking again`), this.index = 1 + Math.floor(iI() * II), JI.setItem(eI, this.index))
```

#### 1924. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29488` → after: `L29735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L29735) · [Before (L29488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29488)

```diff
-               null !== kD ? console.warn(`Static server ${this.index} failed its check twice (${kD}); static server ${FD} from the next page load`) : this.storage.setItem(eD, this.index)
+               null !== pI ? console.warn(`Static server ${this.index} failed its check twice (${pI}); static server ${iI} from the next page load`) : this.storage.setItem(eI, this.index)
```

#### 1925. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29492` → after: `L29739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L29739) · [Before (L29492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29492)

```diff
-             const JD = await (0, tD.m)(`${DD}/version`, {
+             const JI = await (0, kI.q)(`${II}/version`, {
```

#### 1926. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29495` → after: `L29742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L29742) · [Before (L29495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29495)

```diff
-             return null === JD ? "no answer" : JD >= 200 && JD < 300 ? null : `HTTP ${JD}`
+             return null === JI ? "no answer" : JI >= 200 && JI < 300 ? null : `HTTP ${JI}`
```

#### 1927. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29497` → after: `L29744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L29744) · [Before (L29497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29497)

```diff
-           var rD = FD(892);
+           var LI = iI(976);
```

#### 1928. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29500-L29502` → after: `L29747-L29749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29747-L29749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L29747-L29749) · [Before (L29500-L29502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29500-L29502)

```diff
-               this.indexUrl = pD.e.urls.index, this.staticUrl = (() => {
-                 if ((0, sD.i)()) return "/no-cdn-static";
-                 const DD = new yD((0, sD.d)() ? 1 : 8, jD.h);
+               this.indexUrl = MI.b.urls.index, this.staticUrl = (() => {
+                 if ((0, rI.k)()) return "/no-cdn-static";
+                 const II = new PI((0, rI.g)() ? 1 : 8, xI.g);
```

#### 1929. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29504-L29505` → after: `L29751-L29752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29751-L29752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L29751-L29752) · [Before (L29504-L29505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29504-L29505)

```diff
-                 let JD = `https://static${DD.index}.bloxd.io`;
-                 return (0, uD.isThroughDiscordProxy)() ? JD = `https://${pD.e.discordDomain}/bloxd-static/${DD.index}` : (0, sD.d)() && (JD = `https://static${DD.index}.preprod.bloxd.io`), (0, rD.d)((() => {
+                 let JI = `https://static${II.index}.bloxd.io`;
+                 return (0, wI.isThroughDiscordProxy)() ? JI = `https://${MI.b.discordDomain}/bloxd-static/${II.index}` : (0, rI.g)() && (JI = `https://static${II.index}.preprod.bloxd.io`), (0, LI.b)((() => {
```

#### 1930. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29508` → after: `L29755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L29755) · [Before (L29508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29508)

```diff
-               })(), this.s3Url = pD.e.urls.s3, this.texturePackUrl = (0, uD.isThroughDiscordProxy)() ? `https://${pD.e.discordDomain}/texture-pack` : "https://raw.githubusercontent.com/Bloxdy/texturePacks/main/_json", this.wsUrlPrefix = (0, sD.i)() ? "ws://" : "wss://"
+               })(), this.s3Url = MI.b.urls.s3, this.texturePackUrl = (0, wI.isThroughDiscordProxy)() ? `https://${MI.b.discordDomain}/texture-pack` : "https://raw.githubusercontent.com/Bloxdy/texturePacks/main/_json", this.wsUrlPrefix = (0, rI.k)() ? "ws://" : "wss://"
```

#### 1931. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29511` → after: `L29758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L29758) · [Before (L29511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29511)

```diff
-               return (0, uD.isThroughDiscordProxy)() ? `https://${pD.e.discordDomain}/social/${DD}` : (0, dD.$)(DD)
+               return (0, wI.isThroughDiscordProxy)() ? `https://${MI.b.discordDomain}/social/${II}` : (0, gI.X)(II)
```

#### 1932. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29515-L29516` → after: `L29762-L29763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29762-L29763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L29762-L29763) · [Before (L29515-L29516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29515-L29516)

```diff
-               const FD = (0, UD.e)("game", !0);
-               if (null !== FD) return kD.d.value(FD);
+               const iI = (0, mI.f)("game", !0);
+               if (null !== iI) return pI.c.value(iI);
```

#### 1933. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29519-L29520` → after: `L29766-L29767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29766-L29767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L29766-L29767) · [Before (L29519-L29520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29519-L29520)

```diff
-                   if ((0, sD.i)()) return "game";
-                   const JD = (0, zD.X)(DD);
+                   if ((0, rI.k)()) return "game";
+                   const JI = (0, uI.K)(II);
```

#### 1934. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29526` → after: `L29773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L29773) · [Before (L29526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29526)

```diff
-                   return `game/${kD}/${FD}`
+                   return `game/${pI}/${iI}`
```

#### 1935. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29528-L29531` → after: `L29775-L29778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29775-L29778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L29775-L29778) · [Before (L29528-L29531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29528-L29531)

```diff
-                 if (null === FD) return console.error("Invalid gameServerUrl for Discord client:", DD), kD.d.error("Badly formatted IP. Please report this error on Discord.");
-                 JD = `wss://${pD.e.discordDomain}/${FD}`
-               } else JD = `${GD.wsUrlPrefix}${(0,xD.s)(DD)}`;
-               return kD.d.value(JD)
+                 if (null === iI) return console.error("Invalid gameServerUrl for Discord client:", II), pI.c.error("Badly formatted IP. Please report this error on Discord.");
+                 JI = `wss://${MI.b.discordDomain}/${iI}`
+               } else JI = `${XI.wsUrlPrefix}${(0,EI.u)(II)}`;
+               return pI.c.value(JI)
```

#### 1936. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29537` → after: `L29784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L29784) · [Before (L29537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29537)

```diff
-         }, , , , (DD, JD, FD) => {
+         }, , (II, JI, iI) => {
```

#### 1937. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29539` → after: `L29786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L29786) · [Before (L29539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29539)

```diff
-             e: () => jD
+             b: () => xI
```

#### 1938. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29541-L29546` → after: `L29788-L29793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29788-L29793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L29788-L29793) · [Before (L29541-L29546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29541-L29546)

```diff
-           var kD = FD(414),
-             sD = FD(870),
-             UD = FD(378),
-             xD = FD(837),
-             dD = FD(1467),
-             uD = FD(383);
+           var pI = iI(453),
+             rI = iI(955),
+             mI = iI(411),
+             EI = iI(908),
+             gI = iI(1584),
+             wI = iI(415);
```

#### 1939. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29548` → after: `L29795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L29795) · [Before (L29548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29548)

```diff
-           var zD = FD(791);
+           var uI = iI(870);
```

#### 1940. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29551` → after: `L29798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L29798) · [Before (L29551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29551)

```diff
-               this.Vj = DD, this.clientEnvironment = void 0, this.discordClientID = void 0, this.discordEmojiId = void 0, this.discordDomain = void 0, this.urls = void 0, this.discordRoutePrefix = ".proxy", this.clientEnvironment = this.getClientEnvironment(), this.discordClientI … [truncated]
+               this.Vx = II, this.clientEnvironment = void 0, this.discordClientID = void 0, this.discordEmojiId = void 0, this.discordDomain = void 0, this.urls = void 0, this.discordRoutePrefix = ".proxy", this.clientEnvironment = this.getClientEnvironment(), this.discordClientI … [truncated]
```

#### 1941. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29560` → after: `L29807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L29807) · [Before (L29560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29560)

```diff
-               return pD ? kD.e.LOCAL : this.Vj.isPreprod ? kD.e.PREPROD : kD.e.PRODUCTION
+               return MI ? pI.e.LOCAL : this.Vx.isPreprod ? pI.e.PREPROD : pI.e.PRODUCTION
```

#### 1942. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29564` → after: `L29811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L29811) · [Before (L29564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29564)

```diff
-               if (null !== (DD = this.Vj.client) && void 0 !== DD && DD.throughDiscordProxy) return `https://${this.discordDomain}/index`;
+               if (null !== (II = this.Vx.client) && void 0 !== II && II.throughDiscordProxy) return `https://${this.discordDomain}/index`;
```

#### 1943. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29566-L29567` → after: `L29813-L29814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29813-L29814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L29813-L29814) · [Before (L29566-L29567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29566-L29567)

```diff
-               const JD = (0, dD.e)("index");
-               return null !== JD ? JD : (0, uD.i)() ? `http://${(0,xD.r)()}:${uD.e.indexServerPort}` : this.Vj.urls.productionIndexUrl()
+               const JI = (0, gI.f)("index");
+               return null !== JI ? JI : (0, wI.k)() ? `http://${(0,EI.t)()}:${wI.h.indexServerPort}` : this.Vx.urls.productionIndexUrl()
```

#### 1944. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29571` → after: `L29818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L29818) · [Before (L29571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29571)

```diff
-               return null !== (JD = this.Vj.client) && void 0 !== JD && JD.throughDiscordProxy ? `https://${this.discordDomain}/s3` : (pD || null !== (0, dD.c)()) && UD.e.useLocalDatabase ? `${DD}/local-s3/bloxdhop` : "https://cdn.bloxd.io"
+               return null !== (JI = this.Vx.client) && void 0 !== JI && JI.throughDiscordProxy ? `https://${this.discordDomain}/s3` : (MI || null !== (0, gI.c)()) && mI.c.useLocalDatabase ? `${II}/local-s3/bloxdhop` : "https://cdn.bloxd.io"
```

#### 1945. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29587-L29588` → after: `L29834-L29835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29834-L29835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L29834-L29835) · [Before (L29587-L29588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29587-L29588)

```diff
-                   console.warn(`The ${DD} environment variable is improperly formatted in production mode. Any Discord integrations will break as a consequence.`)
-                 } else console.warn(`The ${DD} environment variable is missing in production mode. Any Discord integrations will break as a consequence.`);
+                   console.warn(`The ${II} environment variable is improperly formatted in production mode. Any Discord integrations will break as a consequence.`)
+                 } else console.warn(`The ${II} environment variable is missing in production mode. Any Discord integrations will break as a consequence.`);
```

#### 1946. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29591` → after: `L29838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L29838) · [Before (L29591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29591)

```diff
-               return this.Vj.isPreprod ? sD.g.discordPreprodId : sD.g.discordProductionId
+               return this.Vx.isPreprod ? rI.g.discordPreprodId : rI.g.discordProductionId
```

#### 1947. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29597` → after: `L29844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L29844) · [Before (L29597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29597)

```diff
-             isPreprod: (0, uD.d)(),
+             isPreprod: (0, wI.g)(),
```

#### 1948. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29608` → after: `L29855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L29855) · [Before (L29608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29608)

```diff
-             e: () => UD
+             f: () => mI
```

#### 1949. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29628` → after: `L29875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L29875) · [Before (L29628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29628)

```diff
-             return `${JD?FD.replace(/^http/,"ws"):FD}${kD}/${DD}`
+             return `${JI?iI.replace(/^http/,"ws"):iI}${pI}/${II}`
```

#### 1950. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29630` → after: `L29877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L29877) · [Before (L29630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29630)

```diff
-         }, , , , , , (DD, JD, FD) => {
+         }, , , , , , , , (II, JI, iI) => {
```

#### 1951. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29632-L29633` → after: `L29879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L29879) · [Before (L29632-L29633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29632-L29633)

```diff
-             c: () => zD,
-             e: () => UD,
+             d: () => uI,
```

#### 1952. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29636-L29638` → after: `L29882-L29883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29882-L29883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L29882-L29883) · [Before (L29636-L29638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29636-L29638)

```diff
-             k: () => uD,
-             m: () => jD,
-             o: () => tD,
+             j: () => rI,
+             n: () => wI,
```

#### 1953. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29640` → after: `L29885-L29887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29885-L29887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L29885-L29887) · [Before (L29640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29640)

```diff
-             t: () => dD
+             s: () => kI,
+             u: () => EI,
+             v: () => gI
```

#### 1954. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29650` → after: `L29897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L29897) · [Before (L29650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29650)

```diff
-             const FD = null !== (JD = null === DD || void 0 === DD ? void 0 : DD.reason) && void 0 !== JD ? JD : DD && kD.get(DD);
+             const iI = null !== (JI = null === II || void 0 === II ? void 0 : II.reason) && void 0 !== JI ? JI : II && pI.get(II);
```

#### 1955. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29744-L29746` → after: `L29991-L29992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29991-L29992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L29991-L29992) · [Before (L29744-L29746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29744-L29746)

```diff
-             c: () => cD,
-             d: () => QD,
-             h: () => hD,
+             f: () => nI,
+             g: () => UI,
```

#### 1956. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29748-L29750` → after: `L29994-L29998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29994-L29998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L29994-L29998) · [Before (L29748-L29750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29748-L29750)

```diff
-             n: () => ED,
-             r: () => BD,
-             u: () => MD,
+             m: () => LI,
+             p: () => jI,
+             q: () => HI,
+             s: () => fI,
+             w: () => aI,
```

#### 1957. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29752-L29755` → after: `L30000-L30006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30000-L30006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30000-L30006) · [Before (L29752-L29755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29752-L29755)

```diff
-             C: () => vD,
-             G: () => oD,
-             K: () => ND,
-             M: () => lD,
+             z: () => dI,
+             A: () => sI,
+             B: () => RI,
+             E: () => tI,
+             F: () => KI,
+             H: () => YI,
+             L: () => bI,
```

#### 1958. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29757-L29761` → after: `L30008-L30009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30008-L30009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30008-L30009) · [Before (L29757-L29761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29757-L29761)

```diff
-             Q: () => nD,
-             R: () => PD,
-             U: () => iD,
-             W: () => ZD,
-             Y: () => bD,
+             T: () => AI,
+             X: () => cI,
```

#### 1959. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29765-L29768` → after: `L30014-L30015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30014-L30015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30014-L30015) · [Before (L29765-L29768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29765-L29768)

```diff
-             hb: () => TD,
-             ib: () => VD,
-             mb: () => KD,
-             qb: () => OD
+             jb: () => GI,
+             mb: () => QI
```

#### 1960. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29770-L29772` → after: `L30017-L30019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30017-L30019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30017-L30019) · [Before (L29770-L29772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29770-L29772)

```diff
-           var kD = FD(1483),
-             sD = FD(383),
-             UD = FD(723);
+           var pI = iI(1600),
+             rI = iI(415),
+             mI = iI(784);
```

#### 1961. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29790` → after: `L30037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30037) · [Before (L29790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29790)

```diff
-               return void 0 === JD ? DD : `[${DD}${JD}]`
+               return void 0 === JI ? II : `[${II}${JI}]`
```

#### 1962. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29794` → after: `L30041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30041) · [Before (L29794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29794)

```diff
-             zD = new RegExp(`^[0-9A-Z]?(?:${uD(["anal","ass","bum","butt","cok","coon","cox","crap","cum","fak","hoar","hore","jap","kum","lust","mong","muff","nob","poon","scat","sob","spac","spic","tit"])})$`);
+             uI = new RegExp(`^[0-9A-Z]?(?:${wI(["anal","ass","bum","butt","cok","coon","cox","crap","cum","fak","hoar","hore","jap","kum","lust","mong","muff","nob","poon","scat","sob","spac","spic","tit"])})$`);
```

#### 1963. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29799-L29801` → after: `L30046-L30048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30046-L30048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30046-L30048) · [Before (L29799-L29801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29799-L29801)

```diff
-           var tD = FD(837),
-             eD = FD(1467),
-             yD = FD(693);
+           var kI = iI(908),
+             eI = iI(1584),
+             PI = iI(749);
```

#### 1964. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29805` → after: `L30052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30052) · [Before (L29805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29805)

```diff
-             return !(0, UD.B)(DD) && Date.now() - DD < hD
+             return !(0, mI.G)(II) && Date.now() - II < DI
```

#### 1965. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29807` → after: `L30054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30054) · [Before (L29807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29807)

```diff
-           const GD = Object.values(sD.e.socialServerPorts);
+           const XI = Object.values(rI.h.socialServerPorts);
```

#### 1966. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29814` → after: `L30061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30061) · [Before (L29814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29814)

```diff
-             return (0, yD.b)(DD) ? SD : LD
+             return (0, PI.c)(II) ? hI : qI
```

#### 1967. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29822` → after: `L30069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30069) · [Before (L29822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29822)

```diff
-             const JD = Object.keys(sD.e.socialServerPorts).map((DD => Number(DD)));
+             const JI = Object.keys(rI.h.socialServerPorts).map((II => Number(II)));
```

#### 1968. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29827-L29828` → after: `L30074-L30075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30074-L30075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30074-L30075) · [Before (L29827-L29828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29827-L29828)

```diff
-             const JD = (0, eD.e)(`social${DD}`);
-             return null !== JD ? JD : (0, sD.i)() ? `http://${(0,tD.r)()}:${sD.e.socialServerPorts[DD]}` : (0, sD.d)() ? `https://social${DD}.preprod.bloxd.io` : `https://social${DD}.bloxd.io`
+             const JI = (0, eI.f)(`social${II}`);
+             return null !== JI ? JI : (0, rI.k)() ? `http://${(0,kI.t)()}:${rI.h.socialServerPorts[II]}` : (0, rI.g)() ? `https://social${II}.preprod.bloxd.io` : `https://social${II}.bloxd.io`
```

#### 1969. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29832` → after: `L30079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30079) · [Before (L29832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29832)

```diff
-             return `social_updates_${DD}`
+             return `social_updates_${II}`
```

#### 1970. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29860` → after: `L30107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30107) · [Before (L29860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29860)

```diff
-             RD = new RegExp(`[?&]${ND}=([0-9a-zA-Z]+)`);
+             SI = new RegExp(`[?&]${sI}=([0-9a-zA-Z]+)`);
```

#### 1971. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29864` → after: `L30111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30111) · [Before (L29864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29864)

```diff
-             return JD.length >= YD && JD.length <= MD ? JD : null
+             return JI.length >= oI && JI.length <= fI ? JI : null
```

#### 1972. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29869` → after: `L30116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30116) · [Before (L29869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29869)

```diff
-             return HD(null !== (JD = null === (FD = RD.exec(DD)) || void 0 === FD ? void 0 : FD[1]) && void 0 !== JD ? JD : DD)
+             return TI(null !== (JI = null === (iI = SI.exec(II)) || void 0 === iI ? void 0 : iI[1]) && void 0 !== JI ? JI : II)
```

#### 1973. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29888` → after: `L30135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30135) · [Before (L29888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29888)

```diff
-             if ((0, UD.B)(DD)) return JD.push("Party Code is empty"), JD;
+             if ((0, mI.G)(II)) return JI.push("Party Code is empty"), JI;
```

#### 1974. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29891` → after: `L30138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30138) · [Before (L29891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29891)

```diff
-             return Object.keys(sD.e.socialServerPorts).includes(String(FD)) || JD.push("First digit of Party Code must be valid Social Server index"), 0 === JD.length && jD(DD) && JD.push(PD), JD
+             return Object.keys(rI.h.socialServerPorts).includes(String(iI)) || JI.push("First digit of Party Code must be valid Social Server index"), 0 === JI.length && xI(II) && JI.push(YI), JI
```

#### 1975. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29896-L29897` → after: `L30143-L30144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30143-L30144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30143-L30144) · [Before (L29896-L29897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29896-L29897)

```diff
-             const FD = Object.keys(sD.e.socialServerPorts),
-               UD = (0, kD.c)(DD, 0, Object.keys(sD.e.socialServerPorts).length),
+             const iI = Object.keys(rI.h.socialServerPorts),
+               mI = (0, pI.c)(II, 0, Object.keys(rI.h.socialServerPorts).length),
```

#### 1976. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29902` → after: `L30149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30149) · [Before (L29902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29902)

```diff
-               const DD = `${xD}${((uD+kD)%dD).toString(36).toUpperCase()}`;
+               const II = `${EI}${((wI+pI)%gI).toString(36).toUpperCase()}`;
```

#### 1977. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29905` → after: `L30152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30152) · [Before (L29905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29905)

```diff
-             throw new Error(`Every Party Code with prefix ${xD} is profane`)
+             throw new Error(`Every Party Code with prefix ${EI} is profane`)
```

#### 1978. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29907` → after: `L30154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30154) · [Before (L29907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29907)

```diff
-         }, , , , , , (DD, JD, FD) => {
+         }, , , , (II, JI, iI) => {
```

#### 1979. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29919` → after: `L30166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30166) · [Before (L29919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29919)

```diff
-         }, , , , , , , (DD, JD, FD) => {
+         }, , , , (II, JI, iI) => {
```

#### 1980. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29921` → after: `L30168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30168) · [Before (L29921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29921)

```diff
-             d: () => sD
+             c: () => rI
```

#### 1981. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29994` → after: `L30241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30241) · [Before (L29994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29994)

```diff
-         }, , , , , (DD, JD, FD) => {
+         }, , , , , , , , (II, JI, iI) => {
```

#### 1982. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29997-L29998` → after: `L30244-L30245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30244-L30245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30244-L30245) · [Before (L29997-L29998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L29997-L29998)

```diff
-             g: () => tD,
-             h: () => eD
+             i: () => kI,
+             m: () => eI
```

#### 1983. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30000` → after: `L30247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30247) · [Before (L30000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30000)

```diff
-           var kD = FD(25),
+           var pI = iI(28),
```

#### 1984. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30002-L30004` → after: `L30249-L30251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30249-L30251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30249-L30251) · [Before (L30002-L30004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30002-L30004)

```diff
-             UD = FD(27),
-             xD = FD(723),
-             dD = FD(1501);
+             mI = iI(32),
+             EI = iI(784),
+             gI = iI(1614);
```

#### 1985. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30016-L30017` → after: `L30263-L30264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30263-L30264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30263-L30264) · [Before (L30016-L30017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30016-L30017)

```diff
-                 FD = UD.h.getItem(zD);
-               if ((0, xD.B)(FD) || JD.push(FD), "undefined" !== typeof navigator) {
+                 iI = mI.g.getItem(uI);
+               if ((0, EI.G)(iI) || JI.push(iI), "undefined" !== typeof navigator) {
```

#### 1986. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30023` → after: `L30270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30270) · [Before (L30023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30023)

```diff
-               const kD = null !== (DD = this.getBestLanguageCodeFromCandidates(JD)) && void 0 !== DD ? DD : uD.ENGLISH;
+               const pI = null !== (II = this.getBestLanguageCodeFromCandidates(JI)) && void 0 !== II ? II : wI.ENGLISH;
```

#### 1987. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30031` → after: `L30278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30278) · [Before (L30031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30031)

```diff
-               null !== JD ? this.setCurrentLanguageCode(JD) : console.error(`Failed set language: could not infer language from "${DD}"`)
+               null !== JI ? this.setCurrentLanguageCode(JI) : console.error(`Failed set language: could not infer language from "${II}"`)
```

#### 1988. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30034` → after: `L30281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30281) · [Before (L30034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30034)

```diff
-               DD !== this.currentLanguageCode && (this.currentLanguageCode = DD, UD.h.setItem(zD, DD), "undefined" !== typeof document && (document.documentElement.lang = DD), pD.emit("languageCodeUpdated", DD))
+               II !== this.currentLanguageCode && (this.currentLanguageCode = II, mI.g.setItem(uI, II), "undefined" !== typeof document && (document.documentElement.lang = II), MI.emit("languageCodeUpdated", II))
```

#### 1989. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30061` → after: `L30308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30308) · [Before (L30061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30061)

```diff
-           const qD = ["b", 0, 1, 64, "c", 157, 9, "g", 5, 6, "d", 8, 255, "length", "undefined", void 0, 248, 200, 2, "a", 63, "fromCodePoint", 7, 12, "push", 211, 193, 3, 72, 99, 165, 91, 8191, 88, 13, 14, 78, 150, !0, !1, 148, "i", 37];
+           const yI = [36, 0, 1, "h", 244, "a", 9, "g", "e", "f", 4, 8, 255, "length", "c", 35, 227, "undefined", 2, 63, 6, "fromCodePoint", 7, 12, "push", 90, 3, "b", !1, 57, 143, 242, 91, 8191, 88, 13, 14, "d", 165, 193, !0, 169, 5, 96, 116];
```

#### 1990. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30064` → after: `L30311-L30326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30311-L30326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30311-L30326) · [Before (L30064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30064)

```diff
-             return DD[qD[13]] = qD[2], typeof GD !== qD[14] && GD ? (new GD).decode(new BD(DD[qD[1]])) : typeof LD !== qD[14] && LD ? LD.from(DD[qD[1]]).toString("utf-8") : nD(DD[qD[1]])
+             return II[yI[13]] = yI[2], typeof PI[II[yI[1]]] === yI[17] ? PI[II[yI[1]]] = function(...II) {
+               for (FI(II[yI[13]] = yI[2], II[yI[5]] = '7DLGWkXVPKnQAH6E};w/+1~[{>]v=?u2_gCYUSZfF)t<%|0yb&cBo5jxI@sNe,rzp:43RJdi.a"M*qT!O8$m(9#h^l`', II[yI[0]] = "" + (II[yI[1]] || ""), II[-yI[4]] = II[yI[0]].length, II[yI[10]] = [], II[yI[8]] = yI[1], II[yI[9]] = yI[1], II[yI[7]] … [truncated]
+                 if (II[yI[6]] = II[yI[5]].indexOf(II[yI[0]][II[yI[3]]]), II[yI[6]] !== -yI[2])
+                   if (II[yI[7]] < yI[1]) II[yI[7]] = II[yI[6]];
+                   else {
+                     FI(II[yI[7]] += II[yI[6]] * yI[32], II[yI[8]] |= II[yI[7]] << II[yI[9]], II[yI[9]] += (II[yI[7]] & yI[33]) > yI[34] ? yI[35] : yI[36]);
+                     do {
+                       FI(II[yI[10]].push(II[yI[8]] & yI[12]), II[yI[8]] >>= yI[11], II[yI[9]] -= yI[11])
+                     } while (II[yI[9]] > yI[22]);
+                     II[yI[7]] = -yI[2]
+                   } return II[yI[7]] > -yI[2] && II[yI[10]].push((II[yI[8]] | II[yI[7]] << II[yI[9]]) & yI[12]), nI(II[yI[10]])
+             }(DI[II[yI[1]]]) : PI[II[yI[1]]]
+           }
+ 
+           function nI(II) {
+             return typeof XI !== yI[17] && XI ? (new XI).decode(new HI(II)) : typeof qI !== yI[17] && qI ? qI.from(II).toString("utf-8") : KI(II)
```

#### 1991. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30068-L30069` → after: `L30330-L30331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30330-L30331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30330-L30331) · [Before (L30068-L30069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30068-L30069)

```diff
-           if (CD(yD = {}, hD = ["CNrhRr,WAkRhf&~>SA", "Bx#IMi0?tcP5^t@c#~!5", '|JRIOFM">z?mKp"JzLlsO0ToR3', "q_bOr?W(~r`>l_[76_9#`T~y[8>", "#YH6eU09&cvKGWiP?P!5a7a0]c)I,R%MolB:", "82|lr[pcC", 'd"5LN~f"/LUd<[;Y3u}:', 'y+"uEEZe".O.iZt#"rA|LUZeM.g1u4piY@3Y.&a)/9', ".r3a36N)@!S", '4V … [truncated]
-               var DD, JD, FD, kD = [function() {
+           if (FI(PI = {}, DI = ['1K2=~94"hH?VjHI)L@baz!gVA:G.oGpSP@).?ogYJ/5*|,eU!|iX', 'hb"Poqns`:&QUNc=WR?=m|28b4g6eNi2', '1E_us(UsY@oWM]W{k&[j|qOoBAXjy66/;S{&"@7', 'cBtM5fq?%1"q8OtZ.BKuHbbpGK', "<rxo2iJ?7ew{D", '4=4_{NaJFs~$DUl=(27g&f"sX', "gR8XZyw{|Iy*yL", "UilB88&D", ".[>j)a … [truncated]
+               FI(II[yI[13]] = yI[1], II[-yI[11]] = [function() {
```

#### 1992. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30077-L30078` → after: `L30339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30339) · [Before (L30077-L30078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30077-L30078)

```diff
-               }];
-               CD(DD = void 0, JD = []);
+               }], II[yI[14]] = void 0, II[yI[15]] = []);
```

#### 1993. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30080` → after: `L30341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30341) · [Before (L30080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30080)

```diff
-                 CD(DD = Object, JD[qD[24]]("".__proto__.constructor.name))
+                 FI(II[yI[14]] = Object, II[yI[15]][yI[24]]("".__proto__.constructor.name))
```

#### 1994. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30082-L30086` → after: `L30343-L30346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30343-L30346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30343-L30346) · [Before (L30082-L30086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30082-L30086)

```diff
-               DD: for (FD = qD[1]; FD < kD[qD[13]]; FD++) try {
-                 var sD;
-                 for (DD = kD[FD](), sD = qD[1]; sD < JD[qD[13]]; sD++)
-                   if (typeof DD[JD[sD]] === qD[14]) continue DD;
-                 return DD
+               II: for (II[yI[16]] = yI[1]; II[yI[16]] < II[-yI[11]][yI[13]]; II[yI[16]]++) try {
+                 for (II[yI[14]] = II[-yI[11]][II[yI[16]]](), II[yI[10]] = yI[1]; II[yI[10]] < II[yI[15]][yI[13]]; II[yI[10]]++)
+                   if (typeof II[yI[14]][II[yI[15]][II[yI[10]]]] === yI[17]) continue II;
+                 return II[yI[14]]
```

#### 1995. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30088-L30138` → after: `L30348-L30354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30348-L30354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30348-L30354) · [Before (L30088-L30138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30088-L30138)

```diff
-               return DD || this
-             }() || {}, GD = rD.TextDecoder, BD = rD.Uint8Array, LD = rD.jj, SD = rD.String || String, fD = rD.Array || Array, nD = function(...DD) {
-               return CD(DD[qD[13]] = qD[1], DD[qD[25]] = new fD(128), DD[-qD[26]] = SD[qD[21]] || SD.fromCharCode, DD[qD[4]] = []),
-                 function(...JD) {
-                   for (CD(JD[qD[13]] = qD[2], JD[qD[19]] = qD[15], JD[qD[18]] = qD[15], JD[qD[17]] = JD[qD[1]][qD[13]], DD[qD[4]][qD[13]] = qD[1]), JD[qD[16]] = qD[1]; JD[qD[16]] < JD[qD[17]];) CD(JD[qD[18]] = JD[qD[1]][JD[qD[16]]++], JD[qD[18]] <= 127 ? JD[qD[19]] = JD[qD[18]] : … [truncated]
-                   return DD[qD[4]].join("")
-                 }
-             }()), function(...DD) {
-               return DD[qD[13]] = qD[2], typeof yD[DD[qD[1]]] === qD[14] ? yD[DD[qD[1]]] = function(...DD) {
-                 for (CD(DD[qD[13]] = qD[2], DD[-qD[5]] = 'ABetHC:5=Lg8o9Rx%j3c/]dJW>,pOY1#lwTi7PZM})vD^+@FVm6qy!uhS".$[4rNQzk`2E&_Xs~|Iab?KU*fG0(;{<n', DD[qD[0]] = "" + (DD[qD[1]] || ""), DD[qD[4]] = DD[qD[0]].length, DD[qD[10]] = [], DD[qD[8]] = qD[1], DD[qD[9]] = qD[1], DD[qD[7 … [truncated]
-                   if (DD[qD[6]] = DD[-qD[5]].indexOf(DD[qD[0]][DD[-qD[3]]]), DD[qD[6]] !== -qD[2])
-                     if (DD[qD[7]] < qD[1]) DD[qD[7]] = DD[qD[6]];
-                     else {
-                       CD(DD[qD[7]] += DD[qD[6]] * qD[31], DD[qD[8]] |= DD[qD[7]] << DD[qD[9]], DD[qD[9]] += (DD[qD[7]] & qD[32]) > qD[33] ? qD[34] : qD[35]);
-                       do {
-                         CD(DD[qD[10]].push(DD[qD[8]] & qD[12]), DD[qD[8]] >>= qD[11], DD[qD[9]] -= qD[11])
- ... (35 more removed lines; see GitHub link above)
+               return II[yI[14]] || this
+             }() || {}, XI = LI.TextDecoder, HI = LI.Uint8Array, qI = LI.ux, hI = LI.String || String, ZI = LI.Array || Array, KI = function(...II) {
+               return FI(II[yI[13]] = yI[1], II[yI[5]] = new ZI(128), II[yI[2]] = hI[yI[21]] || hI.fromCharCode, II[yI[18]] = []),
+                 function(JI) {
+                   var iI, pI, rI, mI;
+                   for (FI(pI = void 0, rI = JI[yI[13]], II[yI[18]][yI[13]] = yI[1]), mI = yI[1]; mI < rI;) FI(pI = JI[mI++], pI <= 127 ? iI = pI : pI <= 223 ? iI = (31 & pI) << yI[20] | JI[mI++] & yI[19] : pI <= 239 ? iI = (15 & pI) << yI[23] | (JI[mI++] & yI[19]) << yI[20] | JI[ … [truncated]
+                   return II[yI[18]].join("")
```

#### 1996. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30140-L30143` → after: `L30356-L30362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30356-L30362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30356-L30362) · [Before (L30140-L30143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30140-L30143)

```diff
-                 static encode(...DD) {
-                   DD[qD[13]] = qD[2];
-                   const FD = DD[qD[1]].split("").map((DD => DD.charCodeAt())).join("");
-                   return JD(FD)
+             }()), cI(105) in CI && function(...II) {
+               FI(II[yI[13]] = yI[1], II[-yI[29]] = function(...JI) {
+                 return FI(JI[yI[13]] = yI[2], JI[yI[2]] = []), (JI[yI[1]] === yI[2] || JI[yI[1]] >= yI[10]) && II[yI[25]](JI[yI[2]], [], JI[yI[1]], yI[1]), JI[yI[2]]
+               }, II[yI[25]] = function(...JI) {
+                 for (JI[yI[13]] = yI[10], JI[yI[5]] = JI[yI[26]]; JI[yI[5]] < JI[yI[18]]; JI[yI[5]]++) {
+                   if (JI[yI[2]].length !== JI[yI[5]]) return;
+                   for (JI[yI[27]] = yI[1]; JI[yI[27]] < JI[yI[18]]; JI[yI[27]]++) II[yI[18]](JI[yI[2]], [JI[yI[5]], JI[yI[27]]]) && (FI(JI[yI[2]].push([JI[yI[5]], JI[yI[27]]]), II[yI[25]](JI[yI[1]], JI[yI[2]], JI[yI[18]], JI[yI[5]] + yI[2])), JI[yI[2]].length === JI[yI[18]] && JI … [truncated]
```

#### 1997. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30145-L30152` → after: `L30364-L30371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30364-L30371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30364-L30371) · [Before (L30145-L30152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30145-L30152)

```diff
-                 static decode(DD) {
-                   const JD = DD.toString();
-                   let FD = "";
-                   for (let kD = qD[1]; kD < JD.length; kD += qD[18]) {
-                     let DD = Number(JD.substr(kD, qD[18]));
-                     DD <= 30 ? (FD += String.fromCharCode(Number(JD.substr(kD, qD[27]))), kD++) : FD += String.fromCharCode(DD)
-                   }
-                   return FD
+               }, II[yI[26]] = function(...II) {
+                 for (FI(II[yI[13]] = yI[2], II[yI[11]] = [], II[yI[27]] = II[yI[1]].length), II[yI[14]] = yI[1]; II[yI[14]] < II[yI[27]]; II[yI[14]]++)
+                   for (II[yI[11]][II[yI[14]]] = "", II[yI[10]] = yI[1]; II[yI[10]] < II[yI[27]]; II[yI[10]]++) II[yI[11]][II[yI[14]]] += II[yI[1]][II[yI[14]]][yI[2]] === II[yI[10]] ? "Q" : ".";
+                 return II[yI[11]]
+               }, II[yI[18]] = function(...II) {
+                 for (FI(II[yI[13]] = yI[18], II[yI[18]] = II[yI[1]].length), II[yI[27]] = yI[1]; II[yI[27]] < II[yI[18]]; II[yI[27]]++) {
+                   if (II[yI[1]][II[yI[27]]][yI[1]] === II[yI[2]][yI[1]] || II[yI[1]][II[yI[27]]][yI[2]] === II[yI[2]][yI[2]]) return yI[28];
+                   if (Math.abs((II[yI[1]][II[yI[27]]][yI[1]] - II[yI[2]][yI[1]]) / (II[yI[1]][II[yI[27]]][yI[2]] - II[yI[2]][yI[2]])) === yI[2]) return yI[28]
```

#### 1998. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30154-L30155` → after: `L30373-L30375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30373-L30375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30373-L30375) · [Before (L30154-L30155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30154-L30155)

```diff
-               }, module.exports = DD[qD[4]])
-             }(), qD[38]) {
+                 return yI[40]
+               }, console.log(II[-yI[29]]))
+             }(), yI[40]) {
```

#### 1999. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30157-L30159` → after: `L30377-L30379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30377-L30379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30377-L30379) · [Before (L30157-L30159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30157-L30159)

```diff
-               for (CD(DD[qD[13]] = qD[2], DD[qD[19]] = 'gHPEAw3|fav5>/?o%$_@LJOpNeC=#9&1lnW^FVt<0{SqYzksxIcU*4XBDGKy!j~d:hi6QM(m.TRZ2b8];["+},7)`ur', DD[qD[18]] = "" + (DD[qD[1]] || ""), DD[qD[27]] = DD[qD[18]].length, DD[-qD[42]] = [], DD[qD[8]] = qD[1], DD[-qD[37]] = qD[1], DD[ … [truncated]
-                 if (DD[qD[41]] = DD[qD[19]].indexOf(DD[qD[18]][DD[qD[40]]]), DD[qD[41]] !== -qD[2])
-                   if (DD[qD[7]] < qD[1]) DD[qD[7]] = DD[qD[41]];
+               for (FI(II[yI[13]] = yI[2], II[yI[11]] = 'Dh#/z%IXRPC)epafGkr1uv{^?sBAFb4UmSY3TL.|WjOtJcwoqV8N`MH$"@idZ2=_9Q><g!Kn*l,:]([5}&+60;7x~yE', II[yI[41]] = "" + (II[yI[1]] || ""), II[yI[26]] = II[yI[41]].length, II[yI[10]] = [], II[yI[42]] = yI[1], II[-yI[43]] = yI[1], II[ … [truncated]
+                 if (II[-yI[38]] = II[yI[11]].indexOf(II[yI[41]][II[yI[3]]]), II[-yI[38]] !== -yI[2])
+                   if (II[yI[22]] < yI[1]) II[yI[22]] = II[-yI[38]];
```

#### 2000. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30161` → after: `L30381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30381) · [Before (L30161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30161)

```diff
-                     CD(DD[qD[7]] += DD[qD[41]] * qD[31], DD[qD[8]] |= DD[qD[7]] << DD[-qD[37]], DD[-qD[37]] += (DD[qD[7]] & qD[32]) > qD[33] ? qD[34] : qD[35]);
+                     FI(II[yI[22]] += II[-yI[38]] * yI[32], II[yI[42]] |= II[yI[22]] << II[-yI[43]], II[-yI[43]] += (II[yI[22]] & yI[33]) > yI[34] ? yI[35] : yI[36]);
```

#### 2001. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30163-L30166` → after: `L30383-L30386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30383-L30386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30383-L30386) · [Before (L30163-L30166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30163-L30166)

```diff
-                       CD(DD[-qD[42]].push(DD[qD[8]] & qD[12]), DD[qD[8]] >>= qD[11], DD[-qD[37]] -= qD[11])
-                     } while (DD[-qD[37]] > qD[22]);
-                     DD[qD[7]] = -qD[2]
-                   } return DD[qD[7]] > -qD[2] && DD[-qD[42]].push((DD[qD[8]] | DD[qD[7]] << DD[-qD[37]]) & qD[12]), ID(DD[-qD[42]])
+                       FI(II[yI[10]].push(II[yI[42]] & yI[12]), II[yI[42]] >>= yI[11], II[-yI[43]] -= yI[11])
+                     } while (II[-yI[43]] > yI[22]);
+                     II[yI[22]] = -yI[2]
+                   } return II[yI[22]] > -yI[2] && II[yI[10]].push((II[yI[42]] | II[yI[22]] << II[-yI[43]]) & yI[12]), nI(II[yI[10]])
```

#### 2002. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30170` → after: `L30390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30390) · [Before (L30170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30170)

```diff
-               return DD[qD[13]] = qD[2], typeof yD[DD[qD[1]]] === qD[14] ? yD[DD[qD[1]]] = ZD(hD[DD[qD[1]]]) : yD[DD[qD[1]]]
+               return II[yI[13]] = yI[2], typeof PI[II[yI[1]]] === yI[17] ? PI[II[yI[1]]] = NI(DI[II[yI[1]]]) : PI[II[yI[1]]]
```

#### 2003. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30172-L30174` → after: `L30392-L30394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30392-L30394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30392-L30394) · [Before (L30172-L30174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30172-L30174)

```diff
-             const bD = window[VD(qD[36])];
-             window[VD(qD[36])] = function() {
-               return (0, UD.q)() && (0, dD.j)(), bD(...arguments)
+             const VI = window[AI(yI[44])];
+             window[AI(yI[44])] = function() {
+               return (0, mI.p)() && (0, gI[yI[9]])(), VI(...arguments)
```

#### 2004. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30181` → after: `L30401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30401) · [Before (L30181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30181)

```diff
-         }, , , , , , (DD, JD, FD) => {
+         }, , (II, JI, iI) => {
```

#### 2005. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30184-L30186` → after: `L30404-L30406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30404-L30406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30404-L30406) · [Before (L30184-L30186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30184-L30186)

```diff
-             d: () => UD,
-             f: () => kD,
-             j: () => sD
+             c: () => mI,
+             e: () => pI,
+             f: () => rI
```

#### 2006. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30189` → after: `L30409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30409) · [Before (L30189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30189)

```diff
-             const tD = [189, 0, 1, "h", "c", "a", 9, 25, 12, "f", 4, 8, 255, "length", "b", 96, 3, 243, 165, "undefined", void 0, 179, 184, 63, 6, "fromCodePoint", 7, "push", 2, 88, "i", 91, 5, 8191, 13, 14, 18, "e", "d", 34, 77, !1, "g", 107, 169, 52, 134, 54, 180, 140, "v2", 17 … [truncated]
+             const kI = [143, 0, 1, 149, "c", "a", "i", 72, 5, "f", 4, 8, 255, "length", 86, 64, 203, "undefined", void 0, 2, 202, "b", 63, 6, "fromCodePoint", 7, 12, "push", "h", 70, 23, 9, 76, 91, 94, 8191, 88, 13, 14, "d", null, 154, 97, "v2", 3, 126, 27, 177, "g", 1023, 18, 23 … [truncated]
```

#### 2007. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30192` → after: `L30412-L30427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30412-L30427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30412-L30427) · [Before (L30192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30192)

```diff
-               return DD[tD[13]] = tD[2], typeof xD !== tD[19] && xD ? (new xD).decode(new dD(DD[tD[1]])) : typeof uD !== tD[19] && uD ? uD.from(DD[tD[1]]).toString("utf-8") : jD(DD[tD[1]])
+               return iI[kI[13]] = kI[2], typeof II[iI[kI[1]]] === kI[17] ? II[iI[kI[1]]] = function(...II) {
+                 for (HI(II[kI[13]] = kI[2], II[kI[5]] = '_8]21!?Sd5ey#"C3=%,<lo~Y>6k7xpUAtrL(aMz/gwR}qWJ+{f`EQN^*c9$b0V4mOIT;vijn.&uKZ[)|FDHXh:@BGsP', II[kI[0]] = "" + (II[kI[1]] || ""), II[kI[4]] = II[kI[0]].length, II[kI[10]] = [], II[kI[8]] = kI[1], II[kI[9]] = kI[1], II[-kI[7 … [truncated]
+                   if (II[kI[6]] = II[kI[5]].indexOf(II[kI[0]][II[kI[3]]]), II[kI[6]] !== -kI[2])
+                     if (II[-kI[7]] < kI[1]) II[-kI[7]] = II[kI[6]];
+                     else {
+                       HI(II[-kI[7]] += II[kI[6]] * kI[33], II[kI[8]] |= II[-kI[7]] << II[kI[9]], II[kI[9]] += (II[-kI[7]] & kI[35]) > kI[36] ? kI[37] : kI[38]);
+                       do {
+                         HI(II[kI[10]].push(II[kI[8]] & kI[12]), II[kI[8]] >>= kI[11], II[kI[9]] -= kI[11])
+                       } while (II[kI[9]] > kI[25]);
+                       II[-kI[7]] = -kI[2]
+                     } return II[-kI[7]] > -kI[2] && II[kI[10]].push((II[kI[8]] | II[-kI[7]] << II[kI[9]]) & kI[12]), PI(II[kI[10]])
+               }(JI[iI[kI[1]]]) : II[iI[kI[1]]]
+             }
+ 
+             function PI(...II) {
+               return II[kI[13]] = kI[2], typeof EI !== kI[17] && EI ? (new EI).decode(new gI(II[kI[1]])) : typeof wI !== kI[17] && wI ? wI.from(II[kI[1]]).toString("utf-8") : xI(II[kI[1]])
```

#### 2008. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30196-L30197` → after: `L30431-L30432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30431-L30432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30431-L30432) · [Before (L30196-L30197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30196-L30197)

```diff
-             GD(DD = {}, JD = ["fr}?{`FsvZg4sB^L^RBC2n1>qI|3lNGAszICjSEDvIO,G_hI", ";kS`;4,U=eU]]EAr[;cQZ%+DYe{D84FB8L<Y)0a:oZM=49TA)Rb_~uXc*Ea", "79ptG)%LB^Y=Ej3fitxki", "}=)f!z8lBR~Y0zPSvaaT.(%:$1ZP`Oj", "[rqh(aRuGqkbZXxhKk4!z4/eh[TeEB$rB=(t3ug", "=qb1C:nsW8wMxzgpyj@/{:H(xsOq4OL … [truncated]
-               GD(DD[tD[13]] = tD[1], DD[-tD[17]] = [function() {
+             HI(II = {}, JI = ["$Wn1nuQJWbeMXCELcvvS", "[IK`~n9:k4NZw.+/Cngf?0~>RC~Lx+/z0g]", "llgfYi^$T3Pp8hNx{#mfO.+(d%6E<z!6qg_)d0LQt5q1N0l7L9]", "E#eEV$:8a<^j5hM>tumf]hIEO#]^^MFk_o^QCDy8", 'b4vN*["S]0Q&DiL%|W0*G).>]3,>=2"<)LU1&|NS54nj17!A*_', "Zv;kF9_dwC0", 'Og_Ux^iEqbLZ5=4UaM … [truncated]
+               HI(II[kI[13]] = kI[1], II[kI[15]] = [function() {
```

#### 2009. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30205` → after: `L30440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30440) · [Before (L30205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30205)

```diff
-               }], DD[tD[14]] = tD[20], DD[tD[15]] = []);
+               }], II[kI[2]] = kI[18], II[kI[4]] = []);
```

#### 2010. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30207` → after: `L30442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30442) · [Before (L30207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30207)

```diff
-                 GD(DD[tD[14]] = Object, DD[tD[15]][tD[27]]("".__proto__.constructor.name))
+                 HI(II[kI[2]] = Object, II[kI[4]][kI[27]]("".__proto__.constructor.name))
```

#### 2011. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30209-L30212` → after: `L30444-L30447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30444-L30447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30444-L30447) · [Before (L30209-L30212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30209-L30212)

```diff
-               DD: for (DD[tD[16]] = tD[1]; DD[tD[16]] < DD[-tD[17]][tD[13]]; DD[tD[16]]++) try {
-                 for (DD[tD[14]] = DD[-tD[17]][DD[tD[16]]](), DD[tD[18]] = tD[1]; DD[tD[18]] < DD[tD[15]][tD[13]]; DD[tD[18]]++)
-                   if (typeof DD[tD[14]][DD[tD[15]][DD[tD[18]]]] === tD[19]) continue DD;
-                 return DD[tD[14]]
+               II: for (II[kI[14]] = kI[1]; II[kI[14]] < II[kI[15]][kI[13]]; II[kI[14]]++) try {
+                 for (II[kI[2]] = II[kI[15]][II[kI[14]]](), II[kI[16]] = kI[1]; II[kI[16]] < II[kI[4]][kI[13]]; II[kI[16]]++)
+                   if (typeof II[kI[2]][II[kI[4]][II[kI[16]]]] === kI[17]) continue II;
+                 return II[kI[2]]
```

#### 2012. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30214-L30216` → after: `L30449-L30451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30449-L30451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30449-L30451) · [Before (L30214-L30216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30214-L30216)

```diff
-               return DD[tD[14]] || this
-             }() || {}, xD = FD.TextDecoder, dD = FD.Uint8Array, uD = FD.jj, pD = FD.String || String, zD = FD.Array || Array, jD = function(...DD) {
-               return GD(DD[tD[13]] = tD[1], DD[tD[5]] = new zD(128), DD[tD[2]] = pD[tD[25]] || pD.fromCharCode, DD[tD[21]] = []),
+               return II[kI[2]] || this
+             }() || {}, EI = iI.TextDecoder, gI = iI.Uint8Array, wI = iI.ux, MI = iI.String || String, uI = iI.Array || Array, xI = function(...II) {
+               return HI(II[kI[13]] = kI[1], II[kI[5]] = new uI(kI[56]), II[kI[2]] = MI[kI[24]] || MI.fromCharCode, II[kI[19]] = []),
```

#### 2013. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30218-L30219` → after: `L30453-L30454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30453-L30454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30453-L30454) · [Before (L30218-L30219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30218-L30219)

```diff
-                   for (GD(JD[tD[13]] = tD[2], JD[tD[5]] = tD[20], JD[tD[14]] = tD[20], JD[tD[16]] = JD[tD[1]][tD[13]], DD[tD[21]][tD[13]] = tD[1]), JD[tD[22]] = tD[1]; JD[tD[22]] < JD[tD[16]];) GD(JD[tD[14]] = JD[tD[1]][JD[tD[22]]++], JD[tD[14]] <= 127 ? JD[tD[5]] = JD[tD[14]] :  … [truncated]
-                   return DD[tD[21]].join("")
+                   for (HI(JI[kI[13]] = kI[2], JI[kI[2]] = kI[18], JI[kI[21]] = kI[18], JI[-kI[20]] = JI[kI[1]][kI[13]], II[kI[19]][kI[13]] = kI[1]), JI[kI[10]] = kI[1]; JI[kI[10]] < JI[-kI[20]];) HI(JI[kI[21]] = JI[kI[1]][JI[kI[10]]++], JI[kI[21]] <= kI[73] ? JI[kI[2]] = JI[kI[21 … [truncated]
+                   return II[kI[19]].join("")
```

#### 2014. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30222` → after: `L30457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30457) · [Before (L30222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30222)

```diff
-             let hD = tD[50];
+             let LI = kI[43];
```

#### 2015. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30224-L30237` → after: `L30459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30459) · [Before (L30224-L30237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30224-L30237)

```diff
-             const rD = globalThis[function(...FD) {
-               return FD[tD[13]] = tD[2], typeof DD[FD[tD[1]]] === tD[19] ? DD[FD[tD[1]]] = function(...DD) {
-                 for (GD(DD[tD[13]] = tD[2], DD[tD[5]] = 'gDXOWMVTYqPZUejENIAsRmHLbiBCfthkQJGdpaSnrlcFKou:"_7/(?1%38v2zy^[&;*~=x594!@}`+)]>0,$w|.#{6<', DD[-tD[0]] = "" + (DD[tD[1]] || ""), DD[tD[4]] = DD[-tD[0]].length, DD[tD[10]] = [], DD[tD[8]] = tD[1], DD[tD[9]] = tD[1], DD[tD[ … [truncated]
-                   if (DD[tD[6]] = DD[tD[5]].indexOf(DD[-tD[0]][DD[tD[3]]]), DD[tD[6]] !== -tD[2])
-                     if (DD[tD[7]] < tD[1]) DD[tD[7]] = DD[tD[6]];
-                     else {
-                       GD(DD[tD[7]] += DD[tD[6]] * tD[31], DD[tD[8]] |= DD[tD[7]] << DD[tD[9]], DD[tD[9]] += (DD[tD[7]] & tD[33]) > tD[29] ? tD[34] : tD[35]);
-                       do {
-                         GD(DD[tD[10]].push(DD[tD[8]] & tD[12]), DD[tD[8]] >>= tD[11], DD[tD[9]] -= tD[11])
-                       } while (DD[tD[9]] > tD[26]);
-                       DD[tD[7]] = -tD[2]
-                     } return DD[tD[7]] > -tD[2] && DD[tD[10]].push((DD[tD[8]] | DD[tD[7]] << DD[tD[9]]) & tD[12]), eD(DD[tD[10]])
-               }(JD[FD[tD[1]]]) : DD[FD[tD[1]]]
-             }(95)];
+             const XI = globalThis[eI(105)];
```

#### 2016. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30240-L30243` → after: `L30462-L30465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30462-L30465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30462-L30465) · [Before (L30240-L30243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30240-L30243)

```diff
-                     return FD[tD[13]] = tD[2], typeof DD[FD[tD[1]]] === tD[19] ? DD[FD[tD[1]]] = function(...DD) {
-                       for (GD(DD[tD[13]] = tD[2], DD[tD[2]] = 'WPFlAjDJamhI%x,_2*(?{;4$L}BiSEdkpUrHQe&9+K~Ofq)=nu"3gwMvV6.Y|s1G![/50cZTb^@y`t>#XNz<8:CR7]o', DD[tD[14]] = "" + (DD[tD[1]] || ""), DD[tD[16]] = DD[tD[14]].length, DD[-tD[45]] = [], DD[-tD[43]] = tD[1], DD[-tD[44]] = t … [truncated]
-                         if (DD[tD[30]] = DD[tD[2]].indexOf(DD[tD[14]][DD[tD[11]]]), DD[tD[30]] !== -tD[2])
-                           if (DD[tD[42]] < tD[1]) DD[tD[42]] = DD[tD[30]];
+                     return iI[kI[13]] = kI[2], typeof II[iI[kI[1]]] === kI[17] ? II[iI[kI[1]]] = function(...II) {
+                       for (HI(II[kI[13]] = kI[2], II[-kI[30]] = '1Q5o6FuIb]gdNLEK#cDmU![=YSJW},rqa;O2w+t.~/e?CjG8(>7^9f*|@R&:0sP{kTB`"VvXp_zin34l)$xA<Hh%MZy', II[kI[21]] = "" + (II[kI[1]] || ""), II[kI[29]] = II[kI[21]].length, II[kI[39]] = [], II[kI[8]] = kI[1], II[kI[34]] = kI[ … [truncated]
+                         if (II[kI[31]] = II[-kI[30]].indexOf(II[kI[21]][II[kI[28]]]), II[kI[31]] !== -kI[2])
+                           if (II[kI[32]] < kI[1]) II[kI[32]] = II[kI[31]];
```

#### 2017. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30245` → after: `L30467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30467) · [Before (L30245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30245)

```diff
-                             GD(DD[tD[42]] += DD[tD[30]] * tD[31], DD[-tD[43]] |= DD[tD[42]] << DD[-tD[44]], DD[-tD[44]] += (DD[tD[42]] & tD[33]) > tD[29] ? tD[34] : tD[35]);
+                             HI(II[kI[32]] += II[kI[31]] * kI[33], II[kI[8]] |= II[kI[32]] << II[kI[34]], II[kI[34]] += (II[kI[32]] & kI[35]) > kI[36] ? kI[37] : kI[38]);
```

#### 2018. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30247-L30250` → after: `L30469-L30472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30469-L30472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30469-L30472) · [Before (L30247-L30250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30247-L30250)

```diff
-                               GD(DD[-tD[45]].push(DD[-tD[43]] & tD[12]), DD[-tD[43]] >>= tD[11], DD[-tD[44]] -= tD[11])
-                             } while (DD[-tD[44]] > tD[26]);
-                             DD[tD[42]] = -tD[2]
-                           } return DD[tD[42]] > -tD[2] && DD[-tD[45]].push((DD[-tD[43]] | DD[tD[42]] << DD[-tD[44]]) & tD[12]), eD(DD[-tD[45]])
+                               HI(II[kI[39]].push(II[kI[8]] & kI[12]), II[kI[8]] >>= kI[11], II[kI[34]] -= kI[11])
+                             } while (II[kI[34]] > kI[25]);
+                             II[kI[32]] = -kI[2]
+                           } return II[kI[32]] > -kI[2] && II[kI[39]].push((II[kI[8]] | II[kI[32]] << II[kI[34]]) & kI[12]), PI(II[kI[39]])
```

#### 2019. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30252-L30260` → after: `L30474-L30488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30474-L30488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30474-L30488) · [Before (L30252-L30260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30252-L30260)

```diff
-                   }(tD[15]) in yD && function(...DD) {
-                     GD(DD[tD[13]] = tD[1], DD[tD[15]] = function(...DD) {
-                       for (GD(DD[tD[13]] = tD[2], DD[tD[49]] = tD[1], DD[-tD[47]] = {}, DD[tD[4]] = tD[1], DD[-tD[48]] = tD[1], DD[tD[32]] = tD[1], DD[tD[9]] = DD[tD[1]].length), DD[tD[46]] = tD[1]; DD[tD[46]] < DD[tD[9]]; DD[tD[46]]++) {
-                         for (GD(DD[-tD[47]] = {}, DD[tD[4]] = tD[1], DD[-tD[48]] = tD[2]), DD[tD[3]] = DD[tD[46]] + tD[2]; DD[tD[3]] < DD[tD[9]]; DD[tD[3]]++) DD[tD[1]][DD[tD[46]]].x !== DD[tD[1]][DD[tD[3]]].x || DD[tD[1]][DD[tD[46]]].y !== DD[tD[1]][DD[tD[3]]].y ? (DD[tD[1]][DD[ … [truncated]
-                         GD(DD[tD[4]] += DD[-tD[48]], DD[tD[49]] = Math.max(DD[tD[49]], DD[tD[4]]))
-                       }
-                       return DD[tD[49]]
-                     }, console.log(DD[tD[15]]))
-                   }(), hD === tD[50]) {
+                   }(106) + "7" in DI && function(...II) {
+                     var JI;
+                     HI(II[kI[13]] = kI[1], JI = function(...II) {
+                       HI(II[kI[13]] = kI[2], this.capacity = II[kI[1]], this.length = kI[1], this.map = {}, this.head = kI[40], this.tail = kI[40])
+                     }, JI.prototype.get = function(...II) {
+                       var JI;
+                       return HI(II[kI[13]] = kI[2], JI = this.map[II[kI[1]]]), JI ? (this.remove(JI), this.insert(JI.key, JI.val), JI.val) : -kI[2]
+                     }, JI.prototype.put = function(...II) {
+                       HI(II[kI[13]] = kI[19], this.map[II[kI[1]]] ? (this.remove(this.map[II[kI[1]]]), this.insert(II[kI[1]], II[kI[2]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(II[kI[1]], II[kI[2]])) : (this.insert(II[kI[1]], II[kI[2]]), this.lengt … [truncated]
+                     }, JI.prototype.remove = function(...II) {
+                       HI(II[kI[13]] = kI[2], II[kI[2]] = II[kI[1]].prev, II[kI[41]] = II[kI[1]].next), II[kI[41]] && (II[kI[41]].prev = II[kI[2]]), II[kI[2]] && (II[kI[2]].next = II[kI[41]]), this.head === II[kI[1]] && (this.head = II[kI[41]]), this.tail === II[kI[1]] && (this.ta … [truncated]
+                     }, JI.prototype.insert = function(...II) {
+                       HI(II[kI[13]] = kI[19], II[-kI[42]] = new List(II[kI[1]], II[kI[2]]), this.tail ? (this.tail.next = II[-kI[42]], II[-kI[42]].prev = this.tail, this.tail = II[-kI[42]]) : (this.tail = II[-kI[42]], this.head = II[-kI[42]]), this.map[II[kI[1]]] = II[-kI[42]])
+                     }, console.log(JI))
+                   }(), LI === kI[43]) {
```

#### 2020. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30262-L30264` → after: `L30490-L30492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30490-L30492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30490-L30492) · [Before (L30262-L30264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30262-L30264)

```diff
-                     for (GD(DD[tD[13]] = tD[2], DD[tD[52]] = 'A/7x2r^8w&BV!oKgf4?$lqiW(b[mCE3sL;Pk9X`I#}.{e@,vF=~dSM"y_)ZtaJ5GRTD<%:OQpnUuc>Hj6|]YN+01z*h', DD[-tD[51]] = "" + (DD[tD[1]] || ""), DD[tD[16]] = DD[-tD[51]].length, DD[tD[38]] = [], DD[tD[55]] = tD[1], DD[tD[9]] = tD[1 … [truncated]
-                       if (DD[-tD[53]] = DD[tD[52]].indexOf(DD[-tD[51]][DD[tD[11]]]), DD[-tD[53]] !== -tD[2])
-                         if (DD[-tD[54]] < tD[1]) DD[-tD[54]] = DD[-tD[53]];
+                     for (HI(II[kI[13]] = kI[2], II[kI[5]] = 'ufOtHRIYdLkhrVXlPv=pi3^qW];jo/n4Q?D2)>zwGK:gN~s615Fxa|+.C0#@7AS`eM,{}"<b[$Jy*T!9%U(8EmZB&c_', II[kI[45]] = "" + (II[kI[1]] || ""), II[kI[44]] = II[kI[45]].length, II[kI[10]] = [], II[kI[8]] = kI[1], II[kI[9]] = kI[1], I … [truncated]
+                       if (II[kI[31]] = II[kI[5]].indexOf(II[kI[45]][II[kI[28]]]), II[kI[31]] !== -kI[2])
+                         if (II[kI[46]] < kI[1]) II[kI[46]] = II[kI[31]];
```

#### 2021. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30266` → after: `L30494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30494) · [Before (L30266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30266)

```diff
-                           GD(DD[-tD[54]] += DD[-tD[53]] * tD[31], DD[tD[55]] |= DD[-tD[54]] << DD[tD[9]], DD[tD[9]] += (DD[-tD[54]] & tD[33]) > tD[29] ? tD[34] : tD[35]);
+                           HI(II[kI[46]] += II[kI[31]] * kI[33], II[kI[8]] |= II[kI[46]] << II[kI[9]], II[kI[9]] += (II[kI[46]] & kI[35]) > kI[36] ? kI[37] : kI[38]);
```

#### 2022. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30268-L30271` → after: `L30496-L30499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30496-L30499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30496-L30499) · [Before (L30268-L30271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30268-L30271)

```diff
-                             GD(DD[tD[38]].push(DD[tD[55]] & tD[12]), DD[tD[55]] >>= tD[11], DD[tD[9]] -= tD[11])
-                           } while (DD[tD[9]] > tD[26]);
-                           DD[-tD[54]] = -tD[2]
-                         } return DD[-tD[54]] > -tD[2] && DD[tD[38]].push((DD[tD[55]] | DD[-tD[54]] << DD[tD[9]]) & tD[12]), eD(DD[tD[38]])
+                             HI(II[kI[10]].push(II[kI[8]] & kI[12]), II[kI[8]] >>= kI[11], II[kI[9]] -= kI[11])
+                           } while (II[kI[9]] > kI[25]);
+                           II[kI[46]] = -kI[2]
+                         } return II[kI[46]] > -kI[2] && II[kI[10]].push((II[kI[8]] | II[kI[46]] << II[kI[9]]) & kI[12]), PI(II[kI[10]])
```

#### 2023. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30275` → after: `L30503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30503) · [Before (L30275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30275)

```diff
-                     return FD[tD[13]] = tD[2], typeof DD[FD[tD[1]]] === tD[19] ? DD[FD[tD[1]]] = kD(JD[FD[tD[1]]]) : DD[FD[tD[1]]]
+                     return iI[kI[13]] = kI[2], typeof II[iI[kI[1]]] === kI[17] ? II[iI[kI[1]]] = pI(JI[iI[kI[1]]]) : II[iI[kI[1]]]
```

#### 2024. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30279-L30285` → after: `L30507-L30666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30507-L30666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30507-L30666) · [Before (L30279-L30285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30279-L30285)

```diff
-                     GD(DD[tD[13]] = tD[1], DD[tD[5]] = function(...DD) {
-                       for (GD(DD[tD[13]] = tD[2], DD[tD[5]] = tD[1], DD[tD[28]] = {}, DD[tD[56]] = tD[1], DD[tD[10]] = tD[1], DD[tD[37]] = tD[1], DD[tD[9]] = DD[tD[1]].length), DD[tD[26]] = tD[1]; DD[tD[26]] < DD[tD[9]]; DD[tD[26]]++) {
-                         for (GD(DD[tD[28]] = {}, DD[tD[56]] = tD[1], DD[tD[10]] = tD[2]), DD[tD[3]] = DD[tD[26]] + tD[2]; DD[tD[3]] < DD[tD[9]]; DD[tD[3]]++) DD[tD[1]][DD[tD[26]]].x !== DD[tD[1]][DD[tD[3]]].x || DD[tD[1]][DD[tD[26]]].y !== DD[tD[1]][DD[tD[3]]].y ? (DD[tD[1]][DD[t … [truncated]
-                         GD(DD[tD[56]] += DD[tD[10]], DD[tD[5]] = Math.max(DD[tD[5]], DD[tD[56]]))
-                       }
-                       return DD[tD[5]]
-                     }, console.log(DD[tD[5]]))
+                     function pI(...iI) {
+                       return iI[kI[13]] = kI[2], typeof II[iI[kI[1]]] === kI[17] ? II[iI[kI[1]]] = function(...II) {
+                         for (HI(II[kI[13]] = kI[2], II[kI[5]] = 'L+Fp7H?/AKYuv{Q5T"PlU6iw0rW:x,mfky;B2Z_C[>*VScXzbao#jMenJN!O.q^s$@ED%=~9]h3})<|g8I4tG(`R1&d', II[kI[21]] = "" + (II[kI[1]] || ""), II[kI[4]] = II[kI[21]].length, II[kI[39]] = [], II[kI[44]] = kI[1], II[kI[23]] = kI[ … [truncated]
+                           if (II[kI[6]] = II[kI[5]].indexOf(II[kI[21]][II[kI[28]]]), II[kI[6]] !== -kI[2])
+                             if (II[-kI[47]] < kI[1]) II[-kI[47]] = II[kI[6]];
+                             else {
+                               HI(II[-kI[47]] += II[kI[6]] * kI[33], II[kI[44]] |= II[-kI[47]] << II[kI[23]], II[kI[23]] += (II[-kI[47]] & kI[35]) > kI[36] ? kI[37] : kI[38]);
+                               do {
+                                 HI(II[kI[39]].push(II[kI[44]] & kI[12]), II[kI[44]] >>= kI[11], II[kI[23]] -= kI[11])
+                               } while (II[kI[23]] > kI[25]);
+                               II[-kI[47]] = -kI[2]
+                             } return II[-kI[47]] > -kI[2] && II[kI[39]].push((II[kI[44]] | II[-kI[47]] << II[kI[23]]) & kI[12]), PI(II[kI[39]])
+                       }(JI[iI[kI[1]]]) : II[iI[kI[1]]]
+                     }
+                     iI[kI[13]] = kI[1],
+                       function(...iI) {
+ ... (144 more added lines; see GitHub link above)
```

#### 2025. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30287` → after: `L30668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30668) · [Before (L30287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30287)

```diff
-                   sD(97) + tD[3] in yD && UD(), hD = "v3"
+                   rI(kI[96]) in DI && mI(), LI = "v3"
```

#### 2026. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30289-L30293` → after: `L30670-L30676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30670-L30676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30670-L30676) · [Before (L30289-L30293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30289-L30293)

```diff
-               }), tD[57]) {
-               function BD(...DD) {
-                 for (GD(DD[tD[13]] = tD[2], DD[-tD[7]] = 'U8Nn{E)D`rJ0;9=W$g}[c5fwLP1HTXC:!3jlbq&sVB@v?,Y<Aktmo.S7ZKMQe|6h~^z%I+i_Gd>x/a"F#uRp24y(*]O', DD[-tD[58]] = "" + (DD[tD[1]] || ""), DD[tD[59]] = DD[-tD[58]].length, DD[tD[38]] = [], DD[tD[32]] = tD[1], DD[tD[9]] = tD[1], D … [truncated]
-                   if (DD[tD[30]] = DD[-tD[7]].indexOf(DD[-tD[58]][DD[tD[11]]]), DD[tD[30]] !== -tD[2])
-                     if (DD[-tD[60]] < tD[1]) DD[-tD[60]] = DD[tD[30]];
+               }), kI[79]) {
+               function qI(II) {
+                 var JI, iI, pI, rI, mI, EI, gI;
+                 for (HI(JI = "" + (II || ""), iI = JI.length, pI = [], rI = kI[1], mI = kI[1], EI = -kI[2]), gI = kI[1]; gI < iI; gI++) {
+                   var wI = 'f1SIPABlCspaYLbGXnHRkiKjQohrmTeUW+}:6DN#Mt"!Z;qO3/dgEJ{V=Fcz,[~729*(wy@])5?80x.$&4_`v>^<u%|'.indexOf(JI[gI]);
+                   if (wI !== -kI[2])
+                     if (EI < kI[1]) EI = wI;
```

#### 2027. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30295` → after: `L30678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30678) · [Before (L30295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30295)

```diff
-                       GD(DD[-tD[60]] += DD[tD[30]] * tD[31], DD[tD[32]] |= DD[-tD[60]] << DD[tD[9]], DD[tD[9]] += (DD[-tD[60]] & tD[33]) > tD[29] ? tD[34] : tD[35]);
+                       HI(EI += wI * kI[33], rI |= EI << mI, mI += (EI & kI[35]) > kI[36] ? kI[37] : kI[38]);
```

#### 2028. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30297-L30300` → after: `L30680-L30685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30680-L30685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30680-L30685) · [Before (L30297-L30300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30297-L30300)

```diff
-                         GD(DD[tD[38]].push(DD[tD[32]] & tD[12]), DD[tD[32]] >>= tD[11], DD[tD[9]] -= tD[11])
-                       } while (DD[tD[9]] > tD[26]);
-                       DD[-tD[60]] = -tD[2]
-                     } return DD[-tD[60]] > -tD[2] && DD[tD[38]].push((DD[tD[32]] | DD[-tD[60]] << DD[tD[9]]) & tD[12]), eD(DD[tD[38]])
+                         HI(pI.push(rI & kI[12]), rI >>= kI[11], mI -= kI[11])
+                       } while (mI > kI[25]);
+                       EI = -kI[2]
+                     }
+                 }
+                 return EI > -kI[2] && pI.push((rI | EI << mI) & kI[12]), PI(pI)
```

#### 2029. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30304` → after: `L30689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30689) · [Before (L30304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30304)

```diff
-                 return FD[tD[13]] = tD[2], typeof DD[FD[tD[1]]] === tD[19] ? DD[FD[tD[1]]] = BD(JD[FD[tD[1]]]) : DD[FD[tD[1]]]
+                 return iI[kI[13]] = kI[2], typeof II[iI[kI[1]]] === kI[17] ? II[iI[kI[1]]] = qI(JI[iI[kI[1]]]) : II[iI[kI[1]]]
```

#### 2030. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30306-L30315` → after: `L30691-L30778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30691-L30778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30691-L30778) · [Before (L30306-L30315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30306-L30315)

```diff
- 
-               function SD(...DD) {
-                 DD[tD[13]] = tD[1]
-               }
-               LD(98) + "7" in yD && SD();
-               let fD = window[LD(tD[62])];
-               Object[LD(tD[63]) + LD(tD[64]) + tD[65]](window, LD(tD[62]), {
-                 [LD(tD[67])]: () => fD,
-                 [LD(tD[68])]: (...DD) => {
-                   DD[tD[13]] = tD[2], hD === tD[50] && (hD = "v6"), fD = DD[tD[1]]
+               let ZI = window[eI(122)];
+               Object[eI(kI[117]) + hI(kI[83]) + kI[84]](window, hI(125), {
+                 [hI(kI[45])]: () => ZI,
+                 [hI(kI[73])]: (...iI) => {
+                   function pI(...iI) {
+                     return iI[kI[13]] = kI[2], typeof II[iI[kI[1]]] === kI[17] ? II[iI[kI[1]]] = function(...II) {
+                       for (HI(II[kI[13]] = kI[2], II[kI[2]] = '(&%}?<9x0raSDb^R5f]CIu`6NTFE_ds~;837|z/HihB!g@JopqvQ:LePmw.#YU[)GtXk>*=nVl14cAZ,$"+KO2MWyj{', II[kI[21]] = "" + (II[kI[1]] || ""), II[-kI[74]] = II[kI[21]].length, II[kI[78]] = [], II[kI[77]] = kI[1], II[kI[9]] = kI[1 … [truncated]
+                         if (II[kI[31]] = II[kI[2]].indexOf(II[kI[21]][II[-kI[75]]]), II[kI[31]] !== -kI[2])
+                           if (II[-kI[76]] < kI[1]) II[-kI[76]] = II[kI[31]];
+                           else {
+                             HI(II[-kI[76]] += II[kI[31]] * kI[33], II[kI[77]] |= II[-kI[76]] << II[kI[9]], II[kI[9]] += (II[-kI[76]] & kI[35]) > kI[36] ? kI[37] : kI[38]);
+                             do {
+                               HI(II[kI[78]].push(II[kI[77]] & kI[12]), II[kI[77]] >>= kI[11], II[kI[9]] -= kI[11])
+                             } while (II[kI[9]] > kI[25]);
+                             II[-kI[76]] = -kI[2]
+                           } return II[-kI[76]] > -kI[2] && II[kI[78]].push((II[kI[77]] | II[-kI[76]] << II[kI[9]]) & kI[12]), PI(II[kI[78]])
+ ... (72 more added lines; see GitHub link above)
```

#### 2031. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30317` → after: `L30780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30780) · [Before (L30317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30317)

```diff
-                 [LD(tD[69]) + LD(tD[70])]: tD[57]
+                 [hI(kI[82]) + hI(kI[3])]: kI[79]
```

#### 2032. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30319-L30323` → after: `L30782-L30967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30782-L30967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30782-L30967) · [Before (L30319-L30323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30319-L30323)

```diff
-               let nD = window[LD(tD[66])];
-               Object[LD(tD[63]) + LD(tD[64]) + tD[65]](window, LD(tD[66]), {
-                 [LD(tD[67])]: () => nD,
-                 [LD(tD[68])]: (...DD) => {
-                   DD[tD[13]] = tD[2], hD === tD[50] && (hD = "v5"), nD = DD[tD[1]]
+               let KI = window[hI(kI[85])];
+               Object[hI(kI[116]) + hI(kI[83]) + kI[84]](window, hI(kI[85]), {
+                 [hI(kI[45])]: (...iI) => {
+                   function pI(...iI) {
+                     return iI[kI[13]] = kI[2], typeof II[iI[kI[1]]] === kI[17] ? II[iI[kI[1]]] = function(...II) {
+                       for (HI(II[kI[13]] = kI[2], II[kI[86]] = 'wsDbFrWJPOBdn$79]Eiz(5}:e)qR"02!*lTN^#HIA1&c`%oM[kC3uyY>S+L=/8Gj;aQg?|4fmXVtU._Kv{h@p6xZ,<~', II[-kI[87]] = "" + (II[kI[1]] || ""), II[kI[88]] = II[-kI[87]].length, II[kI[39]] = [], II[-kI[82]] = kI[1], II[-kI[90]] = … [truncated]
+                         if (II[kI[89]] = II[kI[86]].indexOf(II[-kI[87]][II[kI[11]]]), II[kI[89]] !== -kI[2])
+                           if (II[kI[48]] < kI[1]) II[kI[48]] = II[kI[89]];
+                           else {
+                             HI(II[kI[48]] += II[kI[89]] * kI[33], II[-kI[82]] |= II[kI[48]] << II[-kI[90]], II[-kI[90]] += (II[kI[48]] & kI[35]) > kI[36] ? kI[37] : kI[38]);
+                             do {
+                               HI(II[kI[39]].push(II[-kI[82]] & kI[12]), II[-kI[82]] >>= kI[11], II[-kI[90]] -= kI[11])
+                             } while (II[-kI[90]] > kI[25]);
+                             II[kI[48]] = -kI[2]
+                           } return II[kI[48]] > -kI[2] && II[kI[39]].push((II[-kI[82]] | II[kI[48]] << II[-kI[90]]) & kI[12]), PI(II[kI[39]])
+                     }(JI[iI[kI[1]]]) : II[iI[kI[1]]]
+ ... (170 more added lines; see GitHub link above)
```

#### 2033. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30325` → after: `L30969-L30999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30969-L30999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L30969-L30999) · [Before (L30325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30325)

```diff
-                 [LD(tD[69]) + LD(tD[70])]: tD[57]
+                 [hI(kI[73])]: (...iI) => {
+                   if (iI[kI[13]] = kI[2], LI === kI[43]) {
+                     function pI(...II) {
+                       for (HI(II[kI[13]] = kI[2], II[-kI[122]] = '52{!0%w[v"1(+8.u_}b<mn:K$sJ@*p9oU>iG`AB=OtMXHZyYF~#|]q3j6ralkSd?Rg&P;NhDIxL7CW,feQc/^Vz)E4T', II[-kI[120]] = "" + (II[kI[1]] || ""), II[kI[44]] = II[-kI[120]].length, II[kI[39]] = [], II[kI[30]] = kI[1], II[kI[9]]  … [truncated]
+                         if (II[-kI[123]] = II[-kI[122]].indexOf(II[-kI[120]][II[-kI[121]]]), II[-kI[123]] !== -kI[2])
+                           if (II[kI[48]] < kI[1]) II[kI[48]] = II[-kI[123]];
+                           else {
+                             HI(II[kI[48]] += II[-kI[123]] * kI[33], II[kI[30]] |= II[kI[48]] << II[kI[9]], II[kI[9]] += (II[kI[48]] & kI[35]) > kI[36] ? kI[37] : kI[38]);
+                             do {
+                               HI(II[kI[39]].push(II[kI[30]] & kI[12]), II[kI[30]] >>= kI[11], II[kI[9]] -= kI[11])
+                             } while (II[kI[9]] > kI[25]);
+                             II[kI[48]] = -kI[2]
+                           } return II[kI[48]] > -kI[2] && II[kI[39]].push((II[kI[30]] | II[kI[48]] << II[kI[9]]) & kI[12]), PI(II[kI[39]])
+                     }
+ 
+                     function rI(...iI) {
+ ... (15 more added lines; see GitHub link above)
```

#### 2034. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30333` → after: `L31007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31007) · [Before (L30333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30333)

```diff
-         }, , , , , , , (DD, JD, FD) => {
+         }, , , , , , , , (II, JI, iI) => {
```

#### 2035. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30336-L30337` → after: `L31011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31011) · [Before (L30336-L30337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30336-L30337)

```diff
-             f: () => xD,
-             h: () => dD
+             g: () => gI
```

#### 2036. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30339-L30340` → after: `L31013-L31014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31013-L31014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31013-L31014) · [Before (L30339-L30340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30339-L30340)

```diff
-           var kD = FD(1517),
-             sD = FD(105);
+           var pI = iI(1630),
+             rI = iI(114);
```

#### 2037. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30348` → after: `L31022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31022) · [Before (L30348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30348)

```diff
-             return null !== FD ? FD : Object.values(JD).includes(DD) ? DD : (0, kD.d)(DD, !sD.featureFlags.canSeeRealPlayerNames)
+             return null !== iI ? iI : Object.values(JI).includes(II) ? II : (0, pI.e)(II, !rI.featureFlags.canSeeRealPlayerNames)
```

#### 2038. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30356` → after: `L31030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31030) · [Before (L30356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30356)

```diff
-                 FD[kD] = "object" === typeof sD && null !== sD && "entityName" in sD ? xD(sD.entityName, JD) : String(null !== sD && void 0 !== sD ? sD : "")
+                 iI[pI] = "object" === typeof rI && null !== rI && "entityName" in rI ? EI(rI.entityName, JI) : String(null !== rI && void 0 !== rI ? rI : "")
```

#### 2039. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30360` → after: `L31034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31034) · [Before (L30360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30360)

```diff
-         }, , , , , , , , , (DD, JD, FD) => {
+         }, , , , , , , , (II, JI, iI) => {
```

#### 2040. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30362` → after: `L31036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31036) · [Before (L30362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30362)

```diff
-             d: () => tD,
+             e: () => kI,
```

#### 2041. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30365-L30367` → after: `L31040-L31041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31040-L31041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31040-L31041) · [Before (L30365-L30367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30365-L30367)

```diff
-             p: () => UD,
-             t: () => zD,
-             w: () => jD
+             n: () => uI,
+             o: () => xI
```

#### 2042. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30369-L30370` → after: `L31043-L31044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31043-L31044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31043-L31044) · [Before (L30369-L30370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30369-L30370)

```diff
-           var kD = FD(424),
-             sD = FD(1483);
+           var pI = iI(468),
+             rI = iI(1600);
```

#### 2043. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30377` → after: `L31051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31051) · [Before (L30377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30377)

```diff
-             return `${(0,kD.sc)(kD.qd)}${(0,kD.sc)(kD.td)}${DD}`
+             return `${(0,pI.nc)(pI.hd)}${(0,pI.nc)(pI.ld)}${II}`
```

#### 2044. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30386-L30390` → after: `L31060-L31064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31060-L31064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31060-L31064) · [Before (L30386-L30390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30386-L30390)

```diff
-               uD = null === JD ? UD : `${UD}:${JD}`,
-               pD = null === JD ? xD : `${xD}:${JD}`,
-               zD = (0, sD.c)(uD, 0, kD.qd.length),
-               jD = (0, sD.c)(pD, 0, kD.td.length),
-               tD = `${kD.qd[zD]}${kD.td[jD]}`;
+               wI = null === JI ? mI : `${mI}:${JI}`,
+               MI = null === JI ? EI : `${EI}:${JI}`,
+               uI = (0, rI.c)(wI, 0, pI.hd.length),
+               xI = (0, rI.c)(MI, 0, pI.ld.length),
+               kI = `${pI.hd[uI]}${pI.ld[xI]}`;
```

#### 2045. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30392` → after: `L31066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31066) · [Before (L30392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30392)

```diff
-             return `${tD}${(0,sD.c)(`${DD}:${JD}`,0,Math.pow(10,dD))}`
+             return `${kI}${(0,rI.c)(`${II}:${JI}`,0,Math.pow(10,gI))}`
```

#### 2046. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30408-L30411` → after: `L31082-L31085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31082-L31085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31082-L31085) · [Before (L30408-L30411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30408-L30411)

```diff
-           kD.qd.forEach((DD => {
-             if (DD.length > 7) throw new Error(`random name adjective ${DD} is too long`)
-           })), kD.td.forEach((DD => {
-             if (DD.length > 7) throw new Error(`random name noun ${DD} is too long`)
+           pI.hd.forEach((II => {
+             if (II.length > 7) throw new Error(`random name adjective ${II} is too long`)
+           })), pI.ld.forEach((II => {
+             if (II.length > 7) throw new Error(`random name noun ${II} is too long`)
```

#### 2047. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30413` → after: `L31087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31087) · [Before (L30413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30413)

```diff
-         }, , , , , , (DD, JD, FD) => {
+         }, , , , (II, JI, iI) => {
```

#### 2048. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30417` → after: `L31091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31091) · [Before (L30417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30417)

```diff
-           var kD = FD(1530),
+           var pI = iI(1639),
```

#### 2049. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30419` → after: `L31093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31093) · [Before (L30419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30419)

```diff
-             UD = FD(1319),
+             mI = iI(1427),
```

#### 2050. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30421-L30424` → after: `L31095-L31098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31095-L31098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31095-L31098) · [Before (L30421-L30424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30421-L30424)

```diff
-             dD = FD(1536),
-             uD = FD(18),
-             pD = FD(1545),
-             zD = FD(1551);
+             gI = iI(1653),
+             wI = iI(12),
+             MI = iI(1658),
+             uI = iI(1665);
```

#### 2051. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30441` → after: `L31115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31115) · [Before (L30441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30441)

```diff
-           var yD = FD(1349);
+           var PI = iI(1453);
```

#### 2052. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30458` → after: `L31132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31132) · [Before (L30458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30458)

```diff
-             (0, dD.o)("popup", fD, BD ? null : FD),
+             (0, gI.m)("popup", ZI, HI ? null : iI),
```

#### 2053. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30493` → after: `L31167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31167) · [Before (L30493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30493)

```diff
-             } = (0, uD.p)(["isTouchScreen"]), ID = LD && qD;
+             } = (0, wI.o)(["isTouchScreen"]), cI = qI && yI;
```

#### 2054. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30498` → after: `L31172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31172) · [Before (L30498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30498)

```diff
-               const FD = (0, pD.c)((FD => {
+               const iI = (0, MI.e)((iI => {
```

#### 2055. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30503` → after: `L31177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31177) · [Before (L30503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30503)

```diff
-                 if (DD.style.top = `${kD}px`, DD.style.height = `${sD}px`, DD.style.paddingBottom = `max(0px, calc(var(--browserNotchBottom) - (100dvh - ${kD}px - ${sD}px)))`, sD !== JD) {
+                 if (II.style.top = `${pI}px`, II.style.height = `${rI}px`, II.style.paddingBottom = `max(0px, calc(var(--browserNotchBottom) - (100dvh - ${pI}px - ${rI}px)))`, rI !== JI) {
```

#### 2056. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30527` → after: `L31201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31201) · [Before (L30527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30527)

```diff
-                 children: (0, yD.jsx)(kD.e, {
+                 children: (0, PI.jsx)(pI.d, {
```

#### 2057. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30534` → after: `L31208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31208) · [Before (L30534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30534)

```diff
-                   className: `MiddleScreenPopup AnimFadeInScaleUp SmallTextLight ${hD}`,
+                   className: `MiddleScreenPopup AnimFadeInScaleUp SmallTextLight ${DI}`,
```

#### 2058. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30540` → after: `L31214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31214) · [Before (L30540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30540)

```diff
-         }, , , , , , , (DD, JD, FD) => {
+         }, , , , , (II, JI, iI) => {
```

#### 2059. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30542` → after: `L31216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31216) · [Before (L30542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30542)

```diff
-             e: () => zD
+             d: () => uI
```

#### 2060. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30544` → after: `L31218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31218) · [Before (L30544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30544)

```diff
-           var kD = FD(1319),
+           var pI = iI(1427),
```

#### 2061. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30547-L30548` → after: `L31221-L31222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31221-L31222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31221-L31222) · [Before (L30547-L30548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30547-L30548)

```diff
-             xD = FD(1534),
-             dD = FD(1349);
+             EI = iI(1645),
+             gI = iI(1453);
```

#### 2062. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30552` → after: `L31226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31226) · [Before (L30552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30552)

```diff
-             null !== JD && JD !== DD.currentTarget && DD.currentTarget.contains(JD) || null !== DD.currentTarget.querySelector("[data-pressing]") || xD.g.onPointerDown(DD)
+             null !== JI && JI !== II.currentTarget && II.currentTarget.contains(JI) || null !== II.currentTarget.querySelector("[data-pressing]") || EI.i.onPointerDown(II)
```

#### 2063. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30574-L30578` → after: `L31248-L31252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31248-L31252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31248-L31252) · [Before (L30574-L30578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30574-L30578)

```diff
-                 onPointerUp: pD(xD.g.onPointerUp, eD.onPointerUp),
-                 onPointerCancel: pD(xD.g.onPointerCancel, eD.onPointerCancel),
-                 onPointerLeave: pD(xD.g.onPointerLeave, eD.onPointerLeave),
-                 onClickCapture: pD(xD.g.onClickCapture, eD.onClickCapture),
-                 onContextMenu: pD(xD.g.onContextMenu, eD.onContextMenu)
+                 onPointerUp: MI(EI.i.onPointerUp, eI.onPointerUp),
+                 onPointerCancel: MI(EI.i.onPointerCancel, eI.onPointerCancel),
+                 onPointerLeave: MI(EI.i.onPointerLeave, eI.onPointerLeave),
+                 onClickCapture: MI(EI.i.onClickCapture, eI.onClickCapture),
+                 onContextMenu: MI(EI.i.onContextMenu, eI.onContextMenu)
```

#### 2064. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30581-L30583` → after: `L31255-L31257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31255-L31257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31255-L31257) · [Before (L30581-L30583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30581-L30583)

```diff
-               className: sD()("Box", `BoxLevel${kD}`, tD, {
-                 [`Box-${UD}`]: 3 === kD,
-                 [`BoxSurface-${zD}`]: zD,
+               className: rI()("Box", `BoxLevel${pI}`, kI, {
+                 [`Box-${mI}`]: 3 === pI,
+                 [`BoxSurface-${uI}`]: uI,
```

#### 2065. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30588` → after: `L31262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31262) · [Before (L30588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30588)

```diff
-         }, , , , (DD, JD, FD) => {
+         }, , , , , , (II, JI, iI) => {
```

#### 2066. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30590-L30592` → after: `L31264-L31266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31264-L31266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31264-L31266) · [Before (L30590-L30592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30590-L30592)

```diff
-             d: () => zD,
-             g: () => pD,
-             k: () => jD
+             e: () => uI,
+             i: () => MI,
+             m: () => xI
```

#### 2067. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30642` → after: `L31316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31316) · [Before (L30642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30642)

```diff
-         }, , (DD, JD, FD) => {
+         }, , , , , , , , (II, JI, iI) => {
```

#### 2068. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30649-L30650` → after: `L31324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31324) · [Before (L30649-L30650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30649-L30650)

```diff
-             k: () => sD,
-             o: () => hD
+             m: () => DI
```

#### 2069. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30657` → after: `L31331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31331) · [Before (L30657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30657)

```diff
-               return null === JD ? DD.id : "string" === typeof JD ? JD : JD()
+               return null === JI ? II.id : "string" === typeof JI ? JI : JI()
```

#### 2070. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30688` → after: `L31362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31362) · [Before (L30688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30688)

```diff
-             dD.current || (yD++, dD.current = `${DD}-${yD}`);
+             gI.current || (PI++, gI.current = `${II}-${PI}`);
```

#### 2071. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30709` → after: `L31383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31383) · [Before (L30709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30709)

```diff
-                   return "function" === typeof DD ? DD() : null !== DD && void 0 !== DD ? DD : FD
+                   return "function" === typeof II ? II() : null !== II && void 0 !== II ? II : iI
```

#### 2072. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30715` → after: `L31389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31389) · [Before (L30715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30715)

```diff
-         }, , , , , , , , , (DD, JD, FD) => {
+         }, , , , , (II, JI, iI) => {
```

#### 2073. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30731` → after: `L31405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31405) · [Before (L30731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30731)

```diff
-             c: () => kD
+             e: () => pI
```

#### 2074. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30733` → after: `L31407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31407) · [Before (L30733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30733)

```diff
-         }, , , , , , (DD, JD, FD) => {
+         }, , , , , , , (II, JI, iI) => {
```

#### 2075. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30738` → after: `L31412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31412) · [Before (L30738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30738)

```diff
-         }, , , , , , , (DD, JD, FD) => {
+         }, , , , , , , , , (II, JI, iI) => {
```

#### 2076. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30740` → after: `L31414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31414) · [Before (L30740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30740)

```diff
-             c: () => xD
+             b: () => EI
```

#### 2077. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30742` → after: `L31416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31416) · [Before (L30742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30742)

```diff
-           var kD = FD(1319),
+           var pI = iI(1427),
```

#### 2078. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30744` → after: `L31418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31418) · [Before (L30744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30744)

```diff
-             UD = FD(1349);
+             mI = iI(1453);
```

#### 2079. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30758-L30759` → after: `L31432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31432) · [Before (L30758-L30759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30758-L30759)

```diff
-             A: () => zD,
-             B: () => yD,
+             b: () => EI,
```

#### 2080. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30761-L30763` → after: `L31434-L31437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31434-L31437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31434-L31437) · [Before (L30761-L30763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30761-L30763)

```diff
-             g: () => UD,
-             h: () => rD,
-             l: () => hD,
+             i: () => LI,
+             j: () => DI,
+             k: () => eI,
+             o: () => xI,
```

#### 2081. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30765-L30767` → after: `L31439-L31441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31439-L31441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31439-L31441) · [Before (L30765-L30767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30765-L30767)

```diff
-             t: () => jD,
-             w: () => GD,
-             z: () => tD
+             r: () => kI,
+             u: () => uI,
+             y: () => PI
```

#### 2082. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30769-L30770` → after: `L31443-L31444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31443-L31444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31443-L31444) · [Before (L30769-L30770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30769-L30770)

```diff
-           var kD = FD(1573),
-             sD = FD(1578);
+           var pI = iI(1683),
+             rI = iI(1689);
```

#### 2083. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30774-L30775` → after: `L31448-L31449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31448-L31449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31448-L31449) · [Before (L30774-L30775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30774-L30775)

```diff
-             uD = new kD.c,
-             pD = new kD.c;
+             wI = new pI.b,
+             MI = new pI.b;
```

#### 2084. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30779` → after: `L31453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31453) · [Before (L30779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30779)

```diff
-             dD.set(DD, JD), (0, sD.ab)().pointerUnlockRequestsChanged(), uD.callEach(JD, "a pointer unlock request listener")
+             gI.set(II, JI), (0, rI.$)().pointerUnlockRequestsChanged(), wI.callEach(JI, "a pointer unlock request listener")
```

#### 2085. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30787` → after: `L31461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31461) · [Before (L30787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30787)

```diff
-             dD.delete(DD), (0, sD.ab)().pointerUnlockRequestsChanged(), pD.callEach(void 0, "a pointer unlock removal listener")
+             gI.delete(II), (0, rI.$)().pointerUnlockRequestsChanged(), MI.callEach(void 0, "a pointer unlock removal listener")
```

#### 2086. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30816` → after: `L31490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31490) · [Before (L30816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30816)

```diff
-         }, , , , , , , , , (DD, JD, FD) => {
+         }, , , (II, JI, iI) => {
```

#### 2087. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30818` → after: `L31492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31492) · [Before (L30818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30818)

```diff
-             c: () => kD
+             b: () => pI
```

#### 2088. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30839` → after: `L31513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31513) · [Before (L30839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30839)

```diff
-                   console.error(`Error in ${JD}:`, sD)
+                   console.error(`Error in ${JI}:`, rI)
```

#### 2089. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30853` → after: `L31527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31527) · [Before (L30853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30853)

```diff
-         }, , , , , (DD, JD, FD) => {
+         }, , , , , , (II, JI, iI) => {
```

#### 2090. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30855` → after: `L31529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31529) · [Before (L30855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30855)

```diff
-             B: () => VD,
+             $: () => uI,
```

#### 2091. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30860` → after: `L31535-L31536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31535-L31536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31535-L31536) · [Before (L30860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30860)

```diff
-             M: () => LD,
+             N: () => fI,
+             P: () => sI,
```

#### 2092. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30864-L30866` → after: `L31539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31539) · [Before (L30864-L30866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30864-L30866)

```diff
-             V: () => aD,
-             Z: () => yD,
-             ab: () => zD,
+             X: () => PI,
```

#### 2093. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30871` → after: `L31546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31546) · [Before (L30871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30871)

```diff
-             i: () => RD,
+             ib: () => EI,
```

#### 2094. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30879` → after: `L31552-L31553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31552-L31553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31552-L31553) · [Before (L30879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30879)

```diff
-             y: () => fD
+             w: () => ZI,
+             z: () => NI
```

#### 2095. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30881-L30882` → after: `L31555-L31556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31555-L31556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31555-L31556) · [Before (L30881-L30882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30881-L30882)

```diff
-           var kD = FD(22),
-             sD = FD(1573);
+           var pI = iI(19),
+             rI = iI(1683);
```

#### 2096. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30885` → after: `L31559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31559) · [Before (L30885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30885)

```diff
-             DD.left = JD ? `${JD.rect.left}px` : "0px", DD.top = JD ? `${JD.rect.top}px` : "0px", DD.right = JD ? "auto" : "0px", DD.bottom = JD ? "auto" : "0px", DD.width = JD ? `${JD.bufferSize.width}px` : "", DD.height = JD ? `${JD.bufferSize.height}px` : FD
+             II.left = JI ? `${JI.rect.left}px` : "0px", II.top = JI ? `${JI.rect.top}px` : "0px", II.right = JI ? "auto" : "0px", II.bottom = JI ? "auto" : "0px", II.width = JI ? `${JI.bufferSize.width}px` : "", II.height = JI ? `${JI.bufferSize.height}px` : iI
```

#### 2097. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30891` → after: `L31565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31565) · [Before (L30891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30891)

```diff
-             DD.transformOrigin = "0 0", DD.transform = 1 !== FD || 1 !== kD ? `scale(${FD}, ${kD})` : ""
+             II.transformOrigin = "0 0", II.transform = 1 !== iI || 1 !== pI ? `scale(${iI}, ${pI})` : ""
```

#### 2098. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30900` → after: `L31574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31574) · [Before (L30900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30900)

```diff
-               dD = DD ? JD : null
+               gI = II ? JI : null
```

#### 2099. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30912` → after: `L31586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31586) · [Before (L30912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30912)

```diff
-           const jD = new sD.c;
+           const xI = new rI.b;
```

#### 2100. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30929` → after: `L31603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31603) · [Before (L30929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30929)

```diff
-             kD.h.zj("gamePlayable", DD)
+             pI.p.Mx("gamePlayable", II)
```

#### 2101. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30935` → after: `L31609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31609) · [Before (L30935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30935)

```diff
-             kD.h.zj(SD)
+             pI.p.Mx(hI)
```

#### 2102. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30939` → after: `L31613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31613) · [Before (L30939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30939)

```diff
-             kD.h.zj("gameJoined")
+             pI.p.Mx("gameJoined")
```

#### 2103. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30943` → after: `L31617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31617) · [Before (L30943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30943)

```diff
-             kD.h.zj("wasmLoadStep", {
+             pI.p.Mx("wasmLoadStep", {
```

#### 2104. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30951` → after: `L31625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31625) · [Before (L30951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30951)

```diff
-             kD.h.zj("wasmLoadStep", {
+             pI.p.Mx("wasmLoadStep", {
```

#### 2105. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30959` → after: `L31633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31633) · [Before (L30959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30959)

```diff
-             kD.h.zj("gameCodeLoaded", DD)
+             pI.p.Mx("gameCodeLoaded", II)
```

#### 2106. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30963` → after: `L31637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31637) · [Before (L30963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30963)

```diff
-             kD.h.zj("midFramesFallBack", DD)
+             pI.p.Mx("midFramesFallBack", II)
```

#### 2107. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30967` → after: `L31641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31641) · [Before (L30967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30967)

```diff
-             kD.h.zj("viewWait", DD)
+             pI.p.Mx("viewWait", II)
```

#### 2108. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30971` → after: `L31645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31645) · [Before (L30971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30971)

```diff
-             kD.h.zj("joinAdHoldEnded")
+             pI.p.Mx("joinAdHoldEnded")
```

#### 2109. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30981` → after: `L31655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31655) · [Before (L30981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30981)

```diff
-               this.watch = JD, this.listeners = new sD.c, this.stop = null, this.label = void 0, this.fire = DD => {
+               this.watch = JI, this.listeners = new rI.b, this.stop = null, this.label = void 0, this.fire = II => {
```

#### 2110. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30983` → after: `L31657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31657) · [Before (L30983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L30983)

```diff
-               }, this.label = `a shell ${DD} listener`
+               }, this.label = `a shell ${II} listener`
```

#### 2111. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31033` → after: `L31707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31707) · [Before (L31033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31033)

```diff
-             zB: () => rJ,
+             Aq: () => AJ,
```

#### 2112. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31044-L31056` → after: `L31718-L31814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31718-L31814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31718-L31814) · [Before (L31044-L31056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31044-L31056)

```diff
-           var kD = FD(383),
-             sD = FD(730),
-             UD = FD(1459),
-             xD = FD(1594),
-             dD = FD(1200),
-             uD = FD(791),
-             pD = FD(1625),
-             zD = FD(1186),
-             jD = FD(1628),
-             tD = FD(1638),
-             eD = FD(1642),
-             yD = FD(1647),
-             hD = FD(1654);
+           var pI = iI(415),
+             rI = iI(789),
+             mI = iI(1576),
+             EI = iI(1702),
+             gI = iI(1270),
+             wI = iI(870),
+             MI = iI(1722),
+             uI = iI(1259),
+             xI = iI(1729);
+           const kI = 100,
+             eI = 100,
+             PI = 8,
+             DI = 1,
+             LI = [];
+           let XI = !1;
+ 
+ ... (81 more added lines; see GitHub link above)
```

#### 2113. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31079-L31080` → after: `L31837-L31838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31837-L31838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31837-L31838) · [Before (L31079-L31080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31079-L31080)

```diff
-             const sD = null !== (FD = kD.pathname.split("/").pop()) && void 0 !== FD ? FD : "";
-             return (kD.host === JD || eD.d.test(kD.hostname) ? sD : `${kD.host}/${sD}`).slice(0, BD)
+             const rI = null !== (iI = pI.pathname.split("/").pop()) && void 0 !== iI ? iI : "";
+             return (pI.host === JI || CI.b.test(pI.hostname) ? rI : `${pI.host}/${rI}`).slice(0, bI)
```

#### 2114. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31094` → after: `L31852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31852) · [Before (L31094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31094)

```diff
-                 JD = (0, hD.e)("long-animation-frame", (FD => {
+                 JI = (0, NI.d)("long-animation-frame", (iI => {
```

#### 2115. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31105` → after: `L31863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31863) · [Before (L31105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31105)

```diff
-                     Gj: (0, yD.h)(JD.sourceFunctionName).slice(0, BD),
+                     Hx: (0, FI.i)(JI.sourceFunctionName).slice(0, bI),
```

#### 2116. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31112` → after: `L31870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31870) · [Before (L31112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31112)

```diff
-               const DD = (0, hD.e)("element", (DD => {
+               const II = (0, NI.d)("element", (II => {
```

#### 2117. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31114` → after: `L31872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31872) · [Before (L31114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31114)

```diff
-                 JD.identifier === jD.b && null === qD && (qD = Math.round(JD.renderTime || JD.loadTime))
+                 JI.identifier === cI.d && null === fI && (fI = Math.round(JI.renderTime || JI.loadTime))
```

#### 2118. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31129-L31130` → after: `L31887-L31888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31887-L31888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31887-L31888) · [Before (L31129-L31130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31129-L31130)

```diff
-               const JD = DD + (0, tD.e)(),
-                 kD = (0, jD.h)(),
+               const JI = II + (0, nI.d)(),
+                 pI = (0, cI.j)(),
```

#### 2119. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31132-L31134` → after: `L31890-L31892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31890-L31892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31890-L31892) · [Before (L31132-L31134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31132-L31134)

```diff
-                   lcp_strip_defer: jD.q,
-                   lcp_home_held: jD.g ? "yes" : "no",
-                   lcp_home_release: null !== (FD = kD.release) && void 0 !== FD ? FD : "pending",
+                   lcp_strip_defer: cI.w,
+                   lcp_home_held: cI.h ? "yes" : "no",
+                   lcp_home_release: null !== (iI = pI.release) && void 0 !== iI ? iI : "pending",
```

#### 2120. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31139` → after: `L31897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31897) · [Before (L31139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31139)

```diff
-               for (const DD of TD) sD[`lcp_${DD}_ms`] = bD(kD.workStartedAtMs[DD]);
+               for (const II of OI) rI[`lcp_${II}_ms`] = aI(pI.workStartedAtMs[II]);
```

#### 2121. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31153` → after: `L31911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31911) · [Before (L31153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31153)

```diff
-                     kD.set(dD.source, (null !== (sD = kD.get(dD.source)) && void 0 !== sD ? sD : 0) + dD.duration)
+                     pI.set(gI.source, (null !== (rI = pI.get(gI.source)) && void 0 !== rI ? rI : 0) + gI.duration)
```

#### 2122. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31157` → after: `L31915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31915) · [Before (L31157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31157)

```diff
-                       return `${JD}=${Math.round(FD)}`
+                       return `${JI}=${Math.round(iI)}`
```

#### 2123. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31159` → after: `L31917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31917) · [Before (L31159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31159)

```diff
-                     xD = [...FD].sort(((DD, JD) => JD.duration - DD.duration)).slice(0, GD).map((DD => `${DD.source}:${DD.Gj}@${DD.invoker}=${Math.round(DD.duration)}`));
+                     EI = [...iI].sort(((II, JI) => JI.duration - II.duration)).slice(0, VI).map((II => `${II.source}:${II.Hx}@${II.invoker}=${Math.round(II.duration)}`));
```

#### 2124. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31180` → after: `L31938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31938) · [Before (L31180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31180)

```diff
-             return !(0, kD.i)()
+             return !(0, pI.k)()
```

#### 2125. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31185` → after: `L31943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31943) · [Before (L31185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31185)

```diff
-             return aD() && ((0, kD.d)() || DD() < KD)
+             return BI() && ((0, pI.g)() || II() < QI)
```

#### 2126. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31187-L31188` → after: `L31945-L31946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31945-L31946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31945-L31946) · [Before (L31187-L31188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31187-L31188)

```diff
-           const HD = RD() || aD() && (0, xD.i)(),
-             oD = null === xD.j ? 10 : 50,
+           const JJ = IJ() || BI() && (0, EI.j)(),
+             iJ = null === EI.m ? 10 : 50,
```

#### 2127. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31203` → after: `L31961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31961) · [Before (L31203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31203)

```diff
-             const FD = null !== (JD = DD.toLowerCase().split("/")[1]) && void 0 !== JD ? JD : "";
+             const iI = null !== (JI = II.toLowerCase().split("/")[1]) && void 0 !== JI ? JI : "";
```

#### 2128. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31221` → after: `L31979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31979) · [Before (L31221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31221)

```diff
-                   filename: `app:///wasm/${kD[1]}`,
+                   filename: `app:///wasm/${pI[1]}`,
```

#### 2129. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31227` → after: `L31985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R31985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L31985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L31985) · [Before (L31227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31227)

```diff
-                   filename: `app:///${DD.filename.slice(JD.length).split(/[?#]/)[0]}`
+                   filename: `app:///${II.filename.slice(JI.length).split(/[?#]/)[0]}`
```

#### 2130. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31252-L31253` → after: `L32010-L32011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32010-L32011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32010-L32011) · [Before (L31252-L31253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31252-L31253)

```diff
-                 const DD = (null !== (JD = null === kD || void 0 === kD ? void 0 : kD.frames) && void 0 !== JD ? JD : []).find((DD => YD.test(DD.filename)));
-                 if (DD && (0, pD.o)(DD.filename)) return null
+                 const II = (null !== (JI = null === pI || void 0 === pI ? void 0 : pI.frames) && void 0 !== JI ? JI : []).find((II => lI.test(II.filename)));
+                 if (II && (0, MI.j)(II.filename)) return null
```

#### 2131. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31275` → after: `L32033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32033) · [Before (L31275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31275)

```diff
-               kD && (FD.longest_script_source_url = (0, yD.p)(kD));
+               pI && (iI.longest_script_source_url = (0, FI.t)(pI));
```

#### 2132. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31277` → after: `L32035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32035) · [Before (L31277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31277)

```diff
-               xD && (FD.longest_script_source_function_name = (0, yD.h)(xD));
+               EI && (iI.longest_script_source_function_name = (0, FI.i)(EI));
```

#### 2133. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31279` → after: `L32037-L32038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32037-L32038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32037-L32038) · [Before (L31279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31279)

```diff
-               "number" === typeof dD && Object.assign(FD, (0, eD.h)(dD, FD), iD(dD, FD));
+               "number" === typeof gI && Object.assign(iI, (0, CI.f)(gI, iI), YI(gI, iI));
+               "web-vitals" === JI.type && Object.assign(iI, yI(JI.values, iI));
```

#### 2134. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31316-L31317` → after: `L32075-L32076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32075-L32076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32075-L32076) · [Before (L31316-L31317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31316-L31317)

```diff
-             return QD ??= FD.e(42).then((() => FD(9591))).then((DD => DD.initializeFaro({
-               url: (0, uD.isThroughDiscordProxy)() ? `https://${UD.e.discordDomain}/jotunn/r` : mD,
+             return wJ ??= iI.e(42).then((() => iI(9965))).then((II => II.initializeFaro({
+               url: (0, wI.isThroughDiscordProxy)() ? `https://${mI.b.discordDomain}/jotunn/r` : RI,
```

#### 2135. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31320-L31322` → after: `L32079-L32081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32079-L32081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32079-L32081) · [Before (L31320-L31322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31320-L31322)

```diff
-                 version: String(sD.e),
-                 release: String(sD.e),
-                 environment: (0, kD.d)() ? "preprod" : "prod"
+                 version: String(rI.c),
+                 release: String(rI.c),
+                 environment: (0, pI.g)() ? "preprod" : "prod"
```

#### 2136. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31366` → after: `L32125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32125) · [Before (L31366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31366)

```diff
-                   UD = null !== (JD = (0, zD.peekVisitSessionId)()) && void 0 !== JD ? JD : null === sD || void 0 === sD ? void 0 : sD.id;
+                   mI = null !== (JI = (0, uI.peekVisitSessionId)()) && void 0 !== JI ? JI : null === rI || void 0 === rI ? void 0 : rI.id;
```

#### 2137. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31391` → after: `L32150-L32160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32150-L32160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32150-L32160) · [Before (L31391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31391)

```diff
-             HD && ((0, eD.j)(), VD(), tJ((() => {}), "Failed to start web vitals logging"))
+             JJ && ((0, CI.h)(), dI(), function() {
+               const II = {
+                 capture: !0,
+                 passive: !0
+               };
+               window.addEventListener("pointerdown", ZI, II), window.addEventListener("pointerup", (II => {
+                 KI(II, "pointerup")
+               }), II), window.addEventListener("click", (II => {
+                 KI(II, "click")
+               }), II), XI = !0
+             }(), nJ((() => {}), "Failed to start web vitals logging"))
```

#### 2138. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31430` → after: `L32199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32199) · [Before (L31430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31430)

```diff
-                   ...(0, dD.b)(),
+                   ...(0, gI.e)(),
```

#### 2139. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31434` → after: `L32203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32203) · [Before (L31434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31434)

```diff
-                   return DD instanceof Error ? DD : new Error("string" === typeof DD ? DD : String(DD))
+                   return II instanceof Error ? II : new Error("string" === typeof II ? II : String(II))
```

#### 2140. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31436-L31438` → after: `L32205-L32207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32205-L32207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32205-L32207) · [Before (L31436-L31438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31436-L31438)

```diff
-                 sD = `${kD.name}: ${kD.message}`;
-               if ((0, pD.k)(sD)) return;
-               const UD = `${sD}|${JSON.stringify(FD)}`,
+                 rI = `${pI.name}: ${pI.message}`;
+               if ((0, MI.h)(rI)) return;
+               const mI = `${rI}|${JSON.stringify(iI)}`,
```

#### 2141. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31455` → after: `L32224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32224) · [Before (L31455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31455)

```diff
-         }, , , , , , , , , (DD, JD, FD) => {
+         }, , , , , , (II, JI, iI) => {
```

#### 2142. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31457` → after: `L32226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32226) · [Before (L31457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31457)

```diff
-             e: () => LD,
+             d: () => qI,
```

#### 2143. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31465` → after: `L32233-L32234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32233-L32234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32233-L32234) · [Before (L31465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31465)

```diff
-             v: () => eD
+             v: () => PI,
+             z: () => eI
```

#### 2144. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31467-L31470` → after: `L32236-L32239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32236-L32239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32236-L32239) · [Before (L31467-L31470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31467-L31470)

```diff
-           var kD, sD = FD(1603),
-             UD = FD(1618),
-             xD = FD(861),
-             dD = FD(1600);
+           var pI, rI = iI(1712),
+             mI = iI(1719),
+             EI = iI(946),
+             gI = iI(1706);
```

#### 2145. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31486-L31487` → after: `L32255-L32256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32255-L32256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32255-L32256) · [Before (L31486-L31487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31486-L31487)

```diff
-             } = FD, uD = (0, sD.e)(kD);
-             return null === uD || JD >= uD.expMs || null !== xD && "string" !== typeof xD || null !== dD && !UD.e.includes(dD) ? null : {
+             } = iI, wI = (0, rI.d)(pI);
+             return null === wI || JI >= wI.expMs || null !== EI && "string" !== typeof EI || null !== gI && !mI.c.includes(gI) ? null : {
```

#### 2146. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31493-L31494` → after: `L32262-L32263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32262-L32263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32262-L32263) · [Before (L31493-L31494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31493-L31494)

```diff
-           const zD = pD((0, dD.j)((0, dD.g)(), uD), Date.now()),
-             jD = null !== (kD = null === zD || void 0 === zD ? void 0 : zD.claim) && void 0 !== kD ? kD : null,
+           const uI = MI((0, gI.q)((0, gI.o)(), wI), Date.now()),
+             xI = null !== (pI = null === uI || void 0 === uI ? void 0 : uI.claim) && void 0 !== pI ? pI : null,
```

#### 2147. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31498` → after: `L32267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32267) · [Before (L31498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31498)

```diff
-             const JD = (0, dD.g)();
+             const JI = (0, gI.o)();
```

#### 2148. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31507` → after: `L32276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32276) · [Before (L31507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31507)

```diff
-             return pD((0, dD.j)((0, dD.g)(), uD), Date.now())
+             return MI((0, gI.q)((0, gI.o)(), wI), Date.now())
```

#### 2149. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31521` → after: `L32290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32290) · [Before (L31521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31521)

```diff
-             return null !== (DD = null === JD || void 0 === JD ? void 0 : JD.arm.renderer) && void 0 !== DD ? DD : null
+             return null !== (II = null === JI || void 0 === JI ? void 0 : JI.arm.renderer) && void 0 !== II ? II : null
```

#### 2150. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31527` → after: `L32296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32296) · [Before (L31527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31527)

```diff
-             return null !== (JD = null === FD || void 0 === FD ? void 0 : FD.arm.clientOptions[DD]) && void 0 !== JD ? JD : null
+             return null !== (JI = null === iI || void 0 === iI ? void 0 : iI.arm.clientOptions[II]) && void 0 !== JI ? JI : null
```

#### 2151. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31537` → after: `L32306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32306) · [Before (L31537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31537)

```diff
-               abTestName: xD.Tb.diagRule,
+               abTestName: EI.bc.diagRule,
```

#### 2152. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31540` → after: `L32309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32309) · [Before (L31540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31540)

```diff
-               abTestName: xD.Tb.diagArm,
+               abTestName: EI.bc.diagArm,
```

#### 2153. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31543` → after: `L32312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32312) · [Before (L31543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31543)

```diff
-               abTestName: xD.Tb.diagClaim,
+               abTestName: EI.bc.diagClaim,
```

#### 2154. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31547` → after: `L32316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32316) · [Before (L31547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31547)

```diff
-         }, , , , , , (DD, JD, FD) => {
+         }, , , , (II, JI, iI) => {
```

#### 2155. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31549-L31553` → after: `L32318-L32319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32318-L32319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32318-L32319) · [Before (L31549-L31553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31549-L31553)

```diff
-             b: () => uD,
-             f: () => UD,
-             g: () => dD,
-             i: () => sD,
-             j: () => xD,
+             d: () => wI,
+             h: () => kI,
```

#### 2156. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31555-L31556` → after: `L32321-L32326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32321-L32326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32321-L32326) · [Before (L31555-L31556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31555-L31556)

```diff
-             m: () => zD,
-             n: () => pD
+             o: () => gI,
+             p: () => rI,
+             q: () => EI,
+             u: () => xI,
+             v: () => uI,
+             y: () => MI
```

#### 2157. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31558` → after: `L32328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32328) · [Before (L31558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31558)

```diff
-           var kD = FD(730);
+           var pI = iI(789);
```

#### 2158. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31563-L31564` → after: `L32333-L32334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32333-L32334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32333-L32334) · [Before (L31563-L31564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31563-L31564)

```diff
-             const [UD, uD] = null !== (JD = null === (FD = xD(sD, DD)) || void 0 === FD ? void 0 : FD.split(":")) && void 0 !== JD ? JD : [];
-             return UD === String(kD.e) && void 0 !== uD ? uD : null
+             const [mI, wI] = null !== (JI = null === (iI = EI(rI, II)) || void 0 === iI ? void 0 : iI.split(":")) && void 0 !== JI ? JI : [];
+             return mI === String(pI.c) && void 0 !== wI ? wI : null
```

#### 2159. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31570` → after: `L32340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32340) · [Before (L31570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31570)

```diff
-               null === FD || void 0 === FD || FD.setItem(DD, `${String(kD.e)}:${JD}`)
+               null === iI || void 0 === iI || iI.setItem(II, `${String(pI.c)}:${JI}`)
```

#### 2160. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31577` → after: `L32347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32347) · [Before (L31577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31577)

```diff
-               return null !== (FD = null === DD || void 0 === DD ? void 0 : DD.getItem(JD)) && void 0 !== FD ? FD : null
+               return null !== (iI = null === II || void 0 === II ? void 0 : II.getItem(JI)) && void 0 !== iI ? iI : null
```

#### 2161. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31602` → after: `L32372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32372) · [Before (L31602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31602)

```diff
-             const UD = Number(null !== (sD = xD(DD, JD)) && void 0 !== sD ? sD : NaN);
+             const mI = Number(null !== (rI = EI(II, JI)) && void 0 !== rI ? rI : NaN);
```

#### 2162. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31615` → after: `L32385-L32389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32385-L32389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32385-L32389) · [Before (L31615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31615)

```diff
-         }, , , (DD, JD, FD) => {
+ 
+           function kI(II, JI, iI) {
+             return !uI(MI(), II, JI, iI) && xI(II, JI, iI)
+           }
+         }, , , , , , (II, JI, iI) => {
```

#### 2163. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31617` → after: `L32391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32391) · [Before (L31617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31617)

```diff
-             e: () => jD
+             d: () => xI
```

#### 2164. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31619-L31620` → after: `L32393-L32394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32393-L32394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32393-L32394) · [Before (L31619-L31620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31619-L31620)

```diff
-           var kD = FD(850),
-             sD = FD(1055);
+           var pI = iI(933),
+             rI = iI(1108);
```

#### 2165. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31622-L31623` → after: `L32396-L32397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32396-L32397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32396-L32397) · [Before (L31622-L31623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31622-L31623)

```diff
-           (0, sD.i)(kD.o);
-           var xD = FD(1609);
+           (0, rI.l)(pI.i);
+           var EI = iI(1714);
```

#### 2166. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31628` → after: `L32402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32402) · [Before (L31628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31628)

```diff
-             const JD = Object.keys(xD.h);
+             const JI = Object.keys(EI.d);
```

#### 2167. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31632` → after: `L32406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32406) · [Before (L31632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31632)

```diff
-               const JD = DD.oneOf(kD, xD.h[kD].values);
+               const JI = II.oneOf(pI, EI.d[pI].values);
```

#### 2168. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31641` → after: `L32415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32415) · [Before (L31641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31641)

```diff
-               armId: null !== JD && void 0 !== JD ? JD : DD.string("armId", uD),
+               armId: null !== JI && void 0 !== JI ? JI : II.string("armId", wI),
```

#### 2169. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31643` → after: `L32417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32417) · [Before (L31643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31643)

```diff
-               topics: null !== (kD = DD.list("topics", xD.k, xD.k.length, 0)) && void 0 !== kD ? kD : [],
+               topics: null !== (pI = II.list("topics", EI.j, EI.j.length, 0)) && void 0 !== pI ? pI : [],
```

#### 2170. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31645` → after: `L32419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32419) · [Before (L31645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31645)

```diff
-               renderer: DD.oneOf("renderer", xD.o),
+               renderer: II.oneOf("renderer", EI.m),
```

#### 2171. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31652` → after: `L32426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32426) · [Before (L31652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31652)

```diff
-             if (!(0, sD.d)(DD)) return null;
+             if (!(0, rI.e)(II)) return null;
```

#### 2172. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31654` → after: `L32428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32428) · [Before (L31654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31654)

```diff
-               kD = new sD.b(DD, "", FD);
+               pI = new rI.d(II, "", iI);
```

#### 2173. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31657` → after: `L32431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32431) · [Before (L31657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31657)

```diff
-               claimId: kD.string("claimId", xD.d),
+               claimId: pI.string("claimId", EI.c),
```

#### 2174. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31660` → after: `L32434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32434) · [Before (L31660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31660)

```diff
-               perClientLines: kD.whole("perClientLines", 1, xD.i),
+               perClientLines: pI.whole("perClientLines", 1, EI.g),
```

#### 2175. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31666` → after: `L32440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32440) · [Before (L31666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31666)

```diff
-         }, , , , , , (DD, JD, FD) => {
+         }, , (II, JI, iI) => {
```

#### 2176. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31669-L31672` → after: `L32444-L32446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32444-L32446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32444-L32446) · [Before (L31669-L31672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31669-L31672)

```diff
-             h: () => UD,
-             i: () => xD,
-             k: () => kD,
-             o: () => sD
+             g: () => EI,
+             j: () => pI,
+             m: () => rI
```

#### 2177. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31674` → after: `L32448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32448) · [Before (L31674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31674)

```diff
-           const kD = ["renderlite", "renderprobe", "frame", "webgpuloss", "scroll", "look", "memory", "leavecover", "boards", "menu", "spawn", "remesh"],
+           const pI = ["renderlite", "renderprobe", "frame", "webgpuloss", "scroll", "look", "memory", "leavecover", "boards", "menu", "spawn", "remesh", "yesno"],
```

#### 2178. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31732` → after: `L32506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32506) · [Before (L31732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31732)

```diff
-         }, , , , , , , , , (DD, JD, FD) => {
+         }, , , , , (II, JI, iI) => {
```

#### 2179. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31734-L31735` → after: `L32508-L32509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32508-L32509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32508-L32509) · [Before (L31734-L31735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31734-L31735)

```diff
-             e: () => sD,
-             i: () => kD
+             c: () => rI,
+             g: () => pI
```

#### 2180. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31739` → after: `L32513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32513) · [Before (L31739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31739)

```diff
-         }, , , , , , , (DD, JD, FD) => {
+         }, , , (II, JI, iI) => {
```

#### 2181. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31741` → after: `L32515-L32516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32515-L32516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32515-L32516) · [Before (L31741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31741)

```diff
-             e: () => kD,
+             b: () => pI,
+             d: () => rI,
```

#### 2182. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31744-L31746` → after: `L32520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32520) · [Before (L31744-L31746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31744-L31746)

```diff
-             k: () => zD,
-             n: () => uD,
-             o: () => xD
+             j: () => EI
```

#### 2183. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31768` → after: `L32542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32542) · [Before (L31768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31768)

```diff
-         }, , , (DD, JD, FD) => {
+         }, , , , , , , (II, JI, iI) => {
```

#### 2184. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31770-L31771` → after: `L32544-L32549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32544-L32549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32544-L32549) · [Before (L31770-L31771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31770-L31771)

```diff
-             b: () => dD,
-             e: () => nD,
+             d: () => pI
+           });
+           const pI = "data-analytics-id"
+         }, , , , , , , , (II, JI, iI) => {
+           iI.d(JI, {
+             d: () => gI,
```

#### 2185. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31774-L31778` → after: `L32552-L32557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32552-L32557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32552-L32557) · [Before (L31774-L31778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31774-L31778)

```diff
-             k: () => qD,
-             m: () => ID,
-             o: () => fD,
-             p: () => SD,
-             q: () => uD
+             j: () => nI,
+             n: () => yI,
+             r: () => cI,
+             s: () => ZI,
+             u: () => hI,
+             w: () => wI
```

#### 2186. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31780-L31783` → after: `L32559-L32562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32559-L32562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32559-L32562) · [Before (L31780-L31783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31780-L31783)

```diff
-           var kD = FD(856),
-             sD = FD(1633),
-             UD = FD(916),
-             xD = FD(791);
+           var pI = iI(939),
+             rI = iI(1746),
+             mI = iI(853),
+             EI = iI(870);
```

#### 2187. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31785-L31786` → after: `L32564-L32565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32564-L32565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32564-L32565) · [Before (L31785-L31786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31785-L31786)

```diff
-           const uD = UD.e.strip_defer_app_v1,
-             pD = (zD = (0, sD.j)("stripDefer"), jD = uD, tD = null !== xD.siteUsed && (0, kD.B)(xD.siteUsed), "on" === zD || "off" !== zD && tD && "after_strip" === jD);
+           const wI = mI.c.strip_defer_app_v1,
+             MI = (uI = (0, rI.n)("stripDefer"), xI = wI, kI = null !== EI.siteUsed && (0, pI.x)(EI.siteUsed), "on" === uI || "off" !== uI && kI && "after_strip" === xI);
```

#### 2188. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31844` → after: `L32623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32623) · [Before (L31844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31844)

```diff
-         }, , , , , (DD, JD, FD) => {
+         }, , , , , , , , , (II, JI, iI) => {
```

#### 2189. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31846` → after: `L32625-L32628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32625-L32628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32625-L32628) · [Before (L31846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31846)

```diff
-             B: () => GD,
+             A: () => cI,
+             E: () => nI,
+             H: () => VI,
+             J: () => XI,
```

#### 2190. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31848-L31851` → after: `L32630-L32632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32630-L32632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32630-L32632) · [Before (L31848-L31851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31848-L31851)

```diff
-             d: () => ZD,
-             e: () => VD,
-             h: () => nD,
-             j: () => fD,
+             f: () => FI,
+             g: () => NI,
+             k: () => KI,
```

#### 2191. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31855-L31856` → after: `L32635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32635) · [Before (L31855-L31856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31855-L31856)

```diff
-             t: () => LD,
-             v: () => ID,
+             u: () => HI,
```

#### 2192. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31860` → after: `L32639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32639) · [Before (L31860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31860)

```diff
-           var kD = FD(730);
+           var pI = iI(789);
```

#### 2193. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31896` → after: `L32675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32675) · [Before (L31896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31896)

```diff
-             }(DD, pD)), uD = null !== DD && void 0 !== DD ? DD : function() {
+             }(II, MI)), wI = null !== II && void 0 !== II ? II : function() {
```

#### 2194. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31906` → after: `L32685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32685) · [Before (L31906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31906)

```diff
-                 return new URLSearchParams(null !== (DD = window.sessionStorage.getItem(UD)) && void 0 !== DD ? DD : "")
+                 return new URLSearchParams(null !== (II = window.sessionStorage.getItem(mI)) && void 0 !== II ? II : "")
```

#### 2195. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31913` → after: `L32692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32692) · [Before (L31913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31913)

```diff
-             }, FD.e(39).then((() => FD(9600))).then((DD => {
+             }, iI.e(39).then((() => iI(9979))).then((II => {
```

#### 2196. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31920` → after: `L32699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32699) · [Before (L31920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31920)

```diff
-             })), console.log(`[debug] topics on: ${[...JD].join(", ")} (version ${kD.e}). Run bloxdDebug.save() to download the log; open the page with ?debug=off to stop.`)) : null !== zD && (uD = zD), uD
+             })), console.log(`[debug] topics on: ${[...JI].join(", ")} (version ${pI.c}). Run bloxdDebug.save() to download the log; open the page with ?debug=off to stop.`)) : null !== uI && (wI = uI), wI
```

#### 2197. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31924` → after: `L32703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32703) · [Before (L31924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31924)

```diff
-             null === uD ? zD = DD : console.warn("A diag claim's debug topics came after the page read its topics, so they stay off")
+             null === wI ? uI = II : console.warn("A diag claim's debug topics came after the page read its topics, so they stay off")
```

#### 2198. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31941` → after: `L32720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32720) · [Before (L31941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31941)

```diff
-             return rD(), null !== (JD = null === (FD = pD) || void 0 === FD ? void 0 : FD.get(DD)) && void 0 !== JD ? JD : null
+             return LI(), null !== (JI = null === (iI = MI) || void 0 === iI ? void 0 : iI.get(II)) && void 0 !== JI ? JI : null
```

#### 2199. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31946` → after: `L32725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32725) · [Before (L31946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31946)

```diff
-             const kD = `[debug:${DD}] ${JD}`;
+             const pI = `[debug:${II}] ${JI}`;
```

#### 2200. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31948` → after: `L32727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32727) · [Before (L31948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31948)

```diff
-             const sD = `${(new Date).toISOString()} ${kD}`;
+             const rI = `${(new Date).toISOString()} ${pI}`;
```

#### 2201. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31977` → after: `L32756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32756) · [Before (L31977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31977)

```diff
-             return tD.length < dD ? tD : [...tD.slice(eD), ...tD.slice(0, eD)]
+             return kI.length < gI ? kI : [...kI.slice(eI), ...kI.slice(0, eI)]
```

#### 2202. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31982` → after: `L32761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32761) · [Before (L31982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31982)

```diff
-             const FD = [`Bloxd debug log: ${[...rD()].join(",")}`, `version ${kD.e}`, `page ${window.location.href}`, `ua ${navigator.userAgent}`, ...null !== (DD = null === (JD = hD) || void 0 === JD ? void 0 : JD()) && void 0 !== DD ? DD : ["device lines not loaded"]],
+             const iI = [`Bloxd debug log: ${[...LI()].join(",")}`, `version ${pI.c}`, `page ${window.location.href}`, `ua ${navigator.userAgent}`, ...null !== (II = null === (JI = DI) || void 0 === JI ? void 0 : JI()) && void 0 !== II ? II : ["device lines not loaded"]],
```

#### 2203. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31985` → after: `L32764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32764) · [Before (L31985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L31985)

```diff
-                 return `\n== ${JD} ==\n${FD}`
+                 return `\n== ${JI} ==\n${iI}`
```

#### 2204. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32002` → after: `L32781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32781) · [Before (L32002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L32002)

```diff
-         }, , , , , (DD, JD, FD) => {
+         }, , , , , , , (II, JI, iI) => {
```

#### 2205. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32005` → after: `L32784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32784) · [Before (L32005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L32005)

```diff
-             return null !== (DD = null === (JD = performance.getEntriesByType("navigation")[0]) || void 0 === JD ? void 0 : JD.activationStart) && void 0 !== DD ? DD : 0
+             return null !== (II = null === (JI = performance.getEntriesByType("navigation")[0]) || void 0 === JI ? void 0 : JI.activationStart) && void 0 !== II ? II : 0
```

#### 2206. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32008` → after: `L32787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32787) · [Before (L32008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L32008)

```diff
-             e: () => kD
+             d: () => pI
```

#### 2207. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32010` → after: `L32789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32789) · [Before (L32010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L32010)

```diff
-         }, , , , (DD, JD, FD) => {
+         }, , (II, JI, iI) => {
```

#### 2208. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32012-L32015` → after: `L32791-L32794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32791-L32794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32791-L32794) · [Before (L32012-L32015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L32012-L32015)

```diff
-             d: () => uD,
-             h: () => GD,
-             i: () => LD,
-             j: () => rD
+             b: () => wI,
+             f: () => XI,
+             g: () => qI,
+             h: () => LI
```

#### 2209. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32017-L32019` → after: `L32796-L32798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32796-L32798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32796-L32798) · [Before (L32017-L32019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L32017-L32019)

```diff
-           var kD = FD(1625),
-             sD = FD(1638);
-           const UD = [...kD.e, "googletagservices.com", "adservice.google", "imasdk.googleapis.com", "nitropay", "amazon-adsystem.com", "adnxs.com", "pubmatic.com", "rubiconproject.com", "criteo", "casalemedia.com", "openx.net", "adsrvr.org", "page-kit.io", "3lift.com", "sharethr … [truncated]
+           var pI = iI(1722),
+             rI = iI(1753);
+           const mI = [...pI.b, "googletagservices.com", "adservice.google", "imasdk.googleapis.com", "nitropay", "amazon-adsystem.com", "adnxs.com", "pubmatic.com", "rubiconproject.com", "criteo", "casalemedia.com", "openx.net", "adsrvr.org", "page-kit.io", "assets.bloxd.io", "3l … [truncated]
```

#### 2210. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32022` → after: `L32801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32801) · [Before (L32022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L32022)

```diff
-             uD = /(^|\.)(bloxd\.io|bloxdhop\.io)$/,
+             wI = /^(?!(.+\.)?assets\.bloxd\.io$)(.+\.)?(bloxd\.io|bloxdhop\.io)$/,
```

#### 2211. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32034-L32036` → after: `L32813-L32815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32813-L32815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32813-L32815) · [Before (L32034-L32036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L32034-L32036)

```diff
-             const pD = `.${sD}`,
-               zD = DD => pD.includes(`.${DD}`);
-             return UD.some(zD) || kD.g.some((DD => FD.pathname.includes(DD))) ? "ad" : xD.some(zD) ? "portal" : dD.some(zD) ? "analytics" : "other"
+             const MI = `.${rI}`,
+               uI = II => MI.includes(`.${II}`);
+             return mI.some(uI) || pI.d.some((II => iI.pathname.includes(II))) ? "ad" : EI.some(uI) ? "portal" : gI.some(uI) ? "analytics" : "other"
```

#### 2212. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32040` → after: `L32819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32819) · [Before (L32040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L32040)

```diff
-             return "finished" === DD ? DD : JD.responseEnd <= FD ? "finished" : "started"
+             return "finished" === II ? II : JI.responseEnd <= iI ? "finished" : "started"
```

#### 2213. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32047-L32048` → after: `L32826-L32827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32826-L32827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32826-L32827) · [Before (L32047-L32048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L32047-L32048)

```diff
-             const sD = null !== (FD = DD.split(">").pop()) && void 0 !== FD ? FD : "",
-               UD = sD.startsWith("#") ? "" : null !== (kD = sD.split(".")[0]) && void 0 !== kD ? kD : "";
+             const rI = null !== (iI = II.split(">").pop()) && void 0 !== iI ? iI : "",
+               mI = rI.startsWith("#") ? "" : null !== (pI = rI.split(".")[0]) && void 0 !== pI ? pI : "";
```

#### 2214. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32100` → after: `L32879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32879) · [Before (L32100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L32100)

```diff
-               }(FD, DD + (0, sD.e)(), location.hostname, kD, {
+               }(iI, II + (0, rI.d)(), location.hostname, pI, {
```

#### 2215. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32113` → after: `L32892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32892) · [Before (L32113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L32113)

```diff
-         }, , , , , (DD, JD, FD) => {
+         }, , , , , , (II, JI, iI) => {
```

#### 2216. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32116-L32117` → after: `L32896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32896) · [Before (L32116-L32117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L32116-L32117)

```diff
-             f: () => zD,
-             h: () => pD,
+             i: () => MI,
```

#### 2217. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32119-L32121` → after: `L32898-L32900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32898-L32900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32898-L32900) · [Before (L32119-L32121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L32119-L32121)

```diff
-             m: () => xD,
-             o: () => UD,
-             p: () => dD
+             p: () => EI,
+             r: () => mI,
+             t: () => gI
```

#### 2218. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32148` → after: `L32927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32927) · [Before (L32148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L32148)

```diff
-             return "data:" === JD.protocol ? "data:" : "blob:" === JD.protocol ? `blob:${JD.origin}` : `${JD.protocol}//${JD.host}${JD.pathname}`.slice(0, FD)
+             return "data:" === JI.protocol ? "data:" : "blob:" === JI.protocol ? `blob:${JI.origin}` : `${JI.protocol}//${JI.host}${JI.pathname}`.slice(0, iI)
```

#### 2219. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32153` → after: `L32932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32932) · [Before (L32153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L32153)

```diff
-             return "classic-script" === JD || "module-script" === JD ? dD(DD, FD) : DD.replace(/(\[src=)(.*)(\][^\]]*)$/, ((DD, JD, FD, kD) => `${JD}${function(DD){let JD;try{JD=new URL(DD)}catch{return""}return""===JD.host?"":`
+             return "classic-script" === JI || "module-script" === JI ? gI(II, iI) : II.replace(/(\[src=)(.*)(\][^\]]*)$/, ((II, JI, iI, pI) => `${JI}${function(II){let JI;try{JI=new URL(II)}catch{return""}return""===JI.host?"":`
```

#### 2220. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32156` → after: `L32935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R32935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L32935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/main.js#L32935) · [Before (L32156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/main.js#L32156)

```diff
-                   } //${JD.host}`}(FD)}${kD}`)).slice(0,FD)}function pD(DD){return DD.slice(0,sD)}class zD{constructor(DD,JD){this.client=DD,this.send=JD,this.worst=null,this.longFrameCount=0,this.sent=!0,this.windowWorst=null,this.windowLongFrameCount=0}onEntry(DD){this.windowLo … [truncated]
+                   } //${JI.host}`}(iI)}${pI}`)).slice(0,iI)}function MI(II){return II.slice(0,rI)}class uI{constructor(II,JI){this.client=II,this.send=JI,this.worst=null,this.longFrameCount=0,this.sent=!0,this.windowWorst=null,this.windowLongFrameCount=0}onEntry(II){this.windowLo … [truncated]
```
