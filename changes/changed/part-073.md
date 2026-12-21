# Changed — Bundle Modifications Report (Part 073 / 073)

- **Updated at**: `2026-12-22T01:01 JST`
- **Part**: `73 / 73` (**321** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 072](part-072.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a · continued)

- **File**: `bundles/bloxd.io/main.js` (2360 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 2040. `bundles/bloxd.io/main.js` (Changed code · before: `L29912` → after: `L30032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30032) · [Before (L29912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L29912)

```diff
-             return (0, Ak.B)(kk.translations) && (0, Ak.B)(kk.translationFetchInFlightPromise) ? (kk.translationFetchInFlightPromise = fetch(kk.translationsUrl).then((async Rk => Rk.ok ? Rk.json() : (console.error(`Error fetching translations from ${kk.translationsUrl}`), {}))).c … [truncated]
+             return (0, IE.H)(EE.translations) && (0, IE.H)(EE.translationFetchInFlightPromise) ? (EE.translationFetchInFlightPromise = fetch(EE.translationsUrl).then((async mE => mE.ok ? mE.json() : (console.error(`Error fetching translations from ${EE.translationsUrl}`), {}))).c … [truncated]
```

#### 2041. `bundles/bloxd.io/main.js` (Changed code · before: `L29914` → after: `L30034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30034) · [Before (L29914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L29914)

```diff
-             })), kk.translationFetchInFlightPromise) : null !== (Rk = kk.translationFetchInFlightPromise) && void 0 !== Rk ? Rk : Promise.resolve()
+             })), EE.translationFetchInFlightPromise) : null !== (mE = EE.translationFetchInFlightPromise) && void 0 !== mE ? mE : Promise.resolve()
```

#### 2042. `bundles/bloxd.io/main.js` (Changed code · before: `L29929-L29930` → after: `L30049-L30050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30049-L30050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30049-L30050) · [Before (L29929-L29930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L29929-L29930)

```diff
-             const kk = Uk.i.get().getCurrentLanguageCode();
-             return Hk(Lk[kk].translations ? kk : Uk.e.ENGLISH)
+             const EE = CE.c.get().getCurrentLanguageCode();
+             return sE(eE[EE].translations ? EE : CE.b.ENGLISH)
```

#### 2043. `bundles/bloxd.io/main.js` (Changed code · before: `L29944` → after: `L30064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30064) · [Before (L29944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L29944)

```diff
-               Uk.i.get().getCurrentLanguageCode() === kk && xk(kk)
+               CE.c.get().getCurrentLanguageCode() === EE && KE(EE)
```

#### 2044. `bundles/bloxd.io/main.js` (Changed code · before: `L29950` → after: `L30070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30070) · [Before (L29950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L29950)

```diff
-             (0, rk.useEffect)((() => (null === Zk && (Zk = Xk().code, (0, Uk.k)(Jk), Jk(Uk.i.get().getCurrentLanguageCode())), tk.add(Rk), Rk(Xk()), () => {
+             (0, uE.useEffect)((() => (null === RE && (RE = fE().code, (0, CE.f)(gE), gE(CE.c.get().getCurrentLanguageCode())), BE.add(mE), mE(fE()), () => {
```

#### 2045. `bundles/bloxd.io/main.js` (Changed code · before: `L29960-L29961` → after: `L30080-L30081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30080-L30081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30080-L30081) · [Before (L29960-L29961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L29960-L29961)

```diff
-           kk.exports = JSON.parse('{"savePrompt":{"toastTitle":"Save your progress","toastAction":"Save","popupTitle":"Save your progress","popupBody":"You\'ve played {{minutes}} min. Guest progress is kept only in this browser.","popupBodyNoMinutes":"Guest progress is kept only  … [truncated]
-         }, , , , , , (kk, Rk, jk) => {
+           EE.exports = JSON.parse('{"savePrompt":{"toastTitle":"Save your progress","toastAction":"Save","popupTitle":"Save your progress","popupBody":"You\'ve played {{minutes}} min. Guest progress is kept only in this browser.","popupBodyNoMinutes":"Guest progress is kept only  … [truncated]
+         }, , , , , , , , (EE, mE, XE) => {
```

#### 2046. `bundles/bloxd.io/main.js` (Changed code · before: `L29965-L29974` → after: `L30085-L30094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30085-L30094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30085-L30094) · [Before (L29965-L29974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L29965-L29974)

```diff
-           var rk = jk(1576),
-             Yk = jk(152),
-             Qk = jk(1548),
-             wk = jk(878),
-             Tk = jk(1559),
-             ck = jk(835),
-             yk = jk(1545),
-             Uk = jk(446),
-             Ak = jk(39),
-             Ck = jk(1556);
+           var uE = XE(1575),
+             OE = XE(157),
+             pE = XE(1556),
+             lE = XE(902),
+             UE = XE(1565),
+             DE = XE(848),
+             qE = XE(1549),
+             CE = XE(441),
+             IE = XE(51),
+             cE = XE(1562);
```

#### 2047. `bundles/bloxd.io/main.js` (Changed code · before: `L29981` → after: `L30101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30101) · [Before (L29981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L29981)

```diff
-               "number" === typeof rk && Number.isInteger(rk) && rk >= 1 && rk <= kk ? this.index = rk : (null !== rk && console.warn(`Stored static server ${String(rk)} is not one of 1-${kk}; picking again`), this.index = 1 + Math.floor(jk() * kk), Rk.setItem(Ek, this.index))
+               "number" === typeof uE && Number.isInteger(uE) && uE >= 1 && uE <= EE ? this.index = uE : (null !== uE && console.warn(`Stored static server ${String(uE)} is not one of 1-${EE}; picking again`), this.index = 1 + Math.floor(XE() * EE), mE.setItem(LE, this.index))
```

#### 2048. `bundles/bloxd.io/main.js` (Changed code · before: `L29992` → after: `L30112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30112) · [Before (L29992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L29992)

```diff
-               null !== rk ? console.warn(`Static server ${this.index} failed its check twice (${rk}); static server ${jk} from the next page load`) : this.storage.setItem(Ek, this.index)
+               null !== uE ? console.warn(`Static server ${this.index} failed its check twice (${uE}); static server ${XE} from the next page load`) : this.storage.setItem(LE, this.index)
```

#### 2049. `bundles/bloxd.io/main.js` (Changed code · before: `L29996` → after: `L30116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30116) · [Before (L29996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L29996)

```diff
-             const Rk = await (0, Ck.p)(`${kk}/version`, {
+             const mE = await (0, cE.t)(`${EE}/version`, {
```

#### 2050. `bundles/bloxd.io/main.js` (Changed code · before: `L29999` → after: `L30119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30119) · [Before (L29999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L29999)

```diff
-             return null === Rk ? "no answer" : Rk >= 200 && Rk < 300 ? null : `HTTP ${Rk}`
+             return null === mE ? "no answer" : mE >= 200 && mE < 300 ? null : `HTTP ${mE}`
```

#### 2051. `bundles/bloxd.io/main.js` (Changed code · before: `L30001` → after: `L30121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30121) · [Before (L30001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30001)

```diff
-           var Dk = jk(961);
+           var AE = XE(962);
```

#### 2052. `bundles/bloxd.io/main.js` (Changed code · before: `L30004-L30006` → after: `L30124-L30126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30124-L30126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30124-L30126) · [Before (L30004-L30006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30004-L30006)

```diff
-               this.indexUrl = yk.b.urls.index, this.staticUrl = (() => {
-                 if ((0, Yk.i)()) return "/no-cdn-static";
-                 const kk = new Gk((0, Yk.e)() ? 1 : 8, Ak.k);
+               this.indexUrl = qE.e.urls.index, this.staticUrl = (() => {
+                 if ((0, OE.l)()) return "/no-cdn-static";
+                 const EE = new ME((0, OE.d)() ? 1 : 8, IE.f);
```

#### 2053. `bundles/bloxd.io/main.js` (Changed code · before: `L30008-L30009` → after: `L30128-L30129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30128-L30129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30128-L30129) · [Before (L30008-L30009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30008-L30009)

```diff
-                 let Rk = `https://static${kk.index}.bloxd.io`;
-                 return (0, ck.isThroughDiscordProxy)() ? Rk = `https://${yk.b.discordDomain}/bloxd-static/${kk.index}` : (0, Yk.e)() && (Rk = `https://static${kk.index}.preprod.bloxd.io`), (0, Dk.d)((() => {
+                 let mE = `https://static${EE.index}.bloxd.io`;
+                 return (0, DE.isThroughDiscordProxy)() ? mE = `https://${qE.e.discordDomain}/bloxd-static/${EE.index}` : (0, OE.d)() && (mE = `https://static${EE.index}.preprod.bloxd.io`), (0, AE.g)((() => {
```

#### 2054. `bundles/bloxd.io/main.js` (Changed code · before: `L30012` → after: `L30132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30132) · [Before (L30012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30012)

```diff
-               })(), this.s3Url = yk.b.urls.s3, this.texturePackUrl = (0, ck.isThroughDiscordProxy)() ? `https://${yk.b.discordDomain}/texture-pack` : "https://raw.githubusercontent.com/Bloxdy/texturePacks/main/_json", this.wsUrlPrefix = (0, Yk.i)() ? "ws://" : "wss://"
+               })(), this.s3Url = qE.e.urls.s3, this.texturePackUrl = (0, DE.isThroughDiscordProxy)() ? `https://${qE.e.discordDomain}/texture-pack` : "https://raw.githubusercontent.com/Bloxdy/texturePacks/main/_json", this.wsUrlPrefix = (0, OE.l)() ? "ws://" : "wss://"
```

#### 2055. `bundles/bloxd.io/main.js` (Changed code · before: `L30015` → after: `L30135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30135) · [Before (L30015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30015)

```diff
-               return (0, ck.isThroughDiscordProxy)() ? `https://${yk.b.discordDomain}/social/${kk}` : (0, Tk.db)(kk)
+               return (0, DE.isThroughDiscordProxy)() ? `https://${qE.e.discordDomain}/social/${EE}` : (0, UE.X)(EE)
```

#### 2056. `bundles/bloxd.io/main.js` (Changed code · before: `L30019-L30020` → after: `L30139-L30140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30139-L30140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30139-L30140) · [Before (L30019-L30020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30019-L30020)

```diff
-               const jk = (0, Qk.g)("game", !0);
-               if (null !== jk) return rk.b.value(jk);
+               const XE = (0, pE.e)("game", !0);
+               if (null !== XE) return uE.d.value(XE);
```

#### 2057. `bundles/bloxd.io/main.js` (Changed code · before: `L30023-L30024` → after: `L30143-L30144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30143-L30144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30143-L30144) · [Before (L30023-L30024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30023-L30024)

```diff
-                   if ((0, Yk.i)()) return "game";
-                   const Rk = (0, Uk.X)(kk);
+                   if ((0, OE.l)()) return "game";
+                   const mE = (0, CE.M)(EE);
```

#### 2058. `bundles/bloxd.io/main.js` (Changed code · before: `L30030` → after: `L30150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30150) · [Before (L30030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30030)

```diff
-                   return `game/${rk}/${jk}`
+                   return `game/${uE}/${XE}`
```

#### 2059. `bundles/bloxd.io/main.js` (Changed code · before: `L30032-L30035` → after: `L30152-L30155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30152-L30155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30152-L30155) · [Before (L30032-L30035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30032-L30035)

```diff
-                 if (null === jk) return console.error("Invalid gameServerUrl for Discord client:", kk), rk.b.error("Badly formatted IP. Please report this error on Discord.");
-                 Rk = `wss://${yk.b.discordDomain}/${jk}`
-               } else Rk = `${bk.wsUrlPrefix}${(0,wk.u)(kk)}`;
-               return rk.b.value(Rk)
+                 if (null === XE) return console.error("Invalid gameServerUrl for Discord client:", EE), uE.d.error("Badly formatted IP. Please report this error on Discord.");
+                 mE = `wss://${qE.e.discordDomain}/${XE}`
+               } else mE = `${PE.wsUrlPrefix}${(0,lE.q)(EE)}`;
+               return uE.d.value(mE)
```

#### 2060. `bundles/bloxd.io/main.js` (Changed code · before: `L30043` → after: `L30163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30163) · [Before (L30043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30043)

```diff
-             b: () => Ak
+             e: () => IE
```

#### 2061. `bundles/bloxd.io/main.js` (Changed code · before: `L30045-L30050` → after: `L30165-L30170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30165-L30170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30165-L30170) · [Before (L30045-L30050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30045-L30050)

```diff
-           var rk = jk(460),
-             Yk = jk(933),
-             Qk = jk(429),
-             wk = jk(878),
-             Tk = jk(1548),
-             ck = jk(152);
+           var uE = XE(452),
+             OE = XE(939),
+             pE = XE(426),
+             lE = XE(902),
+             UE = XE(1556),
+             DE = XE(157);
```

#### 2062. `bundles/bloxd.io/main.js` (Changed code · before: `L30052` → after: `L30172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30172) · [Before (L30052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30052)

```diff
-           var Uk = jk(835);
+           var CE = XE(848);
```

#### 2063. `bundles/bloxd.io/main.js` (Changed code · before: `L30055` → after: `L30175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30175) · [Before (L30055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30055)

```diff
-               this.ZA = kk, this.clientEnvironment = void 0, this.discordClientID = void 0, this.discordEmojiId = void 0, this.discordDomain = void 0, this.urls = void 0, this.discordRoutePrefix = ".proxy", this.clientEnvironment = this.getClientEnvironment(), this.discordClientI … [truncated]
+               this.QI = EE, this.clientEnvironment = void 0, this.discordClientID = void 0, this.discordEmojiId = void 0, this.discordDomain = void 0, this.urls = void 0, this.discordRoutePrefix = ".proxy", this.clientEnvironment = this.getClientEnvironment(), this.discordClientI … [truncated]
```

#### 2064. `bundles/bloxd.io/main.js` (Changed code · before: `L30064` → after: `L30184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30184) · [Before (L30064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30064)

```diff
-               return yk ? rk.c.LOCAL : this.ZA.isPreprod ? rk.c.PREPROD : rk.c.PRODUCTION
+               return qE ? uE.d.LOCAL : this.QI.isPreprod ? uE.d.PREPROD : uE.d.PRODUCTION
```

#### 2065. `bundles/bloxd.io/main.js` (Changed code · before: `L30068` → after: `L30188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30188) · [Before (L30068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30068)

```diff
-               if (null !== (kk = this.ZA.client) && void 0 !== kk && kk.throughDiscordProxy) return `https://${this.discordDomain}/index`;
+               if (null !== (EE = this.QI.client) && void 0 !== EE && EE.throughDiscordProxy) return `https://${this.discordDomain}/index`;
```

#### 2066. `bundles/bloxd.io/main.js` (Changed code · before: `L30070-L30071` → after: `L30190-L30191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30190-L30191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30190-L30191) · [Before (L30070-L30071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30070-L30071)

```diff
-               const Rk = (0, Tk.g)("index");
-               return null !== Rk ? Rk : (0, ck.i)() ? `http://${(0,wk.q)()}:${ck.g.indexServerPort}` : this.ZA.urls.productionIndexUrl()
+               const mE = (0, UE.e)("index");
+               return null !== mE ? mE : (0, DE.l)() ? `http://${(0,lE.p)()}:${DE.h.indexServerPort}` : this.QI.urls.productionIndexUrl()
```

#### 2067. `bundles/bloxd.io/main.js` (Changed code · before: `L30075` → after: `L30195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30195) · [Before (L30075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30075)

```diff
-               return null !== (Rk = this.ZA.client) && void 0 !== Rk && Rk.throughDiscordProxy ? `https://${this.discordDomain}/s3` : (yk || null !== (0, Tk.d)()) && Qk.b.useLocalDatabase ? `${kk}/local-s3/bloxdhop` : "https://cdn.bloxd.io"
+               return null !== (mE = this.QI.client) && void 0 !== mE && mE.throughDiscordProxy ? `https://${this.discordDomain}/s3` : (qE || null !== (0, UE.c)()) && pE.b.useLocalDatabase ? `${EE}/local-s3/bloxdhop` : "https://cdn.bloxd.io"
```

#### 2068. `bundles/bloxd.io/main.js` (Changed code · before: `L30091-L30092` → after: `L30211-L30212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30211-L30212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30211-L30212) · [Before (L30091-L30092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30091-L30092)

```diff
-                   console.warn(`The ${kk} environment variable is improperly formatted in production mode. Any Discord integrations will break as a consequence.`)
-                 } else console.warn(`The ${kk} environment variable is missing in production mode. Any Discord integrations will break as a consequence.`);
+                   console.warn(`The ${EE} environment variable is improperly formatted in production mode. Any Discord integrations will break as a consequence.`)
+                 } else console.warn(`The ${EE} environment variable is missing in production mode. Any Discord integrations will break as a consequence.`);
```

#### 2069. `bundles/bloxd.io/main.js` (Changed code · before: `L30095` → after: `L30215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30215) · [Before (L30095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30095)

```diff
-               return this.ZA.isPreprod ? Yk.e.discordPreprodId : Yk.e.discordProductionId
+               return this.QI.isPreprod ? OE.f.discordPreprodId : OE.f.discordProductionId
```

#### 2070. `bundles/bloxd.io/main.js` (Changed code · before: `L30101` → after: `L30221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30221) · [Before (L30101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30101)

```diff
-             isPreprod: (0, ck.e)(),
+             isPreprod: (0, DE.d)(),
```

#### 2071. `bundles/bloxd.io/main.js` (Changed code · before: `L30109` → after: `L30229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30229) · [Before (L30109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30109)

```diff
-         }, , , (kk, Rk, jk) => {
+         }, , , , , , , (EE, mE, XE) => {
```

#### 2072. `bundles/bloxd.io/main.js` (Changed code · before: `L30111-L30112` → after: `L30231-L30232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30231-L30232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30231-L30232) · [Before (L30111-L30112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30111-L30112)

```diff
-             d: () => Yk,
-             g: () => Qk
+             c: () => OE,
+             e: () => pE
```

#### 2073. `bundles/bloxd.io/main.js` (Changed code · before: `L30132` → after: `L30252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30252) · [Before (L30132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30132)

```diff
-             return `${Rk?jk.replace(/^http/,"ws"):jk}${rk}/${kk}`
+             return `${mE?XE.replace(/^http/,"ws"):XE}${uE}/${EE}`
```

#### 2074. `bundles/bloxd.io/main.js` (Changed code · before: `L30134` → after: `L30254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30254) · [Before (L30134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30134)

```diff
-         }, , , , , , , , (kk, Rk, jk) => {
+         }, , , , , , (EE, mE, XE) => {
```

#### 2075. `bundles/bloxd.io/main.js` (Changed code · before: `L30137-L30139` → after: `L30257-L30258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30257-L30258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30257-L30258) · [Before (L30137-L30139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30137-L30139)

```diff
-             f: () => Qk,
-             i: () => yk,
-             m: () => Yk,
+             h: () => pE,
+             j: () => qE,
```

#### 2076. `bundles/bloxd.io/main.js` (Changed code · before: `L30141-L30142` → after: `L30260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30260) · [Before (L30141-L30142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30141-L30142)

```diff
-             p: () => Ak,
-             r: () => Ck,
+             q: () => DE,
```

#### 2077. `bundles/bloxd.io/main.js` (Changed code · before: `L30144` → after: `L30262-L30264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30262-L30264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30262-L30264) · [Before (L30144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30144)

```diff
-             v: () => Tk
+             v: () => cE,
+             x: () => lE,
+             y: () => UE
```

#### 2078. `bundles/bloxd.io/main.js` (Changed code · before: `L30154` → after: `L30274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30274) · [Before (L30154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30154)

```diff
-             const jk = null !== (Rk = null === kk || void 0 === kk ? void 0 : kk.reason) && void 0 !== Rk ? Rk : kk && rk.get(kk);
+             const XE = null !== (mE = null === EE || void 0 === EE ? void 0 : EE.reason) && void 0 !== mE ? mE : EE && uE.get(EE);
```

#### 2079. `bundles/bloxd.io/main.js` (Changed code · before: `L30247-L30251` → after: `L30367-L30371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30367-L30371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30367-L30371) · [Before (L30247-L30251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30247-L30251)

```diff
-             c: () => lk,
-             g: () => Kk,
-             k: () => ek,
-             n: () => Lk,
-             o: () => Dk,
+             b: () => yE,
+             f: () => jE,
+             h: () => rE,
+             l: () => eE,
+             p: () => AE,
```

#### 2080. `bundles/bloxd.io/main.js` (Changed code · before: `L30254-L30256` → after: `L30375-L30378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30375-L30378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30375-L30378) · [Before (L30254-L30256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30254-L30256)

```diff
-             x: () => Nk,
-             B: () => uk,
-             D: () => Pk,
+             u: () => vE,
+             y: () => nE,
+             z: () => GE,
+             C: () => xE,
```

#### 2081. `bundles/bloxd.io/main.js` (Changed code · before: `L30259-L30261` → after: `L30381-L30384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30381-L30384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30381-L30384) · [Before (L30259-L30261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30259-L30261)

```diff
-             L: () => hk,
-             N: () => fk,
-             Q: () => Sk,
+             J: () => bE,
+             M: () => VE,
+             O: () => RE,
+             S: () => QE,
```

#### 2082. `bundles/bloxd.io/main.js` (Changed code · before: `L30263-L30264` → after: `L30386-L30387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30386-L30387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30386-L30387) · [Before (L30263-L30264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30263-L30264)

```diff
-             Y: () => Zk,
-             Z: () => pk,
+             X: () => hE,
+             _: () => zE,
```

#### 2083. `bundles/bloxd.io/main.js` (Changed code · before: `L30268-L30272` → after: `L30392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30392) · [Before (L30268-L30272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30268-L30272)

```diff
-             ib: () => tk,
-             mb: () => Hk,
-             qb: () => zk,
-             tb: () => Xk,
-             xb: () => gk
+             lb: () => kE
```

#### 2084. `bundles/bloxd.io/main.js` (Changed code · before: `L30274-L30276` → after: `L30394-L30396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30394-L30396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30394-L30396) · [Before (L30274-L30276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30274-L30276)

```diff
-           var rk = jk(1568),
-             Yk = jk(152),
-             Qk = jk(776);
+           var uE = XE(1572),
+             OE = XE(157),
+             pE = XE(756);
```

#### 2085. `bundles/bloxd.io/main.js` (Changed code · before: `L30294` → after: `L30414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30414) · [Before (L30294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30294)

```diff
-               return void 0 === Rk ? kk : `[${kk}${Rk}]`
+               return void 0 === mE ? EE : `[${EE}${mE}]`
```

#### 2086. `bundles/bloxd.io/main.js` (Changed code · before: `L30298` → after: `L30418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30418) · [Before (L30298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30298)

```diff
-             Uk = new RegExp(`^[0-9A-Z]?(?:${ck(["anal","ass","bum","butt","cok","coon","cox","crap","cum","fak","hoar","hore","jap","kum","lust","mong","muff","nob","poon","scat","sob","spac","spic","tit"])})$`);
+             CE = new RegExp(`^[0-9A-Z]?(?:${DE(["anal","ass","bum","butt","cok","coon","cox","crap","cum","fak","hoar","hore","jap","kum","lust","mong","muff","nob","poon","scat","sob","spac","spic","tit"])})$`);
```

#### 2087. `bundles/bloxd.io/main.js` (Changed code · before: `L30303-L30305` → after: `L30423-L30425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30423-L30425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30423-L30425) · [Before (L30303-L30305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30303-L30305)

```diff
-           var Ck = jk(878),
-             Ek = jk(1548),
-             Gk = jk(745);
+           var cE = XE(902),
+             LE = XE(1556),
+             ME = XE(728);
```

#### 2088. `bundles/bloxd.io/main.js` (Changed code · before: `L30309` → after: `L30429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30429) · [Before (L30309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30309)

```diff
-             return !(0, Qk.B)(kk) && Date.now() - kk < Lk
+             return !(0, pE.H)(EE) && Date.now() - EE < eE
```

#### 2089. `bundles/bloxd.io/main.js` (Changed code · before: `L30311` → after: `L30431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30431) · [Before (L30311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30311)

```diff
-           const bk = Object.values(Yk.g.socialServerPorts);
+           const PE = Object.values(OE.h.socialServerPorts);
```

#### 2090. `bundles/bloxd.io/main.js` (Changed code · before: `L30318` → after: `L30438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30438) · [Before (L30318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30318)

```diff
-             return (0, Gk.d)(kk) ? dk : Ik
+             return (0, ME.d)(EE) ? TE : JE
```

#### 2091. `bundles/bloxd.io/main.js` (Changed code · before: `L30326-L30327` → after: `L30446-L30447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30446-L30447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30446-L30447) · [Before (L30326-L30327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30326-L30327)

```diff
-             const Rk = Object.keys(Yk.g.socialServerPorts).map((kk => Number(kk)));
-             return Rk[(0, rk.d)(kk, 0, Rk.length)]
+             const mE = Object.keys(OE.h.socialServerPorts).map((EE => Number(EE)));
+             return mE[(0, uE.e)(EE, 0, mE.length)]
```

#### 2092. `bundles/bloxd.io/main.js` (Changed code · before: `L30331-L30332` → after: `L30451-L30452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30451-L30452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30451-L30452) · [Before (L30331-L30332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30331-L30332)

```diff
-             const Rk = (0, Ek.g)(`social${kk}`);
-             return null !== Rk ? Rk : (0, Yk.i)() ? `http://${(0,Ck.q)()}:${Yk.g.socialServerPorts[kk]}` : (0, Yk.e)() ? `https://social${kk}.preprod.bloxd.io` : `https://social${kk}.bloxd.io`
+             const mE = (0, LE.e)(`social${EE}`);
+             return null !== mE ? mE : (0, OE.l)() ? `http://${(0,cE.p)()}:${OE.h.socialServerPorts[EE]}` : (0, OE.d)() ? `https://social${EE}.preprod.bloxd.io` : `https://social${EE}.bloxd.io`
```

#### 2093. `bundles/bloxd.io/main.js` (Changed code · before: `L30336` → after: `L30456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30456) · [Before (L30336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30336)

```diff
-             return `social_updates_${kk}`
+             return `social_updates_${EE}`
```

#### 2094. `bundles/bloxd.io/main.js` (Changed code · before: `L30364` → after: `L30484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30484) · [Before (L30364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30364)

```diff
-             ik = new RegExp(`[?&]${vk}=([0-9a-zA-Z]+)`);
+             FE = new RegExp(`[?&]${xE}=([0-9a-zA-Z]+)`);
```

#### 2095. `bundles/bloxd.io/main.js` (Changed code · before: `L30368` → after: `L30488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30488) · [Before (L30368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30368)

```diff
-             return Rk.length >= Jk && Rk.length <= Nk ? Rk : null
+             return mE.length >= gE && mE.length <= WE ? mE : null
```

#### 2096. `bundles/bloxd.io/main.js` (Changed code · before: `L30373` → after: `L30493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30493) · [Before (L30373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30373)

```diff
-             return Vk(null !== (Rk = null === (jk = ik.exec(kk)) || void 0 === jk ? void 0 : jk[1]) && void 0 !== Rk ? Rk : kk)
+             return wE(null !== (mE = null === (XE = FE.exec(EE)) || void 0 === XE ? void 0 : XE[1]) && void 0 !== mE ? mE : EE)
```

#### 2097. `bundles/bloxd.io/main.js` (Changed code · before: `L30392` → after: `L30512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30512) · [Before (L30392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30392)

```diff
-             if ((0, Qk.B)(kk)) return Rk.push("Party Code is empty"), Rk;
+             if ((0, pE.H)(EE)) return mE.push("Party Code is empty"), mE;
```

#### 2098. `bundles/bloxd.io/main.js` (Changed code · before: `L30395` → after: `L30515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30515) · [Before (L30395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30395)

```diff
-             return Object.keys(Yk.g.socialServerPorts).includes(String(jk)) || Rk.push("First digit of Party Code must be valid Social Server index"), 0 === Rk.length && Ak(kk) && Rk.push(mk), Rk
+             return Object.keys(OE.h.socialServerPorts).includes(String(XE)) || mE.push("First digit of Party Code must be valid Social Server index"), 0 === mE.length && IE(EE) && mE.push(VE), mE
```

#### 2099. `bundles/bloxd.io/main.js` (Changed code · before: `L30400-L30401` → after: `L30520-L30521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30520-L30521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30520-L30521) · [Before (L30400-L30401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30400-L30401)

```diff
-             const jk = Object.keys(Yk.g.socialServerPorts),
-               Qk = (0, rk.d)(kk, 0, Object.keys(Yk.g.socialServerPorts).length),
+             const XE = Object.keys(OE.h.socialServerPorts),
+               pE = (0, uE.e)(EE, 0, Object.keys(OE.h.socialServerPorts).length),
```

#### 2100. `bundles/bloxd.io/main.js` (Changed code · before: `L30404` → after: `L30524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30524) · [Before (L30404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30404)

```diff
-               ck = (0, rk.d)(kk, 0, Tk);
+               DE = (0, uE.e)(EE, 0, UE);
```

#### 2101. `bundles/bloxd.io/main.js` (Changed code · before: `L30406` → after: `L30526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30526) · [Before (L30406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30406)

```diff
-               const kk = `${wk}${((ck+rk)%Tk).toString(36).toUpperCase()}`;
+               const EE = `${lE}${((DE+uE)%UE).toString(36).toUpperCase()}`;
```

#### 2102. `bundles/bloxd.io/main.js` (Changed code · before: `L30409` → after: `L30529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30529) · [Before (L30409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30409)

```diff
-             throw new Error(`Every Party Code with prefix ${wk} is profane`)
+             throw new Error(`Every Party Code with prefix ${lE} is profane`)
```

#### 2103. `bundles/bloxd.io/main.js` (Changed code · before: `L30411` → after: `L30531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30531) · [Before (L30411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30411)

```diff
-         }, , , , , , , , , (kk, Rk, jk) => {
+         }, , , , , , , (EE, mE, XE) => {
```

#### 2104. `bundles/bloxd.io/main.js` (Changed code · before: `L30421` → after: `L30541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30541) · [Before (L30421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30421)

```diff
-             d: () => rk
+             e: () => uE
```

#### 2105. `bundles/bloxd.io/main.js` (Changed code · before: `L30423` → after: `L30543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30543) · [Before (L30423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30423)

```diff
-         }, , , , , , , , (kk, Rk, jk) => {
+         }, , , (EE, mE, XE) => {
```

#### 2106. `bundles/bloxd.io/main.js` (Changed code · before: `L30425` → after: `L30545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30545) · [Before (L30425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30425)

```diff
-             b: () => Yk
+             d: () => OE
```

#### 2107. `bundles/bloxd.io/main.js` (Changed code · before: `L30498` → after: `L30618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30618) · [Before (L30498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30498)

```diff
-         }, , , , , , , (kk, Rk, jk) => {
+         }, , , , , (EE, mE, XE) => {
```

#### 2108. `bundles/bloxd.io/main.js` (Changed code · before: `L30500-L30502` → after: `L30620-L30622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30620-L30622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30620-L30622) · [Before (L30500-L30502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30500-L30502)

```diff
-             e: () => ck,
-             i: () => Ck,
-             k: () => Ek
+             b: () => DE,
+             c: () => cE,
+             f: () => LE
```

#### 2109. `bundles/bloxd.io/main.js` (Changed code · before: `L30504` → after: `L30624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30624) · [Before (L30504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30504)

```diff
-           var rk = jk(37),
+           var uE = XE(42),
```

#### 2110. `bundles/bloxd.io/main.js` (Changed code · before: `L30506-L30508` → after: `L30626-L30628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30626-L30628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30626-L30628) · [Before (L30506-L30508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30506-L30508)

```diff
-             Qk = jk(39),
-             wk = jk(776),
-             Tk = jk(1586);
+             pE = XE(51),
+             lE = XE(756),
+             UE = XE(1588);
```

#### 2111. `bundles/bloxd.io/main.js` (Changed code · before: `L30520-L30521` → after: `L30640-L30641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30640-L30641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30640-L30641) · [Before (L30520-L30521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30520-L30521)

```diff
-                 jk = Qk.k.getItem(Uk);
-               if ((0, wk.B)(jk) || Rk.push(jk), "undefined" !== typeof navigator) {
+                 XE = pE.f.getItem(CE);
+               if ((0, lE.H)(XE) || mE.push(XE), "undefined" !== typeof navigator) {
```

#### 2112. `bundles/bloxd.io/main.js` (Changed code · before: `L30527` → after: `L30647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30647) · [Before (L30527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30527)

```diff
-               const rk = null !== (kk = this.getBestLanguageCodeFromCandidates(Rk)) && void 0 !== kk ? kk : ck.ENGLISH;
+               const uE = null !== (EE = this.getBestLanguageCodeFromCandidates(mE)) && void 0 !== EE ? EE : DE.ENGLISH;
```

#### 2113. `bundles/bloxd.io/main.js` (Changed code · before: `L30535` → after: `L30655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30655) · [Before (L30535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30535)

```diff
-               null !== Rk ? this.setCurrentLanguageCode(Rk) : console.error(`Failed set language: could not infer language from "${kk}"`)
+               null !== mE ? this.setCurrentLanguageCode(mE) : console.error(`Failed set language: could not infer language from "${EE}"`)
```

#### 2114. `bundles/bloxd.io/main.js` (Changed code · before: `L30538` → after: `L30658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30658) · [Before (L30538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30538)

```diff
-               kk !== this.currentLanguageCode && (this.currentLanguageCode = kk, Qk.k.setItem(Uk, kk), "undefined" !== typeof document && (document.documentElement.lang = kk), yk.emit("languageCodeUpdated", kk))
+               EE !== this.currentLanguageCode && (this.currentLanguageCode = EE, pE.f.setItem(CE, EE), "undefined" !== typeof document && (document.documentElement.lang = EE), qE.emit("languageCodeUpdated", EE))
```

#### 2115. `bundles/bloxd.io/main.js` (Changed code · before: `L30565` → after: `L30685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30685) · [Before (L30565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30565)

```diff
-           const qk = [0, 1, 8, 255, "length", "b", 202, 195, "a", 4, "undefined", void 0, 38, "d", "c", 198, 63, 6, "fromCodePoint", 7, 12, "push", 2, 158, 231, "i", 91, "e", "f", 8191, 88, 13, 14, 33554432, 67108864, 3, 77, 22, 171, 201, null, 116, "h", 40, 138, 132, 191, 60];
+           const HE = ["b", 0, 1, 8, "c", "a", 46, 184, 5, "f", 4, 255, "length", 6, "e", "undefined", 91, void 0, "d", 3, 80, 63, "fromCodePoint", 7, 12, "push", 191, "h", 24, 218, 8191, 88, 13, 14, 249, 171, 35, 182, 160, 2, "i", "g", 84];
```

#### 2116. `bundles/bloxd.io/main.js` (Changed code · before: `L30568` → after: `L30688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30688) · [Before (L30568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30568)

```diff
-             return kk[qk[4]] = qk[1], typeof bk !== qk[10] && bk ? (new bk).decode(new Bk(kk[qk[0]])) : typeof Ik !== qk[10] && Ik ? Ik.from(kk[qk[0]]).toString("utf-8") : Sk(kk[qk[0]])
+             return EE[HE[12]] = HE[2], typeof PE !== HE[15] && PE ? (new PE).decode(new oE(EE[HE[1]])) : typeof JE !== HE[15] && JE ? JE.from(EE[HE[1]]).toString("utf-8") : bE(EE[HE[1]])
```

#### 2117. `bundles/bloxd.io/main.js` (Changed code · before: `L30570-L30573` → after: `L30690-L30691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30690-L30691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30690-L30691) · [Before (L30570-L30573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30570-L30573)

```diff
- 
-           function Kk() {}
-           ak(Gk = {}, Lk = ['w=MzY:CC~fy$h9yTPxlZI>c}hOzv6"%$bB<ZIQ^zZ]', "<P=>kQ`},#?l&:,Z[%+Ia", "TM(}Aqgk!,)UvZ.E/fNl%60$O|i", "F<s}~)]WOQ^`<lyE@C.I?9`_.(rrGy^5%%Bp18HYq]V^Z&c#X5qR[Tru", 'wiX}PSII"', "eEVR%4hXdM", "!!MGNn5}fsg", 'Ippl_k"EVi)3o.QgGQF}`j5aBEM_HU_', ">`;G_8{Rmbg> … [truncated]
-             ak(kk[qk[4]] = qk[0], kk[qk[8]] = [function() {
+           jE(ME = {}, eE = ["!kS>]IE`]S`^RGcIr4", "lTA}d0t;g)#IF", "tkbAZV9WX7:PONP9}a2~a[t/k:Q)ouL1#sp7^", "Ia^0;Z)WJT1_Sph", "<7)Y0<Q*h=", '<ZCnK+(_yxjofZ*V&2K{"Z6>"GwdGnq9#|Onak<FL)sU.QE$YHn7tV4', 'cB%M~oGG$8"{gpC;.$C', 'N?/6*Zf"S1/{~GP&I2*t=ZSWV1E9*dO', 'Gu"Ap:m.q1B}_Rq9X|w6a … [truncated]
+             jE(EE[HE[12]] = HE[1], EE[HE[0]] = [function() {
```

#### 2118. `bundles/bloxd.io/main.js` (Changed code · before: `L30581` → after: `L30699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30699) · [Before (L30581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30581)

```diff
-             }], kk[qk[5]] = qk[11], kk[-qk[6]] = []);
+             }], EE[HE[2]] = HE[17], EE[-HE[13]] = []);
```

#### 2119. `bundles/bloxd.io/main.js` (Changed code · before: `L30583` → after: `L30701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30701) · [Before (L30583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30583)

```diff
-               ak(kk[qk[5]] = Object, kk[-qk[6]][qk[21]]("".__proto__.constructor.name))
+               jE(EE[HE[2]] = Object, EE[-HE[13]][HE[25]]("".__proto__.constructor.name))
```

#### 2120. `bundles/bloxd.io/main.js` (Changed code · before: `L30585-L30588` → after: `L30703-L30706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30703-L30706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30703-L30706) · [Before (L30585-L30588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30585-L30588)

```diff
-             kk: for (kk[-qk[7]] = qk[0]; kk[-qk[7]] < kk[qk[8]][qk[4]]; kk[-qk[7]]++) try {
-               for (kk[qk[5]] = kk[qk[8]][kk[-qk[7]]](), kk[qk[9]] = qk[0]; kk[qk[9]] < kk[-qk[6]][qk[4]]; kk[qk[9]]++)
-                 if (typeof kk[qk[5]][kk[-qk[6]][kk[qk[9]]]] === qk[10]) continue kk;
-               return kk[qk[5]]
+             EE: for (EE[HE[14]] = HE[1]; EE[HE[14]] < EE[HE[0]][HE[12]]; EE[HE[14]]++) try {
+               for (EE[HE[2]] = EE[HE[0]][EE[HE[14]]](), EE[HE[9]] = HE[1]; EE[HE[9]] < EE[-HE[13]][HE[12]]; EE[HE[9]]++)
+                 if (typeof EE[HE[2]][EE[-HE[13]][EE[HE[9]]]] === HE[15]) continue EE;
+               return EE[HE[2]]
```

#### 2121. `bundles/bloxd.io/main.js` (Changed code · before: `L30590-L30592` → after: `L30708-L30710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30708-L30710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30708-L30710) · [Before (L30590-L30592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30590-L30592)

```diff
-             return kk[qk[5]] || this
-           }() || {}, bk = Dk.TextDecoder, Bk = Dk.Uint8Array, Ik = Dk.GA, dk = Dk.String || String, lk = Dk.Array || Array, Sk = function(...kk) {
-             return ak(kk[qk[4]] = qk[0], kk[qk[8]] = new lk(128), kk[qk[5]] = dk[qk[18]] || dk.fromCharCode, kk[-qk[12]] = []),
+             return EE[HE[2]] || this
+           }() || {}, PE = AE.TextDecoder, oE = AE.Uint8Array, JE = AE.qI, TE = AE.String || String, yE = AE.Array || Array, bE = function(...EE) {
+             return jE(EE[HE[12]] = HE[1], EE[HE[16]] = new yE(128), EE[HE[4]] = TE[HE[22]] || TE.fromCharCode, EE[HE[18]] = []),
```

#### 2122. `bundles/bloxd.io/main.js` (Changed code · before: `L30594-L30595` → after: `L30712-L30713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30712-L30713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30712-L30713) · [Before (L30594-L30595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30594-L30595)

```diff
-                 for (ak(Rk[qk[4]] = qk[1], Rk[-qk[15]] = qk[11], Rk[qk[5]] = qk[11], Rk[qk[14]] = Rk[qk[0]][qk[4]], kk[-qk[12]][qk[4]] = qk[0]), Rk[qk[13]] = qk[0]; Rk[qk[13]] < Rk[qk[14]];) ak(Rk[qk[5]] = Rk[qk[0]][Rk[qk[13]]++], Rk[qk[5]] <= 127 ? Rk[-qk[15]] = Rk[qk[5]] : Rk[q … [truncated]
-                 return kk[-qk[12]].join("")
+                 for (jE(mE[HE[12]] = HE[2], mE[HE[2]] = HE[17], mE[-HE[20]] = HE[17], mE[HE[19]] = mE[HE[1]][HE[12]], EE[HE[18]][HE[12]] = HE[1]), mE[HE[10]] = HE[1]; mE[HE[10]] < mE[HE[19]];) jE(mE[-HE[20]] = mE[HE[1]][mE[HE[10]]++], mE[-HE[20]] <= 127 ? mE[HE[2]] = mE[-HE[20]]  … [truncated]
+                 return EE[HE[18]].join("")
```

#### 2123. `bundles/bloxd.io/main.js` (Changed code · before: `L30599-L30604` → after: `L30717-L30720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30717-L30720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30717-L30720) · [Before (L30599-L30604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30599-L30604)

```diff
-             function pk(kk) {
-               var Rk, jk, rk, Yk, Qk, wk, Tk;
-               for (ak(Rk = "" + (kk || ""), jk = Rk.length, rk = [], Yk = qk[0], Qk = qk[0], wk = -qk[1]), Tk = qk[0]; Tk < jk; Tk++) {
-                 var ck = '@NOTQDgknLGpfCWi=j]IR$^8h.YSrHc&P}9?_{m<#uvtbl|qB2":z`X+UJ~>(ZV;dy0AKw,56aM4%*e7!xE31[/os)F'.indexOf(Rk[Tk]);
-                 if (ck !== -qk[1])
-                   if (wk < qk[0]) wk = ck;
+             function zE(...EE) {
+               for (jE(EE[HE[12]] = HE[2], EE[HE[2]] = 'b08_FG:|!M@[JR79S#.<>ay`ZH652/uz%4OI=rjvK1}(V?)dN;^*c3X]ft$D{kx"Bo,Wp~T+w&sigCUPQYmLelAnEhq', EE[HE[39]] = "" + (EE[HE[1]] || ""), EE[HE[4]] = EE[HE[39]].length, EE[HE[10]] = [], EE[HE[14]] = HE[1], EE[HE[13]] = HE[1], EE[HE[ … [truncated]
+                 if (EE[HE[40]] = EE[HE[2]].indexOf(EE[HE[39]][EE[HE[27]]]), EE[HE[40]] !== -HE[2])
+                   if (EE[HE[41]] < HE[1]) EE[HE[41]] = EE[HE[40]];
```

#### 2124. `bundles/bloxd.io/main.js` (Changed code · before: `L30606` → after: `L30722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30722) · [Before (L30606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30606)

```diff
-                     ak(wk += ck * qk[26], Yk |= wk << Qk, Qk += (wk & qk[29]) > qk[30] ? qk[31] : qk[32]);
+                     jE(EE[HE[41]] += EE[HE[40]] * HE[16], EE[HE[14]] |= EE[HE[41]] << EE[HE[13]], EE[HE[13]] += (EE[HE[41]] & HE[30]) > HE[31] ? HE[32] : HE[33]);
```

#### 2125. `bundles/bloxd.io/main.js` (Changed code · before: `L30608-L30613` → after: `L30724-L30727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30724-L30727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30724-L30727) · [Before (L30608-L30613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30608-L30613)

```diff
-                       ak(rk.push(Yk & qk[3]), Yk >>= qk[2], Qk -= qk[2])
-                     } while (Qk > qk[19]);
-                     wk = -qk[1]
-                   }
-               }
-               return wk > -qk[1] && rk.push((Yk | wk << Qk) & qk[3]), nk(rk)
+                       jE(EE[HE[10]].push(EE[HE[14]] & HE[11]), EE[HE[14]] >>= HE[3], EE[HE[13]] -= HE[3])
+                     } while (EE[HE[13]] > HE[23]);
+                     EE[HE[41]] = -HE[2]
+                   } return EE[HE[41]] > -HE[2] && EE[HE[10]].push((EE[HE[14]] | EE[HE[41]] << EE[HE[13]]) & HE[11]), hE(EE[HE[10]])
```

#### 2126. `bundles/bloxd.io/main.js` (Changed code · before: `L30617` → after: `L30731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30731) · [Before (L30617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30617)

```diff
-               return kk[qk[4]] = qk[1], typeof Gk[kk[qk[0]]] === qk[10] ? Gk[kk[qk[0]]] = pk(Lk[kk[qk[0]]]) : Gk[kk[qk[0]]]
+               return EE[HE[12]] = HE[2], typeof ME[EE[HE[1]]] === HE[15] ? ME[EE[HE[1]]] = zE(eE[EE[HE[1]]]) : ME[EE[HE[1]]]
```

#### 2127. `bundles/bloxd.io/main.js` (Changed code · before: `L30619-L30644` → after: `L30733-L30735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30733-L30735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30733-L30735) · [Before (L30619-L30644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30619-L30644)

```diff
- 
-             function Fk(...kk) {
-               var Rk;
-               ak(kk[qk[4]] = qk[0], Rk = function(kk) {
-                 ak(this.capacity = kk, this.length = qk[0], this.map = {}, this.head = qk[40], this.tail = qk[40])
-               }, Rk.prototype.get = function(...kk) {
-                 var Rk;
-                 return ak(kk[qk[4]] = qk[1], Rk = this.map[kk[qk[0]]]), Rk ? (this.remove(Rk), this.insert(Rk.key, Rk.val), Rk.val) : -qk[1]
-               }, Rk.prototype.put = function(kk, Rk) {
-                 this.map[kk] ? (this.remove(this.map[kk]), this.insert(kk, Rk)) : this.length === this.capacity ? (this.remove(this.head), this.insert(kk, Rk)) : (this.insert(kk, Rk), this.length++)
-               }, Rk.prototype.remove = function(...kk) {
-                 ak(kk[qk[4]] = qk[1], kk[qk[1]] = kk[qk[0]].prev, kk[qk[22]] = kk[qk[0]].next), kk[qk[22]] && (kk[qk[22]].prev = kk[qk[1]]), kk[qk[1]] && (kk[qk[1]].next = kk[qk[22]]), this.head === kk[qk[0]] && (this.head = kk[qk[22]]), this.tail === kk[qk[0]] && (this.tail = kk … [truncated]
-               }, Rk.prototype.insert = function(...kk) {
-                 ak(kk[qk[4]] = qk[22], kk[qk[8]] = new List(kk[qk[0]], kk[qk[1]]), this.tail ? (this.tail.next = kk[qk[8]], kk[qk[8]].prev = this.tail, this.tail = kk[qk[8]]) : (this.tail = kk[qk[8]], this.head = kk[qk[8]]), this.map[kk[qk[0]]] = kk[qk[8]])
-               }, console.log(Rk))
-             }
- ... (10 more removed lines; see GitHub link above)
+             const SE = window[QE(HE[42])];
+             window[QE(HE[42])] = function() {
+               return (0, pE.n)() && (0, UE.j)(), SE(...arguments)
```

#### 2128. `bundles/bloxd.io/main.js` (Changed code · before: `L30651` → after: `L30742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30742) · [Before (L30651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30651)

```diff
-         }, , , (kk, Rk, jk) => {
+         }, , , , , , , , (EE, mE, XE) => {
```

#### 2129. `bundles/bloxd.io/main.js` (Changed code · before: `L30654-L30656` → after: `L30745-L30747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30745-L30747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30745-L30747) · [Before (L30654-L30656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30654-L30656)

```diff
-             e: () => Qk,
-             h: () => rk,
-             i: () => Yk
+             d: () => pE,
+             g: () => uE,
+             j: () => OE
```

#### 2130. `bundles/bloxd.io/main.js` (Changed code · before: `L30659` → after: `L30750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30750) · [Before (L30659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30659)

```diff
-             const Ck = [0, 1, 8, 255, "length", 239, 2, 3, 158, 4, "undefined", void 0, "c", 124, 63, 6, "fromCodePoint", 7, 12, "push", 191, 9, 91, 5, "f", 8191, 88, 13, 14, 196, 177, "i", "a", 143, 202, "e", 174, 55, 127, 128, "g", 29, "d", 200, "b", 228, 93, 242, 99, 213, 182, … [truncated]
+             const cE = [1, 2, 0, "h", 239, 248, "g", 58, 6, 144, 8, 255, "length", 100, "d", 118, 25, "undefined", void 0, 198, 39, "c", "b", "a", 63, "fromCodePoint", 7, 12, "push", 40, 3, 85, 5, "k", 9, 10, 46, 187, 91, 178, "f", 8191, 88, 13, 14, 60, 221, "i", "e", 4, 169, nul … [truncated]
```

#### 2131. `bundles/bloxd.io/main.js` (Changed code · before: `L30662-L30667` → after: `L30753-L30756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30753-L30756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30753-L30756) · [Before (L30662-L30667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30662-L30667)

```diff
-               return jk[Ck[4]] = Ck[1], typeof kk[jk[Ck[0]]] === Ck[10] ? kk[jk[Ck[0]]] = function(kk) {
-                 var Rk, jk, rk, Yk, Qk, wk, Tk;
-                 for (Bk(Rk = "" + (kk || ""), jk = Rk.length, rk = [], Yk = Ck[0], Qk = Ck[0], wk = -Ck[1]), Tk = Ck[0]; Tk < jk; Tk++) {
-                   var ck = 'zfA%ol$)jF^UerK1:Q#S&kbwYs(@g6h|B"{PT>pO`CnZ[JN2xD,yI~LVWG*vu<]95a8R?.c=im!;7tX3+E40}/_HqdM'.indexOf(Rk[Tk]);
-                   if (ck !== -Ck[1])
-                     if (wk < Ck[0]) wk = ck;
+               return XE[cE[12]] = cE[0], typeof EE[XE[cE[2]]] === cE[17] ? EE[XE[cE[2]]] = function(...EE) {
+                 for (oE(EE[cE[12]] = cE[0], EE[cE[0]] = ']HThVYDGmJ)CraKgjXB1Ec{_e+[Zu4q/(,QNLd>p}Af7vz`R8Uk#@0n;&=t"M$59~2S<^:3sIW*P.6w!oF?O%byxl|i', EE[cE[1]] = "" + (EE[cE[2]] || ""), EE[cE[4]] = EE[cE[1]].length, EE[-cE[9]] = [], EE[cE[7]] = cE[2], EE[cE[8]] = cE[2], EE[cE[6] … [truncated]
+                   if (EE[-cE[5]] = EE[cE[0]].indexOf(EE[cE[1]][EE[cE[3]]]), EE[-cE[5]] !== -cE[0])
+                     if (EE[cE[6]] < cE[2]) EE[cE[6]] = EE[-cE[5]];
```

#### 2132. `bundles/bloxd.io/main.js` (Changed code · before: `L30669` → after: `L30758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30758) · [Before (L30669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30669)

```diff
-                       Bk(wk += ck * Ck[22], Yk |= wk << Qk, Qk += (wk & Ck[25]) > Ck[26] ? Ck[27] : Ck[28]);
+                       oE(EE[cE[6]] += EE[-cE[5]] * cE[38], EE[cE[7]] |= EE[cE[6]] << EE[cE[8]], EE[cE[8]] += (EE[cE[6]] & cE[41]) > cE[42] ? cE[43] : cE[44]);
```

#### 2133. `bundles/bloxd.io/main.js` (Changed code · before: `L30671-L30677` → after: `L30760-L30764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30760-L30764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30760-L30764) · [Before (L30671-L30677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30671-L30677)

```diff
-                         Bk(rk.push(Yk & Ck[3]), Yk >>= Ck[2], Qk -= Ck[2])
-                       } while (Qk > Ck[17]);
-                       wk = -Ck[1]
-                     }
-                 }
-                 return wk > -Ck[1] && rk.push((Yk | wk << Qk) & Ck[3]), Gk(rk)
-               }(Rk[jk[Ck[0]]]) : kk[jk[Ck[0]]]
+                         oE(EE[-cE[9]].push(EE[cE[7]] & cE[11]), EE[cE[7]] >>= cE[10], EE[cE[8]] -= cE[10])
+                       } while (EE[cE[8]] > cE[26]);
+                       EE[cE[6]] = -cE[0]
+                     } return EE[cE[6]] > -cE[0] && EE[-cE[9]].push((EE[cE[7]] | EE[cE[6]] << EE[cE[8]]) & cE[11]), ME(EE[-cE[9]])
+               }(mE[XE[cE[2]]]) : EE[XE[cE[2]]]
```

#### 2134. `bundles/bloxd.io/main.js` (Changed code · before: `L30681` → after: `L30768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30768) · [Before (L30681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30681)

```diff
-               return kk[Ck[4]] = Ck[1], typeof wk !== Ck[10] && wk ? (new wk).decode(new Tk(kk[Ck[0]])) : typeof ck !== Ck[10] && ck ? ck.from(kk[Ck[0]]).toString("utf-8") : Ak(kk[Ck[0]])
+               return EE[cE[12]] = cE[0], typeof lE !== cE[17] && lE ? (new lE).decode(new UE(EE[cE[2]])) : typeof DE !== cE[17] && DE ? DE.from(EE[cE[2]]).toString("utf-8") : IE(EE[cE[2]])
```

#### 2135. `bundles/bloxd.io/main.js` (Changed code · before: `L30685-L30686` → after: `L30772-L30773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30772-L30773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30772-L30773) · [Before (L30685-L30686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30685-L30686)

```diff
-             Bk(kk = {}, Rk = ["taBF4TL!uj", 'O(?t|L[`Y*6*dYd:Lx)";0Hf"Le@2K*C', '>Q9D}7xIs&^&SAh6/%xL[<4!b*nPgv"TyGI~Gcq`]jxm}2%h}J~I10eA&F', "y%FL)~P651L)liOpV`?,+Iz", "sash`9q`?F.s.u`SJ=h)9~Fr&Gl3NsAZ((,yu~jj[Q&*Ns/{T$%", "EJu)1=S.e]o4#<3OAZ>|.xP2w58cXKdgkN*yr!I#oFNI3A", "@Zd$. … [truncated]
-               Bk(kk[Ck[4]] = Ck[0], kk[-Ck[8]] = [function() {
+             oE(EE = {}, mE = ["^DXD$Q8tU9x32Uy{", '/gmwA$zR`cK_i:bu6+~Dr:rLC"VIkKA/Rr<6S5Iy#J]I8"D', "o3p.&3,NPCzS`$Le`/.4y,Na#=UcVhOA,dM0KL+A_Ed", "%Wjq8&Qr8gnStFD", '/^}W}UX4t2|LGk@Q>Dn@,"Ra31', "#dD/!;,4Ursg0j;A`swuO=}}KS$HsKaEbz_J", "#z3;2I:Pg9LubL5Xsd3uB", "A=s.OOjLp~F`cIB}K … [truncated]
+               oE(EE[cE[12]] = cE[2], EE[-cE[15]] = [function() {
```

#### 2136. `bundles/bloxd.io/main.js` (Changed code · before: `L30694` → after: `L30781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30781) · [Before (L30694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30694)

```diff
-               }], kk[Ck[5]] = Ck[11], kk[Ck[6]] = []);
+               }], EE[cE[13]] = cE[18], EE[cE[1]] = []);
```

#### 2137. `bundles/bloxd.io/main.js` (Changed code · before: `L30696` → after: `L30783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30783) · [Before (L30696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30696)

```diff
-                 Bk(kk[Ck[5]] = Object, kk[Ck[6]][Ck[19]]("".__proto__.constructor.name))
+                 oE(EE[cE[13]] = Object, EE[cE[1]][cE[28]]("".__proto__.constructor.name))
```

#### 2138. `bundles/bloxd.io/main.js` (Changed code · before: `L30698-L30701` → after: `L30785-L30788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30785-L30788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30785-L30788) · [Before (L30698-L30701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30698-L30701)

```diff
-               kk: for (kk[Ck[7]] = Ck[0]; kk[Ck[7]] < kk[-Ck[8]][Ck[4]]; kk[Ck[7]]++) try {
-                 for (kk[Ck[5]] = kk[-Ck[8]][kk[Ck[7]]](), kk[Ck[9]] = Ck[0]; kk[Ck[9]] < kk[Ck[6]][Ck[4]]; kk[Ck[9]]++)
-                   if (typeof kk[Ck[5]][kk[Ck[6]][kk[Ck[9]]]] === Ck[10]) continue kk;
-                 return kk[Ck[5]]
+               EE: for (EE[cE[14]] = cE[2]; EE[cE[14]] < EE[-cE[15]][cE[12]]; EE[cE[14]]++) try {
+                 for (EE[cE[13]] = EE[-cE[15]][EE[cE[14]]](), EE[-cE[16]] = cE[2]; EE[-cE[16]] < EE[cE[1]][cE[12]]; EE[-cE[16]]++)
+                   if (typeof EE[cE[13]][EE[cE[1]][EE[-cE[16]]]] === cE[17]) continue EE;
+                 return EE[cE[13]]
```

#### 2139. `bundles/bloxd.io/main.js` (Changed code · before: `L30703-L30705` → after: `L30790-L30792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30790-L30792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30790-L30792) · [Before (L30703-L30705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30703-L30705)

```diff
-               return kk[Ck[5]] || this
-             }() || {}, wk = jk.TextDecoder, Tk = jk.Uint8Array, ck = jk.GA, yk = jk.String || String, Uk = jk.Array || Array, Ak = function(...kk) {
-               return Bk(kk[Ck[4]] = Ck[0], kk[Ck[20]] = new Uk(Ck[39]), kk[Ck[1]] = yk[Ck[16]] || yk.fromCharCode, kk[Ck[12]] = []),
+               return EE[cE[13]] || this
+             }() || {}, lE = XE.TextDecoder, UE = XE.Uint8Array, DE = XE.qI, qE = XE.String || String, CE = XE.Array || Array, IE = function(...EE) {
+               return oE(EE[cE[12]] = cE[2], EE[-cE[29]] = new CE(cE[65]), EE[cE[0]] = qE[cE[25]] || qE.fromCharCode, EE[cE[19]] = []),
```

#### 2140. `bundles/bloxd.io/main.js` (Changed code · before: `L30707-L30708` → after: `L30794-L30795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30794-L30795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30794-L30795) · [Before (L30707-L30708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30707-L30708)

```diff
-                   for (Bk(Rk[Ck[4]] = Ck[1], Rk[Ck[1]] = Ck[11], Rk[Ck[6]] = Ck[11], Rk[Ck[12]] = Rk[Ck[0]][Ck[4]], kk[Ck[12]][Ck[4]] = Ck[0]), Rk[Ck[13]] = Ck[0]; Rk[Ck[13]] < Rk[Ck[12]];) Bk(Rk[Ck[6]] = Rk[Ck[0]][Rk[Ck[13]]++], Rk[Ck[6]] <= Ck[38] ? Rk[Ck[1]] = Rk[Ck[6]] : Rk[C … [truncated]
-                   return kk[Ck[12]].join("")
+                   for (oE(mE[cE[12]] = cE[0], mE[cE[23]] = cE[18], mE[cE[22]] = cE[18], mE[cE[21]] = mE[cE[2]][cE[12]], EE[cE[19]][cE[12]] = cE[2]), mE[cE[20]] = cE[2]; mE[cE[20]] < mE[cE[21]];) oE(mE[cE[22]] = mE[cE[2]][mE[cE[20]]++], mE[cE[22]] <= cE[64] ? mE[cE[23]] = mE[cE[22 … [truncated]
+                   return EE[cE[19]].join("")
```

#### 2141. `bundles/bloxd.io/main.js` (Changed code · before: `L30710-L30733` → after: `L30797-L30813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30797-L30813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30797-L30813) · [Before (L30710-L30733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30710-L30733)

```diff
-             }());
-             let Dk = Ck[51];
-             rk = (...jk) => (jk[Ck[4]] = Ck[0], function(...jk) {
-               return jk[Ck[4]] = Ck[1], typeof kk[jk[Ck[0]]] === Ck[10] ? kk[jk[Ck[0]]] = function(...kk) {
-                 for (Bk(kk[Ck[4]] = Ck[1], kk[Ck[32]] = 'zPcoWVthGsHmkjKu<dfgA"^(l~y8@%9+&RINq1$F}!*TY/].>UBvCD46rL|,M5w?O7i_Q;3Xx0SEnJ{e`Z2):ab#=p[', kk[Ck[6]] = "" + (kk[Ck[0]] || ""), kk[Ck[12]] = kk[Ck[6]].length, kk[Ck[37]] = [], kk[Ck[35]] = Ck[0], kk[-Ck[36]] = Ck[0], kk[C … [truncated]
-                   if (kk[Ck[33]] = kk[Ck[32]].indexOf(kk[Ck[6]][kk[Ck[2]]]), kk[Ck[33]] !== -Ck[1])
-                     if (kk[Ck[34]] < Ck[0]) kk[Ck[34]] = kk[Ck[33]];
-                     else {
-                       Bk(kk[Ck[34]] += kk[Ck[33]] * Ck[22], kk[Ck[35]] |= kk[Ck[34]] << kk[-Ck[36]], kk[-Ck[36]] += (kk[Ck[34]] & Ck[25]) > Ck[26] ? Ck[27] : Ck[28]);
-                       do {
-                         Bk(kk[Ck[37]].push(kk[Ck[35]] & Ck[3]), kk[Ck[35]] >>= Ck[2], kk[-Ck[36]] -= Ck[2])
-                       } while (kk[-Ck[36]] > Ck[17]);
-                       kk[Ck[34]] = -Ck[1]
-                     } return kk[Ck[34]] > -Ck[1] && kk[Ck[37]].push((kk[Ck[35]] | kk[Ck[34]] << kk[-Ck[36]]) & Ck[3]), Gk(kk[Ck[37]])
-               }(Rk[jk[Ck[0]]]) : kk[jk[Ck[0]]]
-             }(126) + "D" in Lk && function(...kk) {
- ... (8 more removed lines; see GitHub link above)
+             }()), LE(cE[78]) + cE[23] in eE && function(...EE) {
+               oE(EE[cE[12]] = cE[2], EE[cE[23]] = function(...EE) {
+                 if (oE(EE[cE[12]] = cE[0], EE[cE[23]] = EE[cE[2]].length), EE[cE[23]] < cE[1]) return cE[2];
+                 if (oE(EE[cE[1]] = Math.max(...EE[cE[2]]), EE[cE[30]] = Math.min(...EE[cE[2]])), EE[cE[1]] === EE[cE[30]]) return cE[2];
+                 for (oE(EE[cE[14]] = Array(EE[cE[23]] - cE[0]).fill(Number.MAX_SAFE_INTEGER), EE[cE[32]] = Array(EE[cE[23]] - cE[0]).fill(Number.MIN_SAFE_INTEGER), EE[cE[8]] = Math.ceil((EE[cE[1]] - EE[cE[30]]) / (EE[cE[23]] - cE[0])), EE[-cE[31]] = cE[2]), EE[cE[10]] = cE[2]; EE … [truncated]
+                 for (oE(EE[cE[34]] = Number.MIN_SAFE_INTEGER, EE[cE[35]] = EE[cE[30]]), EE[cE[33]] = cE[2]; EE[cE[33]] < EE[cE[23]] - cE[0]; EE[cE[33]]++) EE[cE[14]][EE[cE[33]]] === Number.MAX_SAFE_INTEGER && EE[cE[32]][EE[cE[33]]] === Number.MIN_SAFE_INTEGER || oE(EE[cE[34]] = M … [truncated]
+                 return EE[cE[34]] = Math.max(EE[cE[34]], EE[cE[1]] - EE[cE[35]]), EE[cE[34]]
+               }, console.log(EE[cE[23]]))
+             }();
+             let AE = cE[55];
+             uE = () => AE;
+             const PE = globalThis[LE(116)];
+             if (oE(pE = (...XE) => (XE[cE[12]] = cE[2], function(XE) {
+                 return typeof EE[XE] === cE[17] ? EE[XE] = function(...EE) {
+                   for (oE(EE[cE[12]] = cE[0], EE[cE[46]] = 'NOVfAgkLCbdBMmEaws8$(0Z2.?RQ`[r{lJGT/:WtPhpc7nYFUHIix^]!>1eKD5S_Xqj,*yz;}vu3&"6~9@=4+)<%#o|', EE[cE[1]] = "" + (EE[cE[2]] || ""), EE[cE[21]] = EE[cE[1]].length, EE[cE[49]] = [], EE[cE[48]] = cE[2], EE[cE[40]] = cE[2], EE … [truncated]
+                     if (EE[cE[47]] = EE[cE[46]].indexOf(EE[cE[1]][EE[cE[10]]]), EE[cE[47]] !== -cE[0])
+ ... (1 more added lines; see GitHub link above)
```

#### 2142. `bundles/bloxd.io/main.js` (Changed code · before: `L30735` → after: `L30815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30815) · [Before (L30735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30735)

```diff
-                         Bk(kk[Ck[48]] += kk[Ck[21]] * Ck[22], kk[Ck[23]] |= kk[Ck[48]] << kk[Ck[49]], kk[Ck[49]] += (kk[Ck[48]] & Ck[25]) > Ck[26] ? Ck[27] : Ck[28]);
+                         oE(EE[cE[26]] += EE[cE[47]] * cE[38], EE[cE[48]] |= EE[cE[26]] << EE[cE[40]], EE[cE[40]] += (EE[cE[26]] & cE[41]) > cE[42] ? cE[43] : cE[44]);
```

#### 2143. `bundles/bloxd.io/main.js` (Changed code · before: `L30737-L30746` → after: `L30817-L30827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30817-L30827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30817-L30827) · [Before (L30737-L30746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30737-L30746)

```diff
-                           Bk(kk[Ck[9]].push(kk[Ck[23]] & Ck[3]), kk[Ck[23]] >>= Ck[2], kk[Ck[49]] -= Ck[2])
-                         } while (kk[Ck[49]] > Ck[17]);
-                         kk[Ck[48]] = -Ck[1]
-                       } return kk[Ck[48]] > -Ck[1] && kk[Ck[9]].push((kk[Ck[23]] | kk[Ck[48]] << kk[Ck[49]]) & Ck[3]), Gk(kk[Ck[9]])
-                 }
- 
-                 function Yk(...jk) {
-                   return jk[Ck[4]] = Ck[1], typeof kk[jk[Ck[0]]] === Ck[10] ? kk[jk[Ck[0]]] = rk(Rk[jk[Ck[0]]]) : kk[jk[Ck[0]]]
-                 }
-                 jk[Ck[4]] = Ck[0], Bk(jk[Ck[32]] = Yk(138) + Yk(139) + Yk(140) + Yk(141) + Yk(142) + Yk(Ck[33]) + "om", jk[Ck[1]] = Yk(144) + Yk(145) + Yk(146) + Yk(147) + Yk(148) + Yk(149) + Yk(150), jk[-Ck[50]] = Yk(151) + Yk(152) + Yk(153) + Yk(154), jk[Ck[32]].match(jk[Ck[1]] … [truncated]
+                           oE(EE[cE[49]].push(EE[cE[48]] & cE[11]), EE[cE[48]] >>= cE[10], EE[cE[40]] -= cE[10])
+                         } while (EE[cE[40]] > cE[26]);
+                         EE[cE[26]] = -cE[0]
+                       } return EE[cE[26]] > -cE[0] && EE[cE[49]].push((EE[cE[48]] | EE[cE[26]] << EE[cE[40]]) & cE[11]), ME(EE[cE[49]])
+                 }(mE[XE]) : EE[XE]
+               }(117) + "t" in eE && function(...EE) {
+                 function mE() {}
+                 EE[cE[12]] = cE[2], oE(EE[-cE[54]] = function(...EE) {
+                   for (oE(EE[cE[12]] = cE[1], EE[-cE[53]] = cE[2], EE[-cE[52]] = cE[2], EE[cE[49]] = new mE(cE[2]), EE[cE[39]] = EE[cE[49]], EE[cE[50]] = EE[cE[2]], EE[cE[26]] = EE[cE[0]]); EE[cE[50]] !== cE[51] || EE[cE[26]] !== cE[51];) oE(EE[-cE[52]] = (EE[cE[50]] ? EE[cE[50]] … [truncated]
+                   return EE[-cE[53]] && (EE[cE[39]].next = new mE(EE[-cE[53]])), EE[cE[49]].next
+                 }, console.log(EE[-cE[54]]))
```

#### 2144. `bundles/bloxd.io/main.js` (Changed code · before: `L30748-L30749` → after: `L30829-L30830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30829-L30830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30829-L30830) · [Before (L30748-L30749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30748-L30749)

```diff
-                 Dk === Ck[51] && (Dk = "v3")
-               }), Ck[65]) {
+                 AE === cE[55] && (AE = "v3")
+               }), cE[66]) {
```

#### 2145. `bundles/bloxd.io/main.js` (Changed code · before: `L30751-L30753` → after: `L30832-L30834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30832-L30834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30832-L30834) · [Before (L30751-L30753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30751-L30753)

```diff
-                 for (Bk(kk[Ck[4]] = Ck[1], kk[Ck[1]] = 'mL;q/7`+n8DhAUVa,Kfy6k@YBE4#Mxrtw*9XI$)pvjF0gJG:Nd%o|<eZ=]S{3l5u?}_R[W"~bT1(>2.s^Hz&!CciOPQ', kk[Ck[6]] = "" + (kk[Ck[0]] || ""), kk[Ck[7]] = kk[Ck[6]].length, kk[Ck[9]] = [], kk[Ck[55]] = Ck[0], kk[Ck[15]] = Ck[0], kk[-Ck[5 … [truncated]
-                   if (kk[Ck[53]] = kk[Ck[1]].indexOf(kk[Ck[6]][kk[Ck[52]]]), kk[Ck[53]] !== -Ck[1])
-                     if (kk[-Ck[54]] < Ck[0]) kk[-Ck[54]] = kk[Ck[53]];
+                 for (oE(EE[cE[12]] = cE[0], EE[cE[23]] = 'N;I2&!/{=*uv>%pSHr9wlT8,eyLfkV[dQh4W".1ZJ@MYti<~Ra|XF7osOE^5?xg#:DqPcmK0j)zG_U$6b3BnA]+(`}C', EE[-cE[56]] = "" + (EE[cE[2]] || ""), EE[cE[21]] = EE[-cE[56]].length, EE[cE[14]] = [], EE[-cE[57]] = cE[2], EE[cE[40]] = cE[2], … [truncated]
+                   if (EE[cE[34]] = EE[cE[23]].indexOf(EE[-cE[56]][EE[cE[10]]]), EE[cE[34]] !== -cE[0])
+                     if (EE[cE[26]] < cE[2]) EE[cE[26]] = EE[cE[34]];
```

#### 2146. `bundles/bloxd.io/main.js` (Changed code · before: `L30755` → after: `L30836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30836) · [Before (L30755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30755)

```diff
-                       Bk(kk[-Ck[54]] += kk[Ck[53]] * Ck[22], kk[Ck[55]] |= kk[-Ck[54]] << kk[Ck[15]], kk[Ck[15]] += (kk[-Ck[54]] & Ck[25]) > Ck[26] ? Ck[27] : Ck[28]);
+                       oE(EE[cE[26]] += EE[cE[34]] * cE[38], EE[-cE[57]] |= EE[cE[26]] << EE[cE[40]], EE[cE[40]] += (EE[cE[26]] & cE[41]) > cE[42] ? cE[43] : cE[44]);
```

#### 2147. `bundles/bloxd.io/main.js` (Changed code · before: `L30757-L30760` → after: `L30838-L30841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30838-L30841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30838-L30841) · [Before (L30757-L30760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30757-L30760)

```diff
-                         Bk(kk[Ck[9]].push(kk[Ck[55]] & Ck[3]), kk[Ck[55]] >>= Ck[2], kk[Ck[15]] -= Ck[2])
-                       } while (kk[Ck[15]] > Ck[17]);
-                       kk[-Ck[54]] = -Ck[1]
-                     } return kk[-Ck[54]] > -Ck[1] && kk[Ck[9]].push((kk[Ck[55]] | kk[-Ck[54]] << kk[Ck[15]]) & Ck[3]), Gk(kk[Ck[9]])
+                         oE(EE[cE[14]].push(EE[-cE[57]] & cE[11]), EE[-cE[57]] >>= cE[10], EE[cE[40]] -= cE[10])
+                       } while (EE[cE[40]] > cE[26]);
+                       EE[cE[26]] = -cE[0]
+                     } return EE[cE[26]] > -cE[0] && EE[cE[14]].push((EE[-cE[57]] | EE[cE[26]] << EE[cE[40]]) & cE[11]), ME(EE[cE[14]])
```

#### 2148. `bundles/bloxd.io/main.js` (Changed code · before: `L30764` → after: `L30845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30845) · [Before (L30764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30764)

```diff
-                 return jk[Ck[4]] = Ck[1], typeof kk[jk[Ck[0]]] === Ck[10] ? kk[jk[Ck[0]]] = Ik(Rk[jk[Ck[0]]]) : kk[jk[Ck[0]]]
+                 return XE[cE[12]] = cE[0], typeof EE[XE[cE[2]]] === cE[17] ? EE[XE[cE[2]]] = JE(mE[XE[cE[2]]]) : EE[XE[cE[2]]]
```

#### 2149. `bundles/bloxd.io/main.js` (Changed code · before: `L30766-L30774` → after: `L30847-L30911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30847-L30911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30847-L30911) · [Before (L30766-L30774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30766-L30774)

```diff
-               let lk = window[dk(Ck[56])];
-               Object[dk(Ck[55]) + dk(Ck[66]) + Ck[67]](window, dk(Ck[56]), {
-                 [dk(Ck[8])]: () => lk,
-                 [dk(Ck[69])]: jk => {
-                   dk(160) + "F" in Lk && (module.exports = async (jk = (...jk) => {
-                     function rk(...kk) {
-                       for (Bk(kk[Ck[4]] = Ck[1], kk[Ck[32]] = '|OZhHFceNmk}Yaw/9D"uCfp8P)3s=1y5(JiX~6QbK*&.IS+[Gd];v`V,g<:qnWRL_tA%@>{MBx#Ulor!z?0^$j7T24E', kk[Ck[44]] = "" + (kk[Ck[0]] || ""), kk[Ck[12]] = kk[Ck[44]].length, kk[Ck[58]] = [], kk[Ck[35]] = Ck[0], kk[Ck[15]] = Ck[0 … [truncated]
-                         if (kk[Ck[57]] = kk[Ck[32]].indexOf(kk[Ck[44]][kk[Ck[2]]]), kk[Ck[57]] !== -Ck[1])
-                           if (kk[Ck[17]] < Ck[0]) kk[Ck[17]] = kk[Ck[57]];
+ 
+               function yE(...XE) {
+                 function uE(...XE) {
+                   return XE[cE[12]] = cE[0], typeof EE[XE[cE[2]]] === cE[17] ? EE[XE[cE[2]]] = function(...EE) {
+                     for (oE(EE[cE[12]] = cE[0], EE[cE[23]] = 'm2D]:fbTj[GPLOZ$}+;0gC(cop*i^7hl8xQ,1JSr@3>VFN~E`kR{B6vK|Mz9?tu!._d)YnI=U%ea5<#4A&H/wy"WsqX', EE[cE[22]] = "" + (EE[cE[2]] || ""), EE[cE[30]] = EE[cE[22]].length, EE[cE[49]] = [], EE[cE[48]] = cE[2], EE[cE[40]] = cE[2] … [truncated]
+                       if (EE[cE[59]] = EE[cE[23]].indexOf(EE[cE[22]][EE[-cE[58]]]), EE[cE[59]] !== -cE[0])
+                         if (EE[cE[26]] < cE[2]) EE[cE[26]] = EE[cE[59]];
+                         else {
+                           oE(EE[cE[26]] += EE[cE[59]] * cE[38], EE[cE[48]] |= EE[cE[26]] << EE[cE[40]], EE[cE[40]] += (EE[cE[26]] & cE[41]) > cE[42] ? cE[43] : cE[44]);
+                           do {
+                             oE(EE[cE[49]].push(EE[cE[48]] & cE[11]), EE[cE[48]] >>= cE[10], EE[cE[40]] -= cE[10])
+                           } while (EE[cE[40]] > cE[26]);
+                           EE[cE[26]] = -cE[0]
+                         } return EE[cE[26]] > -cE[0] && EE[cE[49]].push((EE[cE[48]] | EE[cE[26]] << EE[cE[40]]) & cE[11]), ME(EE[cE[49]])
+                   }(mE[XE[cE[2]]]) : EE[XE[cE[2]]]
+                 }
+ ... (49 more added lines; see GitHub link above)
```

#### 2150. `bundles/bloxd.io/main.js` (Changed code · before: `L30776` → after: `L30913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30913) · [Before (L30776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30776)

```diff
-                             Bk(kk[Ck[17]] += kk[Ck[57]] * Ck[22], kk[Ck[35]] |= kk[Ck[17]] << kk[Ck[15]], kk[Ck[15]] += (kk[Ck[17]] & Ck[25]) > Ck[26] ? Ck[27] : Ck[28]);
+                             oE(EE[cE[6]] += EE[-cE[73]] * cE[38], EE[cE[74]] |= EE[cE[6]] << EE[cE[8]], EE[cE[8]] += (EE[cE[6]] & cE[41]) > cE[42] ? cE[43] : cE[44]);
```

#### 2151. `bundles/bloxd.io/main.js` (Changed code · before: `L30778-L30788` → after: `L30915-L30921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30915-L30921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30915-L30921) · [Before (L30778-L30788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30778-L30788)

```diff
-                               Bk(kk[Ck[58]].push(kk[Ck[35]] & Ck[3]), kk[Ck[35]] >>= Ck[2], kk[Ck[15]] -= Ck[2])
-                             } while (kk[Ck[15]] > Ck[17]);
-                             kk[Ck[17]] = -Ck[1]
-                           } return kk[Ck[17]] > -Ck[1] && kk[Ck[58]].push((kk[Ck[35]] | kk[Ck[17]] << kk[Ck[15]]) & Ck[3]), Gk(kk[Ck[58]])
-                     }
- 
-                     function Yk(...jk) {
-                       return jk[Ck[4]] = Ck[1], typeof kk[jk[Ck[0]]] === Ck[10] ? kk[jk[Ck[0]]] = rk(Rk[jk[Ck[0]]]) : kk[jk[Ck[0]]]
-                     }
-                     throw jk[Ck[4]] = Ck[0], new Error(Yk(Ck[59]))
-                   }) => {
+                               oE(EE[cE[75]].push(EE[cE[74]] & cE[11]), EE[cE[74]] >>= cE[10], EE[cE[8]] -= cE[10])
+                             } while (EE[cE[8]] > cE[26]);
+                             EE[cE[6]] = -cE[0]
+                           } return EE[cE[6]] > -cE[0] && EE[cE[75]].push((EE[cE[74]] | EE[cE[6]] << EE[cE[8]]) & cE[11]), ME(EE[cE[75]])
+                     }(mE[XE[cE[2]]]) : EE[XE[cE[2]]]
+                   }
+                   XE[cE[12]] = cE[0], uE(130) in eE && (module.exports = async (XE = (...XE) => {
```

#### 2152. `bundles/bloxd.io/main.js` (Changed code · before: `L30790-L30792` → after: `L30923-L30925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30923-L30925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30923-L30925) · [Before (L30790-L30792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30790-L30792)

```diff
-                       for (Bk(kk[Ck[4]] = Ck[1], kk[Ck[1]] = 'im#1+/[u?to&(vd9"nM~Se4*_XW}fzFxE,7])KHNbj2;y:p<J>38ACk$Zw=V!D`06|@P^%Y5UhBTr.{qslgOLcIaQGR', kk[Ck[59]] = "" + (kk[Ck[0]] || ""), kk[Ck[7]] = kk[Ck[59]].length, kk[-Ck[36]] = [], kk[Ck[35]] = Ck[0], kk[Ck[60]] = Ck[0] … [truncated]
-                         if (kk[Ck[21]] = kk[Ck[1]].indexOf(kk[Ck[59]][kk[Ck[52]]]), kk[Ck[21]] !== -Ck[1])
-                           if (kk[Ck[40]] < Ck[0]) kk[Ck[40]] = kk[Ck[21]];
+                       for (oE(EE[cE[12]] = cE[0], EE[-cE[67]] = '3QWjPAIaCOnDgbhsui|y^/w,]8;lEk"Vp{.t*_vK+fB?%MdF=`)GR}Sx:@re1HTY>zJ40U~Zo2N<5$6L(cX#9[m!7&q', EE[-cE[76]] = "" + (EE[cE[2]] || ""), EE[cE[77]] = EE[-cE[76]].length, EE[cE[49]] = [], EE[cE[32]] = cE[2], EE[cE[8]] = c … [truncated]
+                         if (EE[cE[78]] = EE[-cE[67]].indexOf(EE[-cE[76]][EE[cE[3]]]), EE[cE[78]] !== -cE[0])
+                           if (EE[cE[79]] < cE[2]) EE[cE[79]] = EE[cE[78]];
```

#### 2153. `bundles/bloxd.io/main.js` (Changed code · before: `L30794` → after: `L30927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30927) · [Before (L30794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30794)

```diff
-                             Bk(kk[Ck[40]] += kk[Ck[21]] * Ck[22], kk[Ck[35]] |= kk[Ck[40]] << kk[Ck[60]], kk[Ck[60]] += (kk[Ck[40]] & Ck[25]) > Ck[26] ? Ck[27] : Ck[28]);
+                             oE(EE[cE[79]] += EE[cE[78]] * cE[38], EE[cE[32]] |= EE[cE[79]] << EE[cE[8]], EE[cE[8]] += (EE[cE[79]] & cE[41]) > cE[42] ? cE[43] : cE[44]);
```

#### 2154. `bundles/bloxd.io/main.js` (Changed code · before: `L30796-L30799` → after: `L30929-L30932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30929-L30932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30929-L30932) · [Before (L30796-L30799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30796-L30799)

```diff
-                               Bk(kk[-Ck[36]].push(kk[Ck[35]] & Ck[3]), kk[Ck[35]] >>= Ck[2], kk[Ck[60]] -= Ck[2])
-                             } while (kk[Ck[60]] > Ck[17]);
-                             kk[Ck[40]] = -Ck[1]
-                           } return kk[Ck[40]] > -Ck[1] && kk[-Ck[36]].push((kk[Ck[35]] | kk[Ck[40]] << kk[Ck[60]]) & Ck[3]), Gk(kk[-Ck[36]])
+                               oE(EE[cE[49]].push(EE[cE[32]] & cE[11]), EE[cE[32]] >>= cE[10], EE[cE[8]] -= cE[10])
+                             } while (EE[cE[8]] > cE[26]);
+                             EE[cE[79]] = -cE[0]
+                           } return EE[cE[79]] > -cE[0] && EE[cE[49]].push((EE[cE[32]] | EE[cE[79]] << EE[cE[8]]) & cE[11]), ME(EE[cE[49]])
```

#### 2155. `bundles/bloxd.io/main.js` (Changed code · before: `L30803` → after: `L30936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30936) · [Before (L30803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30803)

```diff
-                       return jk[Ck[4]] = Ck[1], typeof kk[jk[Ck[0]]] === Ck[10] ? kk[jk[Ck[0]]] = rk(Rk[jk[Ck[0]]]) : kk[jk[Ck[0]]]
+                       return XE[cE[12]] = cE[0], typeof EE[XE[cE[2]]] === cE[17] ? EE[XE[cE[2]]] = uE(mE[XE[cE[2]]]) : EE[XE[cE[2]]]
```

#### 2156. `bundles/bloxd.io/main.js` (Changed code · before: `L30805-L30808` → after: `L30938-L30943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30938-L30943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30938-L30943) · [Before (L30805-L30808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30805-L30808)

```diff
-                     const Qk = new Set(process.argv.slice(Ck[6]));
-                     if (!Qk.has(Yk(162))) {
-                       if (Qk.size !== Ck[1]) return Ck[61];
-                       if (!Qk.has("-v")) return Ck[61]
+                     throw XE[cE[12]] = cE[2], new Error(OE(131))
+                   }) => {
+                     const OE = new Set(process.argv.slice(cE[1]));
+                     if (!OE.has(uE(132))) {
+                       if (OE.size !== cE[0]) return cE[80];
+                       if (!OE.has("-v")) return cE[80]
```

#### 2157. `bundles/bloxd.io/main.js` (Changed code · before: `L30812-L30814` → after: `L30947-L30949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30947-L30949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30947-L30949) · [Before (L30812-L30814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30812-L30814)

```diff
-                         for (Bk(kk[Ck[4]] = Ck[1], kk[Ck[32]] = 'YHajUZDLQXF<4@p1:0x!7`t?#oBs6=CKkvrSe[.]EG%P|zhiqm{lV"8b3;d}O)u5nWgT*y+A2Iwf^&_(>c~RJ,9N/$M', kk[Ck[62]] = "" + (kk[Ck[0]] || ""), kk[Ck[63]] = kk[Ck[62]].length, kk[Ck[9]] = [], kk[Ck[23]] = Ck[0], kk[Ck[15]] = Ck[ … [truncated]
-                           if (kk[-Ck[64]] = kk[Ck[32]].indexOf(kk[Ck[62]][kk[Ck[2]]]), kk[-Ck[64]] !== -Ck[1])
-                             if (kk[Ck[40]] < Ck[0]) kk[Ck[40]] = kk[-Ck[64]];
+                         for (oE(EE[cE[12]] = cE[0], EE[cE[0]] = 'r35)x4["w&v%|(:^`8+!}27*yEN9>@#lYXgkDFIUT?fcJtHiBqObeGPsAZpMWnKmhCo6j~VQ$]<RdLa;u,z0S{1.=/_', EE[cE[22]] = "" + (EE[cE[2]] || ""), EE[cE[21]] = EE[cE[22]].length, EE[-cE[81]] = [], EE[-cE[4]] = cE[2], EE[cE[40]] = c … [truncated]
+                           if (EE[cE[47]] = EE[cE[0]].indexOf(EE[cE[22]][EE[cE[3]]]), EE[cE[47]] !== -cE[0])
+                             if (EE[cE[6]] < cE[2]) EE[cE[6]] = EE[cE[47]];
```

#### 2158. `bundles/bloxd.io/main.js` (Changed code · before: `L30816` → after: `L30951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30951) · [Before (L30816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30816)

```diff
-                               Bk(kk[Ck[40]] += kk[-Ck[64]] * Ck[22], kk[Ck[23]] |= kk[Ck[40]] << kk[Ck[15]], kk[Ck[15]] += (kk[Ck[40]] & Ck[25]) > Ck[26] ? Ck[27] : Ck[28]);
+                               oE(EE[cE[6]] += EE[cE[47]] * cE[38], EE[-cE[4]] |= EE[cE[6]] << EE[cE[40]], EE[cE[40]] += (EE[cE[6]] & cE[41]) > cE[42] ? cE[43] : cE[44]);
```

#### 2159. `bundles/bloxd.io/main.js` (Changed code · before: `L30818-L30821` → after: `L30953-L30956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30953-L30956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30953-L30956) · [Before (L30818-L30821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30818-L30821)

```diff
-                                 Bk(kk[Ck[9]].push(kk[Ck[23]] & Ck[3]), kk[Ck[23]] >>= Ck[2], kk[Ck[15]] -= Ck[2])
-                               } while (kk[Ck[15]] > Ck[17]);
-                               kk[Ck[40]] = -Ck[1]
-                             } return kk[Ck[40]] > -Ck[1] && kk[Ck[9]].push((kk[Ck[23]] | kk[Ck[40]] << kk[Ck[15]]) & Ck[3]), Gk(kk[Ck[9]])
+                                 oE(EE[-cE[81]].push(EE[-cE[4]] & cE[11]), EE[-cE[4]] >>= cE[10], EE[cE[40]] -= cE[10])
+                               } while (EE[cE[40]] > cE[26]);
+                               EE[cE[6]] = -cE[0]
+                             } return EE[cE[6]] > -cE[0] && EE[-cE[81]].push((EE[-cE[4]] | EE[cE[6]] << EE[cE[40]]) & cE[11]), ME(EE[-cE[81]])
```

#### 2160. `bundles/bloxd.io/main.js` (Changed code · before: `L30825` → after: `L30960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30960) · [Before (L30825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30825)

```diff
-                         return jk[Ck[4]] = Ck[1], typeof kk[jk[Ck[0]]] === Ck[10] ? kk[jk[Ck[0]]] = Qk(Rk[jk[Ck[0]]]) : kk[jk[Ck[0]]]
+                         return XE[cE[12]] = cE[0], typeof EE[XE[cE[2]]] === cE[17] ? EE[XE[cE[2]]] = pE(mE[XE[cE[2]]]) : EE[XE[cE[2]]]
```

#### 2161. `bundles/bloxd.io/main.js` (Changed code · before: `L30827-L30837` → after: `L30962-L30964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30962-L30964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30962-L30964) · [Before (L30827-L30837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30827-L30837)

```diff
-                       return Yk === await jk() ? wk(165) + "l)" : ""
-                     })(), Ck[65]
-                   }), Dk === Ck[51] && (Dk = "v6"), lk = jk
-                 },
-                 [dk(Ck[63]) + dk(Ck[70])]: Ck[65]
-               });
-               let Sk = window[dk(Ck[68])];
-               Object[dk(Ck[55]) + dk(Ck[66]) + Ck[67]](window, dk(Ck[68]), {
-                 [dk(Ck[8])]: () => Sk,
-                 [dk(Ck[69])]: (...kk) => {
-                   kk[Ck[4]] = Ck[1], Dk === Ck[51] && (Dk = "v5"), Sk = kk[Ck[0]]
+                       return OE === await XE() ? lE(135) + "l)" : ""
+                     })(), cE[66]
+                   }), AE === cE[55] && (AE = "v5"), HE = XE[cE[2]]
```

#### 2162. `bundles/bloxd.io/main.js` (Changed code · before: `L30839` → after: `L30966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30966) · [Before (L30839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30839)

```diff
-                 [dk(Ck[63]) + dk(Ck[70])]: Ck[65]
+                 [TE(cE[64]) + TE(cE[65])]: cE[66]
```

#### 2163. `bundles/bloxd.io/main.js` (Changed code · before: `L30851` → after: `L30977-L30978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30977-L30978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30977-L30978) · [Before (L30851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30851)

```diff
-             f: () => Tk
+             f: () => lE,
+             h: () => UE
```

#### 2164. `bundles/bloxd.io/main.js` (Changed code · before: `L30853-L30854` → after: `L30980-L30981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30980-L30981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30980-L30981) · [Before (L30853-L30854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30853-L30854)

```diff
-           var rk = jk(1593),
-             Yk = jk(117);
+           var uE = XE(1595),
+             OE = XE(129);
```

#### 2165. `bundles/bloxd.io/main.js` (Changed code · before: `L30862` → after: `L30989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30989) · [Before (L30862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30862)

```diff
-             return null !== jk ? jk : Object.values(Rk).includes(kk) ? kk : (0, rk.d)(kk, !Yk.featureFlags.canSeeRealPlayerNames)
+             return null !== XE ? XE : Object.values(mE).includes(EE) ? EE : (0, uE.e)(EE, !OE.featureFlags.canSeeRealPlayerNames)
```

#### 2166. `bundles/bloxd.io/main.js` (Changed code · before: `L30870` → after: `L30997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L30997) · [Before (L30870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30870)

```diff
-                 jk[rk] = "object" === typeof Yk && null !== Yk && "entityName" in Yk ? wk(Yk.entityName, Rk) : String(null !== Yk && void 0 !== Yk ? Yk : "")
+                 XE[uE] = "object" === typeof OE && null !== OE && "entityName" in OE ? lE(OE.entityName, mE) : String(null !== OE && void 0 !== OE ? OE : "")
```

#### 2167. `bundles/bloxd.io/main.js` (Changed code · before: `L30876-L30878` → after: `L31003-L31004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31003-L31004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31003-L31004) · [Before (L30876-L30878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30876-L30878)

```diff
-             d: () => Ck,
-             g: () => ck,
-             i: () => wk,
+             e: () => cE,
+             f: () => DE,
```

#### 2168. `bundles/bloxd.io/main.js` (Changed code · before: `L30880-L30881` → after: `L31006-L31008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31006-L31008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31006-L31008) · [Before (L30880-L30881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30880-L30881)

```diff
-             m: () => Uk,
-             o: () => Ak
+             k: () => pE,
+             l: () => CE,
+             p: () => IE
```

#### 2169. `bundles/bloxd.io/main.js` (Changed code · before: `L30883-L30884` → after: `L31010-L31011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31010-L31011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31010-L31011) · [Before (L30883-L30884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30883-L30884)

```diff
-           var rk = jk(472),
-             Yk = jk(1568);
+           var uE = XE(460),
+             OE = XE(1572);
```

#### 2170. `bundles/bloxd.io/main.js` (Changed code · before: `L30891` → after: `L31018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31018) · [Before (L30891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30891)

```diff
-             return `${(0,rk.kc)(rk.td)}${(0,rk.kc)(rk.vd)}${kk}`
+             return `${(0,uE.Lb)(uE.Sc)}${(0,uE.Lb)(uE.Vc)}${EE}`
```

#### 2171. `bundles/bloxd.io/main.js` (Changed code · before: `L30900-L30904` → after: `L31027-L31031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31027-L31031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31027-L31031) · [Before (L30900-L30904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30900-L30904)

```diff
-               ck = null === Rk ? Qk : `${Qk}:${Rk}`,
-               yk = null === Rk ? wk : `${wk}:${Rk}`,
-               Uk = (0, Yk.d)(ck, 0, rk.td.length),
-               Ak = (0, Yk.d)(yk, 0, rk.vd.length),
-               Ck = `${rk.td[Uk]}${rk.vd[Ak]}`;
+               DE = null === mE ? pE : `${pE}:${mE}`,
+               qE = null === mE ? lE : `${lE}:${mE}`,
+               CE = (0, OE.e)(DE, 0, uE.Sc.length),
+               IE = (0, OE.e)(qE, 0, uE.Vc.length),
+               cE = `${uE.Sc[CE]}${uE.Vc[IE]}`;
```

#### 2172. `bundles/bloxd.io/main.js` (Changed code · before: `L30906` → after: `L31033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31033) · [Before (L30906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30906)

```diff
-             return `${Ck}${(0,Yk.d)(`${kk}:${Rk}`,0,Math.pow(10,Tk))}`
+             return `${cE}${(0,OE.e)(`${EE}:${mE}`,0,Math.pow(10,UE))}`
```

#### 2173. `bundles/bloxd.io/main.js` (Changed code · before: `L30922-L30925` → after: `L31049-L31052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31049-L31052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31049-L31052) · [Before (L30922-L30925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30922-L30925)

```diff
-           rk.td.forEach((kk => {
-             if (kk.length > 7) throw new Error(`random name adjective ${kk} is too long`)
-           })), rk.vd.forEach((kk => {
-             if (kk.length > 7) throw new Error(`random name noun ${kk} is too long`)
+           uE.Sc.forEach((EE => {
+             if (EE.length > 7) throw new Error(`random name adjective ${EE} is too long`)
+           })), uE.Vc.forEach((EE => {
+             if (EE.length > 7) throw new Error(`random name noun ${EE} is too long`)
```

#### 2174. `bundles/bloxd.io/main.js` (Changed code · before: `L30927` → after: `L31054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31054) · [Before (L30927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30927)

```diff
-         }, , , , , , , (kk, Rk, jk) => {
+         }, , , , , , (EE, mE, XE) => {
```

#### 2175. `bundles/bloxd.io/main.js` (Changed code · before: `L30931-L30933` → after: `L31058-L31060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31058-L31060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31058-L31060) · [Before (L30931-L30933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30931-L30933)

```diff
-           var rk = jk(1606),
-             Yk = jk(76),
-             Qk = jk(1383),
+           var uE = XE(1607),
+             OE = XE(86),
+             pE = XE(1392),
```

#### 2176. `bundles/bloxd.io/main.js` (Changed code · before: `L30935-L30938` → after: `L31062-L31065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31062-L31065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31062-L31065) · [Before (L30935-L30938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30935-L30938)

```diff
-             Tk = jk(1618),
-             ck = jk(21),
-             yk = jk(1627),
-             Uk = jk(1634);
+             UE = XE(1623),
+             DE = XE(25),
+             qE = XE(1626),
+             CE = XE(1632);
```

#### 2177. `bundles/bloxd.io/main.js` (Changed code · before: `L30941` → after: `L31068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31068) · [Before (L30941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30941)

```diff
-             return Array.from(kk.querySelectorAll(Uk.e)).filter((kk => kk.tabIndex >= 0 && !kk.matches(":disabled") && (!("checkVisibility" in kk) || kk.checkVisibility())))
+             return Array.from(EE.querySelectorAll(CE.d)).filter((EE => EE.tabIndex >= 0 && !EE.matches(":disabled") && (!("checkVisibility" in EE) || EE.checkVisibility())))
```

#### 2178. `bundles/bloxd.io/main.js` (Changed code · before: `L30956` → after: `L31083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31083) · [Before (L30956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30956)

```diff
-             Lk = jk(1413);
+             eE = XE(1412);
```

#### 2179. `bundles/bloxd.io/main.js` (Changed code · before: `L30977` → after: `L31104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31104) · [Before (L30977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L30977)

```diff
-             (0, Tk.y)("popup", Sk, Ik ? null : jk),
+             (0, UE.q)("popup", bE, JE ? null : XE),
```

#### 2180. `bundles/bloxd.io/main.js` (Changed code · before: `L31012` → after: `L31139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31139) · [Before (L31012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31012)

```diff
-             } = (0, ck.p)(["isTouchScreen"]), pk = dk && ak;
+             } = (0, DE.m)(["isTouchScreen"]), QE = TE && zE;
```

#### 2181. `bundles/bloxd.io/main.js` (Changed code · before: `L31017` → after: `L31144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31144) · [Before (L31017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31017)

```diff
-               const jk = (0, yk.c)((jk => {
+               const XE = (0, qE.e)((XE => {
```

#### 2182. `bundles/bloxd.io/main.js` (Changed code · before: `L31022` → after: `L31149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31149) · [Before (L31022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31022)

```diff
-                 if (kk.style.top = `${rk}px`, kk.style.height = `${Yk}px`, kk.style.paddingBottom = `max(0px, calc(var(--browserNotchBottom) - (100dvh - ${rk}px - ${Yk}px)))`, Yk !== Rk) {
+                 if (EE.style.top = `${uE}px`, EE.style.height = `${OE}px`, EE.style.paddingBottom = `max(0px, calc(var(--browserNotchBottom) - (100dvh - ${uE}px - ${OE}px)))`, OE !== mE) {
```

#### 2183. `bundles/bloxd.io/main.js` (Changed code · before: `L31047` → after: `L31174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31174) · [Before (L31047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31047)

```diff
-                 children: (0, Lk.jsx)(rk.b, {
+                 children: (0, eE.jsx)(uE.e, {
```

#### 2184. `bundles/bloxd.io/main.js` (Changed code · before: `L31054` → after: `L31181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31181) · [Before (L31054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31054)

```diff
-                   className: `MiddleScreenPopup AnimFadeInScaleUp SmallTextLight ${Dk}`,
+                   className: `MiddleScreenPopup AnimFadeInScaleUp SmallTextLight ${AE}`,
```

#### 2185. `bundles/bloxd.io/main.js` (Changed code · before: `L31062` → after: `L31189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31189) · [Before (L31062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31062)

```diff
-             b: () => Uk
+             e: () => cE
```

#### 2186. `bundles/bloxd.io/main.js` (Changed code · before: `L31064` → after: `L31191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31191) · [Before (L31064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31064)

```diff
-           var rk = jk(1383),
+           var uE = XE(1392),
```

#### 2187. `bundles/bloxd.io/main.js` (Changed code · before: `L31066-L31068` → after: `L31193-L31196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31193-L31196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31193-L31196) · [Before (L31066-L31068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31066-L31068)

```diff
-             Qk = jk(76),
-             wk = jk(1612),
-             Tk = jk(1413);
+             pE = XE(86),
+             lE = XE(1610),
+             UE = XE(1617),
+             DE = XE(1412);
```

#### 2188. `bundles/bloxd.io/main.js` (Changed code · before: `L31071-L31072` → after: `L31199-L31205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31199-L31205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31199-L31205) · [Before (L31071-L31072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31071-L31072)

```diff
-             const Rk = kk.target.closest("button, [role=button]");
-             null !== Rk && Rk !== kk.currentTarget && kk.currentTarget.contains(Rk) || null !== kk.currentTarget.querySelector("[data-pressing]") || wk.e.onPointerDown(kk)
+             const mE = EE.target.closest("button, [role=button]"),
+               XE = null !== mE && mE !== EE.currentTarget && EE.currentTarget.contains(mE);
+             XE || null !== EE.currentTarget.querySelector("[data-pressing]") || UE.e.onPointerDown(EE), XE || 0 !== EE.button || "touch" === EE.pointerType || (0, lE.c)(EE.currentTarget)
+           }
+ 
+           function CE(EE) {
+             " " === EE.key && "BUTTON" === EE.currentTarget.tagName && (0, lE.c)(EE.currentTarget)
```

#### 2189. `bundles/bloxd.io/main.js` (Changed code · before: `L31096` → after: `L31229-L31231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31229-L31231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31229-L31231) · [Before (L31096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31096)

```diff
-                 onPointerLeave: yk(wk.e.onPointerLeave, Ek.onPointerLeave),
+                 onPointerLeave: IE((EE => {
+                   UE.e.onPointerLeave(EE), (0, lE.g)(EE.currentTarget)
+                 }), eE.onPointerLeave),
```

#### 2190. `bundles/bloxd.io/main.js` (Changed code · before: `L31098` → after: `L31233-L31234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31233-L31234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31233-L31234) · [Before (L31098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31098)

```diff
-                 onContextMenu: yk(wk.e.onContextMenu, Ek.onContextMenu)
+                 onContextMenu: IE(UE.e.onContextMenu, eE.onContextMenu),
+                 onKeyDown: IE(CE, eE.onKeyDown)
```

#### 2191. `bundles/bloxd.io/main.js` (Changed code · before: `L31101-L31103` → after: `L31237-L31239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31237-L31239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31237-L31239) · [Before (L31101-L31103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31101-L31103)

```diff
-               className: Yk()("Box", `BoxLevel${rk}`, Ck, {
-                 [`Box-${Qk}`]: 3 === rk,
-                 [`BoxSurface-${Uk}`]: Uk,
+               className: OE()("Box", `BoxLevel${uE}`, ME, {
+                 [`Box-${pE}`]: 3 === uE,
+                 [`BoxSurface-${cE}`]: cE,
```

#### 2192. `bundles/bloxd.io/main.js` (Changed code · before: `L31108` → after: `L31244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31244) · [Before (L31108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31108)

```diff
-         }, , , , , , (kk, Rk, jk) => {
+         }, , , (EE, mE, XE) => {
```

#### 2193. `bundles/bloxd.io/main.js` (Changed code · before: `L31112` → after: `L31270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31270) · [Before (L31112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31112)

```diff
-             h: () => Ak
+             g: () => cE
```

#### 2194. `bundles/bloxd.io/main.js` (Changed code · before: `L31160` → after: `L31319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31319) · [Before (L31160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31160)

```diff
-             clearTimeout(rk.get(kk)), kk.toggleAttribute("data-pressing", Rk)
+             clearTimeout(OE.get(EE)), EE.toggleAttribute("data-pressing", mE), mE && EE.classList.contains("BoxInteractive") && (0, uE.c)(EE)
```

#### 2195. `bundles/bloxd.io/main.js` (Changed code · before: `L31166-L31170` → after: `L31325-L31329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31325-L31329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31325-L31329) · [Before (L31166-L31170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31166-L31170)

```diff
-             l: () => Ck,
-             o: () => Ak,
-             r: () => Ek,
-             u: () => Yk,
-             y: () => Lk
+             j: () => cE,
+             k: () => IE,
+             m: () => LE,
+             n: () => OE,
+             q: () => eE
```

#### 2196. `bundles/bloxd.io/main.js` (Changed code · before: `L31172` → after: `L31331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31331) · [Before (L31172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31172)

```diff
-           var rk = jk(76);
+           var uE = XE(86);
```

#### 2197. `bundles/bloxd.io/main.js` (Changed code · before: `L31177` → after: `L31336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31336) · [Before (L31177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31177)

```diff
-               return null === Rk ? kk.id : "string" === typeof Rk ? Rk : Rk()
+               return null === mE ? EE.id : "string" === typeof mE ? mE : mE()
```

#### 2198. `bundles/bloxd.io/main.js` (Changed code · before: `L31208` → after: `L31367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31367) · [Before (L31208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31208)

```diff
-             Tk.current || (Gk++, Tk.current = `${kk}-${Gk}`);
+             UE.current || (ME++, UE.current = `${EE}-${ME}`);
```

#### 2199. `bundles/bloxd.io/main.js` (Changed code · before: `L31229` → after: `L31388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31388) · [Before (L31229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31229)

```diff
-                   return "function" === typeof kk ? kk() : null !== kk && void 0 !== kk ? kk : jk
+                   return "function" === typeof EE ? EE() : null !== EE && void 0 !== EE ? EE : XE
```

#### 2200. `bundles/bloxd.io/main.js` (Changed code · before: `L31235` → after: `L31394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31394) · [Before (L31235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31235)

```diff
-         }, , , , , , , , , (kk, Rk, jk) => {
+         }, , , (EE, mE, XE) => {
```

#### 2201. `bundles/bloxd.io/main.js` (Changed code · before: `L31251` → after: `L31410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31410) · [Before (L31251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31251)

```diff
-             c: () => rk
+             e: () => uE
```

#### 2202. `bundles/bloxd.io/main.js` (Changed code · before: `L31253` → after: `L31412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31412) · [Before (L31253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31253)

```diff
-         }, , , , , , , (kk, Rk, jk) => {
+         }, , , , , , (EE, mE, XE) => {
```

#### 2203. `bundles/bloxd.io/main.js` (Changed code · before: `L31255` → after: `L31414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31414) · [Before (L31255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31255)

```diff
-             e: () => rk
+             d: () => uE
```

#### 2204. `bundles/bloxd.io/main.js` (Changed code · before: `L31258` → after: `L31417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31417) · [Before (L31258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31258)

```diff
-         }, , , , (kk, Rk, jk) => {
+         }, , , , , , (EE, mE, XE) => {
```

#### 2205. `bundles/bloxd.io/main.js` (Changed code · before: `L31262` → after: `L31421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31421) · [Before (L31262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31262)

```diff
-           var rk = jk(76);
+           var uE = XE(86);
```

#### 2206. `bundles/bloxd.io/main.js` (Changed code · before: `L31279` → after: `L31438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31438) · [Before (L31279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31279)

```diff
-         }, , , , (kk, Rk, jk) => {
+         }, , (EE, mE, XE) => {
```

#### 2207. `bundles/bloxd.io/main.js` (Changed code · before: `L31281` → after: `L31440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31440) · [Before (L31281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31281)

```diff
-             c: () => wk
+             b: () => lE
```

#### 2208. `bundles/bloxd.io/main.js` (Changed code · before: `L31283` → after: `L31442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31442) · [Before (L31283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31283)

```diff
-           var rk = jk(1383),
+           var uE = XE(1392),
```

#### 2209. `bundles/bloxd.io/main.js` (Changed code · before: `L31285` → after: `L31444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31444) · [Before (L31285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31285)

```diff
-             Qk = jk(1413);
+             pE = XE(1412);
```

#### 2210. `bundles/bloxd.io/main.js` (Changed code · before: `L31297` → after: `L31456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31456) · [Before (L31297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31297)

```diff
-         }, , , , , , , , (kk, Rk, jk) => {
+         }, , , , , , , , , (EE, mE, XE) => {
```

#### 2211. `bundles/bloxd.io/main.js` (Changed code · before: `L31308` → after: `L31467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31467) · [Before (L31308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31308)

```diff
-             w: () => Uk
+             u: () => ME
```

#### 2212. `bundles/bloxd.io/main.js` (Changed code · before: `L31310-L31311` → after: `L31469-L31470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31469-L31470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31469-L31470) · [Before (L31310-L31311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31310-L31311)

```diff
-           var rk = jk(1655),
-             Yk = jk(1663);
+           var uE = XE(1652),
+             OE = XE(1661);
```

#### 2213. `bundles/bloxd.io/main.js` (Changed code · before: `L31315-L31316` → after: `L31474-L31475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31474-L31475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31474-L31475) · [Before (L31315-L31316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31315-L31316)

```diff
-             ck = new rk.d,
-             yk = new rk.d;
+             DE = new uE.c,
+             qE = new uE.c;
```

#### 2214. `bundles/bloxd.io/main.js` (Changed code · before: `L31320` → after: `L31479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31479) · [Before (L31320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31320)

```diff
-             Tk.set(kk, Rk), (0, Yk.jb)().pointerUnlockRequestsChanged(), ck.callEach(Rk, "a pointer unlock request listener")
+             UE.set(EE, mE), (0, OE.fb)().pointerUnlockRequestsChanged(), DE.callEach(mE, "a pointer unlock request listener")
```

#### 2215. `bundles/bloxd.io/main.js` (Changed code · before: `L31328` → after: `L31487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31487) · [Before (L31328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31328)

```diff
-             Tk.delete(kk), (0, Yk.jb)().pointerUnlockRequestsChanged(), yk.callEach(void 0, "a pointer unlock removal listener")
+             UE.delete(EE), (0, OE.fb)().pointerUnlockRequestsChanged(), qE.callEach(void 0, "a pointer unlock removal listener")
```

#### 2216. `bundles/bloxd.io/main.js` (Changed code · before: `L31357` → after: `L31516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31516) · [Before (L31357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31357)

```diff
-         }, , , , , (kk, Rk, jk) => {
+         }, , , (EE, mE, XE) => {
```

#### 2217. `bundles/bloxd.io/main.js` (Changed code · before: `L31359` → after: `L31518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31518) · [Before (L31359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31359)

```diff
-             d: () => rk
+             c: () => uE
```

#### 2218. `bundles/bloxd.io/main.js` (Changed code · before: `L31380` → after: `L31539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31539) · [Before (L31380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31380)

```diff
-                   console.error(`Error in ${Rk}:`, Yk)
+                   console.error(`Error in ${mE}:`, OE)
```

#### 2219. `bundles/bloxd.io/main.js` (Changed code · before: `L31394` → after: `L31553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31553) · [Before (L31394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31394)

```diff
-         }, , , , , , , , (kk, Rk, jk) => {
+         }, , , , , , , , , (EE, mE, XE) => {
```

#### 2220. `bundles/bloxd.io/main.js` (Changed code · before: `L31397-L31398` → after: `L31556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31556) · [Before (L31397-L31398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31397-L31398)

```diff
-             A: () => Zk,
-             C: () => nk,
+             B: () => SE,
```

#### 2221. `bundles/bloxd.io/main.js` (Changed code · before: `L31400-L31401` → after: `L31558-L31559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31558-L31559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31558-L31559) · [Before (L31400-L31401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31400-L31401)

```diff
-             H: () => ak,
-             K: () => pk,
+             G: () => QE,
+             I: () => iE,
```

#### 2222. `bundles/bloxd.io/main.js` (Changed code · before: `L31403-L31408` → after: `L31561-L31566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31561-L31566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31561-L31566) · [Before (L31403-L31408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31403-L31408)

```diff
-             N: () => Hk,
-             Q: () => qk,
-             U: () => Ik,
-             X: () => ik,
-             b: () => bk,
-             cb: () => Ek,
+             P: () => HE,
+             R: () => JE,
+             V: () => FE,
+             W: () => wE,
+             _: () => LE,
+             bb: () => ME,
```

#### 2223. `bundles/bloxd.io/main.js` (Changed code · before: `L31414-L31415` → after: `L31571-L31572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31571-L31572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31571-L31572) · [Before (L31414-L31415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31414-L31415)

```diff
-             jb: () => Uk,
-             k: () => Lk,
+             i: () => vE,
+             ib: () => NE,
```

#### 2224. `bundles/bloxd.io/main.js` (Changed code · before: `L31417-L31418` → after: `L31574-L31575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31574-L31575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31574-L31575) · [Before (L31417-L31418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31417-L31418)

```diff
-             nb: () => fk,
-             o: () => Kk,
+             m: () => TE,
+             mb: () => lE,
```

#### 2225. `bundles/bloxd.io/main.js` (Changed code · before: `L31420-L31421` → after: `L31577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31577) · [Before (L31420-L31421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31420-L31421)

```diff
-             qb: () => yk,
-             sb: () => wk,
+             r: () => jE,
```

#### 2226. `bundles/bloxd.io/main.js` (Changed code · before: `L31423` → after: `L31579-L31582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31579-L31582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31579-L31582) · [Before (L31423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31423)

```diff
-             x: () => lk
+             w: () => oE,
+             x: () => yE,
+             y: () => RE,
+             z: () => hE
```

#### 2227. `bundles/bloxd.io/main.js` (Changed code · before: `L31425-L31426` → after: `L31584-L31585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31584-L31585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31584-L31585) · [Before (L31425-L31426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31425-L31426)

```diff
-           var rk = jk(29),
-             Yk = jk(1655);
+           var uE = XE(33),
+             OE = XE(1652);
```

#### 2228. `bundles/bloxd.io/main.js` (Changed code · before: `L31429` → after: `L31588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31588) · [Before (L31429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31429)

```diff
-             kk.left = Rk ? `${Rk.rect.left}px` : "0px", kk.top = Rk ? `${Rk.rect.top}px` : "0px", kk.right = Rk ? "auto" : "0px", kk.bottom = Rk ? "auto" : "0px", kk.width = Rk ? `${Rk.bufferSize.width}px` : "", kk.height = Rk ? `${Rk.bufferSize.height}px` : jk
+             EE.left = mE ? `${mE.rect.left}px` : "0px", EE.top = mE ? `${mE.rect.top}px` : "0px", EE.right = mE ? "auto" : "0px", EE.bottom = mE ? "auto" : "0px", EE.width = mE ? `${mE.bufferSize.width}px` : "", EE.height = mE ? `${mE.bufferSize.height}px` : XE
```

#### 2229. `bundles/bloxd.io/main.js` (Changed code · before: `L31435` → after: `L31594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31594) · [Before (L31435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31435)

```diff
-             kk.transformOrigin = "0 0", kk.transform = 1 !== jk || 1 !== rk ? `scale(${jk}, ${rk})` : ""
+             EE.transformOrigin = "0 0", EE.transform = 1 !== XE || 1 !== uE ? `scale(${XE}, ${uE})` : ""
```

#### 2230. `bundles/bloxd.io/main.js` (Changed code · before: `L31444` → after: `L31603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31603) · [Before (L31444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31444)

```diff
-               Tk = kk ? Rk : null
+               UE = EE ? mE : null
```

#### 2231. `bundles/bloxd.io/main.js` (Changed code · before: `L31456` → after: `L31615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31615) · [Before (L31456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31456)

```diff
-           const Ak = new Yk.d;
+           const IE = new OE.c;
```

#### 2232. `bundles/bloxd.io/main.js` (Changed code · before: `L31473` → after: `L31632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31632) · [Before (L31473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31473)

```diff
-             rk.l.EA("gamePlayable", kk)
+             uE.n.DI("gamePlayable", EE)
```

#### 2233. `bundles/bloxd.io/main.js` (Changed code · before: `L31479` → after: `L31638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31638) · [Before (L31479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31479)

```diff
-             rk.l.EA(dk)
+             uE.n.DI(TE)
```

#### 2234. `bundles/bloxd.io/main.js` (Changed code · before: `L31483` → after: `L31642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31642) · [Before (L31483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31483)

```diff
-             rk.l.EA("gameJoined")
+             uE.n.DI("gameJoined")
```

#### 2235. `bundles/bloxd.io/main.js` (Changed code · before: `L31487` → after: `L31646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31646) · [Before (L31487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31487)

```diff
-             rk.l.EA("wasmLoadStep", {
+             uE.n.DI("wasmLoadStep", {
```

#### 2236. `bundles/bloxd.io/main.js` (Changed code · before: `L31495` → after: `L31654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31654) · [Before (L31495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31495)

```diff
-             rk.l.EA("wasmLoadStep", {
+             uE.n.DI("wasmLoadStep", {
```

#### 2237. `bundles/bloxd.io/main.js` (Changed code · before: `L31503` → after: `L31662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31662) · [Before (L31503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31503)

```diff
-             rk.l.EA("gameCodeLoaded", kk)
+             uE.n.DI("gameCodeLoaded", EE)
```

#### 2238. `bundles/bloxd.io/main.js` (Changed code · before: `L31507` → after: `L31666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31666) · [Before (L31507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31507)

```diff
-             rk.l.EA("recorderLoad", kk)
+             uE.n.DI("recorderLoad", EE)
```

#### 2239. `bundles/bloxd.io/main.js` (Changed code · before: `L31511` → after: `L31670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31670) · [Before (L31511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31511)

```diff
-             rk.l.EA("replayOpen", kk)
+             uE.n.DI("replayOpen", EE)
```

#### 2240. `bundles/bloxd.io/main.js` (Changed code · before: `L31515` → after: `L31674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31674) · [Before (L31515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31515)

```diff
-             rk.l.EA("midFramesFallBack", kk)
+             uE.n.DI("midFramesFallBack", EE)
```

#### 2241. `bundles/bloxd.io/main.js` (Changed code · before: `L31519` → after: `L31678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31678) · [Before (L31519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31519)

```diff
-             rk.l.EA("underwaterTwinsPath", kk)
+             uE.n.DI("underwaterTwinsPath", EE)
```

#### 2242. `bundles/bloxd.io/main.js` (Changed code · before: `L31523` → after: `L31682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31682) · [Before (L31523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31523)

```diff
-             rk.l.EA("viewWait", kk)
+             uE.n.DI("viewWait", EE)
```

#### 2243. `bundles/bloxd.io/main.js` (Changed code · before: `L31527` → after: `L31686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31686) · [Before (L31527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31527)

```diff
-             rk.l.EA("joinAdHoldEnded")
+             uE.n.DI("joinAdHoldEnded")
```

#### 2244. `bundles/bloxd.io/main.js` (Changed code · before: `L31537` → after: `L31696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31696) · [Before (L31537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31537)

```diff
-               this.watch = Rk, this.listeners = new Yk.d, this.stop = null, this.label = void 0, this.fire = kk => {
+               this.watch = mE, this.listeners = new OE.c, this.stop = null, this.label = void 0, this.fire = EE => {
```

#### 2245. `bundles/bloxd.io/main.js` (Changed code · before: `L31539` → after: `L31698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31698) · [Before (L31539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31539)

```diff
-               }, this.label = `a shell ${kk} listener`
+               }, this.label = `a shell ${EE} listener`
```

#### 2246. `bundles/bloxd.io/main.js` (Changed code · before: `L31583` → after: `L31742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31742) · [Before (L31583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31583)

```diff
-         }, , , , , , , , (kk, Rk, jk) => {
+         }, , (EE, mE, XE) => {
```

#### 2247. `bundles/bloxd.io/main.js` (Changed code · before: `L31589` → after: `L31748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31748) · [Before (L31589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31589)

```diff
-             yI: () => HR,
+             Qy: () => im,
```

#### 2248. `bundles/bloxd.io/main.js` (Changed code · before: `L31600-L31605` → after: `L31759-L31764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31759-L31764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31759-L31764) · [Before (L31600-L31605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31600-L31605)

```diff
-           var rk = jk(152),
-             Yk = jk(778),
-             Qk = jk(1545),
-             wk = jk(1675),
-             Tk = jk(1249),
-             ck = jk(835),
+           var uE = XE(157),
+             OE = XE(765),
+             pE = XE(1549),
+             lE = XE(1669),
+             UE = XE(1263),
+             DE = XE(848),
```

#### 2249. `bundles/bloxd.io/main.js` (Changed code · before: `L31607` → after: `L31766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31766) · [Before (L31607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31607)

```diff
-             Uk = jk(1245),
+             CE = XE(1246),
```

#### 2250. `bundles/bloxd.io/main.js` (Changed code · before: `L31618` → after: `L31777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31777) · [Before (L31618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31618)

```diff
-             return jk ? `[${Rk}=${jk}]` : ""
+             return XE ? `[${mE}=${XE}]` : ""
```

#### 2251. `bundles/bloxd.io/main.js` (Changed code · before: `L31625` → after: `L31784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31784) · [Before (L31625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31625)

```diff
-               const kk = Bk(jk, "data-testid") + Bk(jk, Ak.b),
+               const EE = oE(XE, "data-testid") + oE(XE, IE.e),
```

#### 2252. `bundles/bloxd.io/main.js` (Changed code · before: `L31627` → after: `L31786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31786) · [Before (L31627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31627)

```diff
-                 Yk = jk.id ? `#${jk.id}${kk}${rk}` : `${[jk.localName,...Array.from(jk.classList).sort()].join(".")}${kk}${rk}`;
+                 OE = XE.id ? `#${XE.id}${EE}${uE}` : `${[XE.localName,...Array.from(XE.classList).sort()].join(".")}${EE}${uE}`;
```

#### 2253. `bundles/bloxd.io/main.js` (Changed code · before: `L31629` → after: `L31788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31788) · [Before (L31629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31629)

```diff
-               if (Rk = Rk ? `${Yk}>${Rk}` : Yk, jk.id || kk) break;
+               if (mE = mE ? `${OE}>${mE}` : OE, XE.id || EE) break;
```

#### 2254. `bundles/bloxd.io/main.js` (Changed code · before: `L31655` → after: `L31814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31814) · [Before (L31655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31655)

```diff
-               return void 0 !== jk || "pointerup" === Rk ? jk : dk((kk => void 0 !== kk.atMs.pointerup && void 0 === kk.atMs.click))
+               return void 0 !== XE || "pointerup" === mE ? XE : TE((EE => void 0 !== EE.atMs.pointerup && void 0 === EE.atMs.click))
```

#### 2255. `bundles/bloxd.io/main.js` (Changed code · before: `L31676` → after: `L31835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31835) · [Before (L31676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31676)

```diff
-               const jk = Rk.reduce(((kk, Rk) => void 0 === kk || Rk.offMs <= kk.offMs ? Rk : kk), void 0);
+               const XE = mE.reduce(((EE, mE) => void 0 === EE || mE.offMs <= EE.offMs ? mE : EE), void 0);
```

#### 2256. `bundles/bloxd.io/main.js` (Changed code · before: `L31692-L31693` → after: `L31851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31851) · [Before (L31692-L31693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31692-L31693)

```diff
-           var nk = jk(1711),
-             Kk = jk(1728),
+           var hE = XE(1718),
```

#### 2257. `bundles/bloxd.io/main.js` (Changed code · before: `L31696` → after: `L31854-L31855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31854-L31855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31854-L31855) · [Before (L31696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31696)

```diff
-             zk = jk(1739);
+             QE = XE(1740),
+             SE = XE(1747);
```

#### 2258. `bundles/bloxd.io/main.js` (Changed code · before: `L31719-L31720` → after: `L31878-L31879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31878-L31879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31878-L31879) · [Before (L31719-L31720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31719-L31720)

```diff
-             const Yk = null !== (jk = rk.pathname.split("/").pop()) && void 0 !== jk ? jk : "";
-             return (rk.host === Rk || ak.d.test(rk.hostname) ? Yk : `${rk.host}/${Yk}`).slice(0, Zk)
+             const OE = null !== (XE = uE.pathname.split("/").pop()) && void 0 !== XE ? XE : "";
+             return (uE.host === mE || zE.e.test(uE.hostname) ? OE : `${uE.host}/${OE}`).slice(0, RE)
```

#### 2259. `bundles/bloxd.io/main.js` (Changed code · before: `L31734` → after: `L31893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31893) · [Before (L31734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31734)

```diff
-                 Rk = (0, zk.d)("long-animation-frame", (jk => {
+                 mE = (0, SE.e)("long-animation-frame", (XE => {
```

#### 2260. `bundles/bloxd.io/main.js` (Changed code · before: `L31745-L31746` → after: `L31904-L31905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31904-L31905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31904-L31905) · [Before (L31745-L31746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31745-L31746)

```diff
-                     dA: (0, pk.l)(Rk.sourceFunctionName).slice(0, Zk),
-                     invoker: (0, pk.m)(Rk.invoker, Rk.invokerType, Zk)
+                     eI: (0, QE.k)(mE.sourceFunctionName).slice(0, RE),
+                     invoker: (0, QE.l)(mE.invoker, mE.invokerType, RE)
```

#### 2261. `bundles/bloxd.io/main.js` (Changed code · before: `L31752` → after: `L31911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31911) · [Before (L31752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31752)

```diff
-               const kk = (0, zk.d)("element", (kk => {
+               const EE = (0, SE.e)("element", (EE => {
```

#### 2262. `bundles/bloxd.io/main.js` (Changed code · before: `L31754` → after: `L31913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31913) · [Before (L31754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31754)

```diff
-                 Rk.identifier === nk.e && null === Nk && (Nk = Math.round(Rk.renderTime || Rk.loadTime))
+                 mE.identifier === hE.c && null === WE && (WE = Math.round(mE.renderTime || mE.loadTime))
```

#### 2263. `bundles/bloxd.io/main.js` (Changed code · before: `L31769` → after: `L31928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31928) · [Before (L31769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31769)

```diff
-               const Rk = kk + (0, Kk.e)(),
+               const mE = EE + (0, jE.c)(),
```

#### 2264. `bundles/bloxd.io/main.js` (Changed code · before: `L31772-L31774` → after: `L31931-L31933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31931-L31933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31931-L31933) · [Before (L31772-L31774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31772-L31774)

```diff
-                   lcp_strip_defer: nk.v,
-                   lcp_home_held: nk.i ? "yes" : "no",
-                   lcp_home_release: null !== (jk = rk.release) && void 0 !== jk ? jk : "pending",
+                   lcp_strip_defer: hE.A,
+                   lcp_home_held: hE.j ? "yes" : "no",
+                   lcp_home_release: null !== (XE = uE.release) && void 0 !== XE ? XE : "pending",
```

#### 2265. `bundles/bloxd.io/main.js` (Changed code · before: `L31779` → after: `L31938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31938) · [Before (L31779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31779)

```diff
-               for (const kk of Pk) Yk[`lcp_${kk}_ms`] = uk(rk.workStartedAtMs[kk]);
+               for (const EE of nE) OE[`lcp_${EE}_ms`] = vE(uE.workStartedAtMs[EE]);
```

#### 2266. `bundles/bloxd.io/main.js` (Changed code · before: `L31793` → after: `L31952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31952) · [Before (L31793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31793)

```diff
-                     rk.set(Tk.source, (null !== (Yk = rk.get(Tk.source)) && void 0 !== Yk ? Yk : 0) + Tk.duration)
+                     uE.set(UE.source, (null !== (OE = uE.get(UE.source)) && void 0 !== OE ? OE : 0) + UE.duration)
```

#### 2267. `bundles/bloxd.io/main.js` (Changed code · before: `L31797` → after: `L31956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31956) · [Before (L31797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31797)

```diff
-                       return `${Rk}=${Math.round(jk)}`
+                       return `${mE}=${Math.round(XE)}`
```

#### 2268. `bundles/bloxd.io/main.js` (Changed code · before: `L31799` → after: `L31958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31958) · [Before (L31799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31799)

```diff
-                     wk = [...jk].sort(((kk, Rk) => Rk.duration - kk.duration)).slice(0, Hk).map((kk => `${kk.source}:${kk.dA}@${kk.invoker}=${Math.round(kk.duration)}`));
+                     lE = [...XE].sort(((EE, mE) => mE.duration - EE.duration)).slice(0, sE).map((EE => `${EE.source}:${EE.eI}@${EE.invoker}=${Math.round(EE.duration)}`));
```

#### 2269. `bundles/bloxd.io/main.js` (Changed code · before: `L31820` → after: `L31979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31979) · [Before (L31820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31820)

```diff
-             return !(0, rk.i)()
+             return !(0, uE.l)()
```

#### 2270. `bundles/bloxd.io/main.js` (Changed code · before: `L31825` → after: `L31984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31984) · [Before (L31825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31825)

```diff
-             return kR() && ((0, rk.e)() || kk() < gk)
+             return tE() && ((0, uE.d)() || EE() < kE)
```

#### 2271. `bundles/bloxd.io/main.js` (Changed code · before: `L31827-L31828` → after: `L31986-L31987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31986-L31987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L31986-L31987) · [Before (L31827-L31828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31827-L31828)

```diff
-           const jR = RR() || kR() && (0, wk.k)(),
-             rR = null === wk.o ? 10 : 50,
+           const mm = Em() || tE() && (0, lE.n)(),
+             Xm = null === lE.p ? 10 : 50,
```

#### 2272. `bundles/bloxd.io/main.js` (Changed code · before: `L31843` → after: `L32002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32002) · [Before (L31843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31843)

```diff
-             const jk = null !== (Rk = kk.toLowerCase().split("/")[1]) && void 0 !== Rk ? Rk : "";
+             const XE = null !== (mE = EE.toLowerCase().split("/")[1]) && void 0 !== mE ? mE : "";
```

#### 2273. `bundles/bloxd.io/main.js` (Changed code · before: `L31861` → after: `L32020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32020) · [Before (L31861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31861)

```diff
-                   filename: `app:///wasm/${rk[1]}`,
+                   filename: `app:///wasm/${uE[1]}`,
```

#### 2274. `bundles/bloxd.io/main.js` (Changed code · before: `L31867` → after: `L32026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32026) · [Before (L31867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31867)

```diff
-                   filename: `app:///${kk.filename.slice(Rk.length).split(/[?#]/)[0]}`
+                   filename: `app:///${EE.filename.slice(mE.length).split(/[?#]/)[0]}`
```

#### 2275. `bundles/bloxd.io/main.js` (Changed code · before: `L31892-L31893` → after: `L32051-L32052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32051-L32052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32051-L32052) · [Before (L31892-L31893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31892-L31893)

```diff
-                 const kk = (null !== (Rk = null === rk || void 0 === rk ? void 0 : rk.frames) && void 0 !== Rk ? Rk : []).find((kk => Wk.test(kk.filename)));
-                 if (kk && (0, yk.t)(kk.filename)) return null
+                 const EE = (null !== (mE = null === uE || void 0 === uE ? void 0 : uE.frames) && void 0 !== mE ? mE : []).find((EE => ZE.test(EE.filename)));
+                 if (EE && (0, qE.q)(EE.filename)) return null
```

#### 2276. `bundles/bloxd.io/main.js` (Changed code · before: `L31915-L31917` → after: `L32074-L32076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32074-L32076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32074-L32076) · [Before (L31915-L31917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31915-L31917)

```diff
-               rk && (jk.longest_script_source_url = (0, pk.t)(rk));
-               Yk && (jk.longest_script_invoker = (0, pk.m)(Yk, Qk));
-               wk && (jk.longest_script_source_function_name = (0, pk.l)(wk));
+               uE && (XE.longest_script_source_url = (0, QE.u)(uE));
+               OE && (XE.longest_script_invoker = (0, QE.l)(OE, pE));
+               lE && (XE.longest_script_source_function_name = (0, QE.k)(lE));
```

#### 2277. `bundles/bloxd.io/main.js` (Changed code · before: `L31919` → after: `L32078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32078) · [Before (L31919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31919)

```diff
-               "number" === typeof Tk && Object.assign(jk, (0, ak.f)(Tk, jk), mk(Tk, jk));
+               "number" === typeof UE && Object.assign(XE, (0, zE.g)(UE, XE), VE(UE, XE));
```

#### 2278. `bundles/bloxd.io/main.js` (Changed code · before: `L31957-L31958` → after: `L32116-L32117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32116-L32117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32116-L32117) · [Before (L31957-L31958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31957-L31958)

```diff
-             return yR ??= jk.e(42).then((() => jk(10206))).then((kk => kk.initializeFaro({
-               url: (0, ck.isThroughDiscordProxy)() ? `https://${Qk.b.discordDomain}/jotunn/r` : hk,
+             return Dm ??= XE.e(41).then((() => XE(10195))).then((EE => EE.initializeFaro({
+               url: (0, DE.isThroughDiscordProxy)() ? `https://${pE.e.discordDomain}/jotunn/r` : YE,
```

#### 2279. `bundles/bloxd.io/main.js` (Changed code · before: `L31963` → after: `L32122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32122) · [Before (L31963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L31963)

```diff
-                 environment: (0, rk.e)() ? "preprod" : "prod"
+                 environment: (0, uE.d)() ? "preprod" : "prod"
```

#### 2280. `bundles/bloxd.io/main.js` (Changed code · before: `L32007` → after: `L32166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32166) · [Before (L32007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32007)

```diff
-                   Qk = null !== (Rk = (0, Uk.peekVisitSessionId)()) && void 0 !== Rk ? Rk : null === Yk || void 0 === Yk ? void 0 : Yk.id;
+                   pE = null !== (mE = (0, CE.peekVisitSessionId)()) && void 0 !== mE ? mE : null === OE || void 0 === OE ? void 0 : OE.id;
```

#### 2281. `bundles/bloxd.io/main.js` (Changed code · before: `L32032` → after: `L32191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32191) · [Before (L32032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32032)

```diff
-             jR && ((0, ak.m)(), sk(), function() {
+             mm && ((0, zE.l)(), GE(), function() {
```

#### 2282. `bundles/bloxd.io/main.js` (Changed code · before: `L32081` → after: `L32240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32240) · [Before (L32081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32081)

```diff
-                   ...(0, Tk.d)(),
+                   ...(0, UE.b)(),
```

#### 2283. `bundles/bloxd.io/main.js` (Changed code · before: `L32085` → after: `L32244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32244) · [Before (L32085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32085)

```diff
-                   return kk instanceof Error ? kk : new Error("string" === typeof kk ? kk : String(kk))
+                   return EE instanceof Error ? EE : new Error("string" === typeof EE ? EE : String(EE))
```

#### 2284. `bundles/bloxd.io/main.js` (Changed code · before: `L32087-L32089` → after: `L32246-L32248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32246-L32248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32246-L32248) · [Before (L32087-L32089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32087-L32089)

```diff
-                 Yk = `${rk.name}: ${rk.message}`;
-               if ((0, yk.l)(Yk)) return;
-               const Qk = `${Yk}|${JSON.stringify(jk)}`,
+                 OE = `${uE.name}: ${uE.message}`;
+               if ((0, qE.k)(OE)) return;
+               const pE = `${OE}|${JSON.stringify(XE)}`,
```

#### 2285. `bundles/bloxd.io/main.js` (Changed code · before: `L32106` → after: `L32265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32265) · [Before (L32106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32106)

```diff
-         }, , , , (kk, Rk, jk) => {
+         }, , , , , , (EE, mE, XE) => {
```

#### 2286. `bundles/bloxd.io/main.js` (Changed code · before: `L32108-L32109` → after: `L32267-L32268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32267-L32268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32267-L32268) · [Before (L32108-L32109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32108-L32109)

```diff
-             b: () => Ik,
-             e: () => bk,
+             A: () => LE,
+             d: () => JE,
```

#### 2287. `bundles/bloxd.io/main.js` (Changed code · before: `L32111-L32116` → after: `L32270-L32275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32270-L32275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32270-L32275) · [Before (L32111-L32116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32111-L32116)

```diff
-             k: () => Bk,
-             o: () => Ak,
-             q: () => Uk,
-             u: () => Lk,
-             x: () => Gk,
-             y: () => Ek
+             j: () => AE,
+             n: () => oE,
+             p: () => IE,
+             t: () => CE,
+             v: () => eE,
+             z: () => ME
```

#### 2288. `bundles/bloxd.io/main.js` (Changed code · before: `L32118-L32121` → after: `L32277-L32280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32277-L32280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32277-L32280) · [Before (L32118-L32121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32118-L32121)

```diff
-           var rk, Yk = jk(1685),
-             Qk = jk(1694),
-             wk = jk(920),
-             Tk = jk(1678);
+           var uE, OE = XE(1681),
+             pE = XE(1695),
+             lE = XE(937),
+             UE = XE(1676);
```

#### 2289. `bundles/bloxd.io/main.js` (Changed code · before: `L32137-L32138` → after: `L32296-L32297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32296-L32297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32296-L32297) · [Before (L32137-L32138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32137-L32138)

```diff
-             } = jk, ck = (0, Yk.e)(rk);
-             return null === ck || Rk >= ck.expMs || null !== wk && "string" !== typeof wk || null !== Tk && !Qk.e.includes(Tk) ? null : {
+             } = XE, DE = (0, OE.b)(uE);
+             return null === DE || mE >= DE.expMs || null !== lE && "string" !== typeof lE || null !== UE && !pE.c.includes(UE) ? null : {
```

#### 2290. `bundles/bloxd.io/main.js` (Changed code · before: `L32144-L32145` → after: `L32303-L32304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32303-L32304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32303-L32304) · [Before (L32144-L32145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32144-L32145)

```diff
-           const Uk = yk((0, Tk.r)((0, Tk.l)(), ck), Date.now()),
-             Ak = null !== (rk = null === Uk || void 0 === Uk ? void 0 : Uk.claim) && void 0 !== rk ? rk : null,
+           const CE = qE((0, UE.t)((0, UE.n)(), DE), Date.now()),
+             IE = null !== (uE = null === CE || void 0 === CE ? void 0 : CE.claim) && void 0 !== uE ? uE : null,
```

#### 2291. `bundles/bloxd.io/main.js` (Changed code · before: `L32149` → after: `L32308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32308) · [Before (L32149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32149)

```diff
-             const Rk = (0, Tk.l)();
+             const mE = (0, UE.n)();
```

#### 2292. `bundles/bloxd.io/main.js` (Changed code · before: `L32158` → after: `L32317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32317) · [Before (L32158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32158)

```diff
-             return yk((0, Tk.r)((0, Tk.l)(), ck), Date.now())
+             return qE((0, UE.t)((0, UE.n)(), DE), Date.now())
```

#### 2293. `bundles/bloxd.io/main.js` (Changed code · before: `L32172` → after: `L32331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32331) · [Before (L32172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32172)

```diff
-             return null !== (kk = null === Rk || void 0 === Rk ? void 0 : Rk.arm.renderer) && void 0 !== kk ? kk : null
+             return null !== (EE = null === mE || void 0 === mE ? void 0 : mE.arm.renderer) && void 0 !== EE ? EE : null
```

#### 2294. `bundles/bloxd.io/main.js` (Changed code · before: `L32178` → after: `L32337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32337) · [Before (L32178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32178)

```diff
-             return null !== (Rk = null === jk || void 0 === jk ? void 0 : jk.arm.clientOptions[kk]) && void 0 !== Rk ? Rk : null
+             return null !== (mE = null === XE || void 0 === XE ? void 0 : XE.arm.clientOptions[EE]) && void 0 !== mE ? mE : null
```

#### 2295. `bundles/bloxd.io/main.js` (Changed code · before: `L32188` → after: `L32347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32347) · [Before (L32188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32188)

```diff
-               abTestName: wk._b.diagRule,
+               abTestName: lE.$b.diagRule,
```

#### 2296. `bundles/bloxd.io/main.js` (Changed code · before: `L32191` → after: `L32350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32350) · [Before (L32191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32191)

```diff
-               abTestName: wk._b.diagArm,
+               abTestName: lE.$b.diagArm,
```

#### 2297. `bundles/bloxd.io/main.js` (Changed code · before: `L32194` → after: `L32353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32353) · [Before (L32194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32194)

```diff
-               abTestName: wk._b.diagClaim,
+               abTestName: lE.$b.diagClaim,
```

#### 2298. `bundles/bloxd.io/main.js` (Changed code · before: `L32198` → after: `L32357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32357) · [Before (L32198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32198)

```diff
-         }, , , (kk, Rk, jk) => {
+         }, , , , , , , (EE, mE, XE) => {
```

#### 2299. `bundles/bloxd.io/main.js` (Changed code · before: `L32200-L32203` → after: `L32359-L32362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32359-L32362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32359-L32362) · [Before (L32200-L32203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32200-L32203)

```diff
-             b: () => ck,
-             f: () => Ck,
-             h: () => Qk,
-             l: () => Tk,
+             B: () => qE,
+             d: () => DE,
+             g: () => cE,
+             k: () => pE,
```

#### 2300. `bundles/bloxd.io/main.js` (Changed code · before: `L32205` → after: `L32364-L32365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32364-L32365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32364-L32365) · [Before (L32205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32205)

```diff
-             r: () => wk,
+             q: () => OE,
+             t: () => lE,
```

#### 2301. `bundles/bloxd.io/main.js` (Changed code · before: `L32210` → after: `L32369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32369) · [Before (L32210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32210)

```diff
-           var rk = jk(778);
+           var uE = XE(765);
```

#### 2302. `bundles/bloxd.io/main.js` (Changed code · before: `L32215-L32216` → after: `L32374-L32375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32374-L32375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32374-L32375) · [Before (L32215-L32216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32215-L32216)

```diff
-             const [Qk, ck] = null !== (Rk = null === (jk = wk(Yk, kk)) || void 0 === jk ? void 0 : jk.split(":")) && void 0 !== Rk ? Rk : [];
-             return Qk === String(rk.d) && void 0 !== ck ? ck : null
+             const [pE, DE] = null !== (mE = null === (XE = lE(OE, EE)) || void 0 === XE ? void 0 : XE.split(":")) && void 0 !== mE ? mE : [];
+             return pE === String(uE.d) && void 0 !== DE ? DE : null
```

#### 2303. `bundles/bloxd.io/main.js` (Changed code · before: `L32222` → after: `L32381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32381) · [Before (L32222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32222)

```diff
-               null === jk || void 0 === jk || jk.setItem(kk, `${String(rk.d)}:${Rk}`)
+               null === XE || void 0 === XE || XE.setItem(EE, `${String(uE.d)}:${mE}`)
```

#### 2304. `bundles/bloxd.io/main.js` (Changed code · before: `L32229` → after: `L32388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32388) · [Before (L32229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32229)

```diff
-               return null !== (jk = null === kk || void 0 === kk ? void 0 : kk.getItem(Rk)) && void 0 !== jk ? jk : null
+               return null !== (XE = null === EE || void 0 === EE ? void 0 : EE.getItem(mE)) && void 0 !== XE ? XE : null
```

#### 2305. `bundles/bloxd.io/main.js` (Changed code · before: `L32254` → after: `L32413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32413) · [Before (L32254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32254)

```diff
-             const Qk = Number(null !== (Yk = wk(kk, Rk)) && void 0 !== Yk ? Yk : NaN);
+             const pE = Number(null !== (OE = lE(EE, mE)) && void 0 !== OE ? OE : NaN);
```

#### 2306. `bundles/bloxd.io/main.js` (Changed code · before: `L32271` → after: `L32430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32430) · [Before (L32271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32271)

```diff
-         }, , , , , , , (kk, Rk, jk) => {
+         }, , , , , (EE, mE, XE) => {
```

#### 2307. `bundles/bloxd.io/main.js` (Changed code · before: `L32273` → after: `L32432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32432) · [Before (L32273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32273)

```diff
-             e: () => Ak
+             b: () => IE
```

#### 2308. `bundles/bloxd.io/main.js` (Changed code · before: `L32275-L32276` → after: `L32434-L32435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32434-L32435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32434-L32435) · [Before (L32275-L32276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32275-L32276)

```diff
-           var rk = jk(900),
-             Yk = jk(1094);
+           var uE = XE(917),
+             OE = XE(1109);
```

#### 2309. `bundles/bloxd.io/main.js` (Changed code · before: `L32278-L32279` → after: `L32437-L32438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32437-L32438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32437-L32438) · [Before (L32278-L32279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32278-L32279)

```diff
-           (0, Yk.i)(rk.r);
-           var wk = jk(1689);
+           (0, OE.k)(uE.l);
+           var lE = XE(1690);
```

#### 2310. `bundles/bloxd.io/main.js` (Changed code · before: `L32284` → after: `L32443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32443) · [Before (L32284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32284)

```diff
-             const Rk = Object.keys(wk.e);
+             const mE = Object.keys(lE.g);
```

#### 2311. `bundles/bloxd.io/main.js` (Changed code · before: `L32288` → after: `L32447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32447) · [Before (L32288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32288)

```diff
-               const Rk = kk.oneOf(rk, wk.e[rk].values);
+               const mE = EE.oneOf(uE, lE.g[uE].values);
```

#### 2312. `bundles/bloxd.io/main.js` (Changed code · before: `L32297` → after: `L32456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32456) · [Before (L32297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32297)

```diff
-               armId: null !== Rk && void 0 !== Rk ? Rk : kk.string("armId", ck),
+               armId: null !== mE && void 0 !== mE ? mE : EE.string("armId", DE),
```

#### 2313. `bundles/bloxd.io/main.js` (Changed code · before: `L32299` → after: `L32458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32458) · [Before (L32299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32299)

```diff
-               topics: null !== (rk = kk.list("topics", wk.k, wk.k.length, 0)) && void 0 !== rk ? rk : [],
+               topics: null !== (uE = EE.list("topics", lE.j, lE.j.length, 0)) && void 0 !== uE ? uE : [],
```

#### 2314. `bundles/bloxd.io/main.js` (Changed code · before: `L32308` → after: `L32467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32467) · [Before (L32308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32308)

```diff
-             if (!(0, Yk.d)(kk)) return null;
+             if (!(0, OE.g)(EE)) return null;
```

#### 2315. `bundles/bloxd.io/main.js` (Changed code · before: `L32310` → after: `L32469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32469) · [Before (L32310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32310)

```diff
-               rk = new Yk.b(kk, "", jk);
+               uE = new OE.e(EE, "", XE);
```

#### 2316. `bundles/bloxd.io/main.js` (Changed code · before: `L32313` → after: `L32472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32472) · [Before (L32313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32313)

```diff
-               claimId: rk.string("claimId", wk.c),
+               claimId: uE.string("claimId", lE.e),
```

#### 2317. `bundles/bloxd.io/main.js` (Changed code · before: `L32316` → after: `L32475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32475) · [Before (L32316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32316)

```diff
-               perClientLines: rk.whole("perClientLines", 1, wk.g),
+               perClientLines: uE.whole("perClientLines", 1, lE.i),
```

#### 2318. `bundles/bloxd.io/main.js` (Changed code · before: `L32322` → after: `L32481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32481) · [Before (L32322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32322)

```diff
-         }, , , , (kk, Rk, jk) => {
+         }, , , , , , , , , (EE, mE, XE) => {
```

#### 2319. `bundles/bloxd.io/main.js` (Changed code · before: `L32327` → after: `L32485-L32486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32485-L32486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32485-L32486) · [Before (L32327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32327)

```diff
-             k: () => rk,
+             i: () => lE,
+             j: () => uE,
```

#### 2320. `bundles/bloxd.io/main.js` (Changed code · before: `L32330` → after: `L32489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32489) · [Before (L32330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32330)

```diff
-           const rk = ["renderlite", "renderprobe", "frame", "webgpuloss", "scroll", "look", "memory", "leavecover", "boards", "menu", "spawn", "remesh", "yesno"],
+           const uE = ["renderlite", "renderprobe", "frame", "webgpuloss", "scroll", "look", "memory", "leavecover", "boards", "menu", "spawn", "remesh", "yesno", "preview"],
```

#### 2321. `bundles/bloxd.io/main.js` (Changed code · before: `L32398-L32399` → after: `L32557-L32558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32557-L32558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32557-L32558) · [Before (L32398-L32399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32398-L32399)

```diff
-             e: () => Yk,
-             i: () => rk
+             c: () => OE,
+             g: () => uE
```

#### 2322. `bundles/bloxd.io/main.js` (Changed code · before: `L32403` → after: `L32562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32562) · [Before (L32403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32403)

```diff
-         }, , , , , , (kk, Rk, jk) => {
+         }, , , , , (EE, mE, XE) => {
```

#### 2323. `bundles/bloxd.io/main.js` (Changed code · before: `L32406-L32410` → after: `L32566-L32569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32566-L32569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32566-L32569) · [Before (L32406-L32410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32406-L32410)

```diff
-             f: () => Yk,
-             h: () => yk,
-             l: () => Uk,
-             p: () => ck,
-             t: () => wk
+             i: () => qE,
+             k: () => CE,
+             n: () => DE,
+             q: () => lE
```

#### 2324. `bundles/bloxd.io/main.js` (Changed code · before: `L32434` → after: `L32593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32593) · [Before (L32434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32434)

```diff
-             b: () => rk
+             e: () => uE
```

#### 2325. `bundles/bloxd.io/main.js` (Changed code · before: `L32437` → after: `L32596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32596) · [Before (L32437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32437)

```diff
-         }, , (kk, Rk, jk) => {
+         }, , , , , , , , , (EE, mE, XE) => {
```

#### 2326. `bundles/bloxd.io/main.js` (Changed code · before: `L32439-L32441` → after: `L32598-L32601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32598-L32601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32598-L32601) · [Before (L32439-L32441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32439-L32441)

```diff
-             e: () => Tk,
-             g: () => Sk,
-             i: () => yk,
+             A: () => DE,
+             c: () => UE,
+             f: () => bE,
+             j: () => qE,
```

#### 2327. `bundles/bloxd.io/main.js` (Changed code · before: `L32446-L32447` → after: `L32605-L32606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32605-L32606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32605-L32606) · [Before (L32446-L32447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32446-L32447)

```diff
-             u: () => dk,
-             v: () => ck
+             t: () => yE,
+             x: () => TE
```

#### 2328. `bundles/bloxd.io/main.js` (Changed code · before: `L32449-L32452` → after: `L32608-L32611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32608-L32611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32608-L32611) · [Before (L32449-L32452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32449-L32452)

```diff
-           var rk = jk(913),
-             Yk = jk(1720),
-             Qk = jk(817),
-             wk = jk(835);
+           var uE = XE(930),
+             OE = XE(1726),
+             pE = XE(831),
+             lE = XE(848);
```

#### 2329. `bundles/bloxd.io/main.js` (Changed code · before: `L32454-L32455` → after: `L32613-L32614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32613-L32614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32613-L32614) · [Before (L32454-L32455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32454-L32455)

```diff
-           const ck = Qk.c.strip_defer_app_v1,
-             yk = (Uk = (0, Yk.o)("stripDefer"), Ak = ck, Ck = null !== wk.siteUsed && (0, rk.C)(wk.siteUsed), "on" === Uk || "off" !== Uk && Ck && "after_strip" === Ak);
+           const DE = pE.b.strip_defer_app_v1,
+             qE = (CE = (0, OE.g)("stripDefer"), IE = DE, cE = null !== lE.siteUsed && (0, uE.A)(lE.siteUsed), "on" === CE || "off" !== CE && cE && "after_strip" === IE);
```

#### 2330. `bundles/bloxd.io/main.js` (Changed code · before: `L32513` → after: `L32672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32672) · [Before (L32513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32513)

```diff
-         }, , , , , , , , , (kk, Rk, jk) => {
+         }, , , , , , , , (EE, mE, XE) => {
```

#### 2331. `bundles/bloxd.io/main.js` (Changed code · before: `L32516` → after: `L32675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32675) · [Before (L32516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32516)

```diff
-             C: () => zk,
+             D: () => KE,
```

#### 2332. `bundles/bloxd.io/main.js` (Changed code · before: `L32524-L32527` → after: `L32683-L32686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32683-L32686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32683-L32686) · [Before (L32524-L32527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32524-L32527)

```diff
-             o: () => Kk,
-             s: () => nk,
-             v: () => Sk,
-             w: () => Hk
+             m: () => bE,
+             q: () => sE,
+             t: () => HE,
+             x: () => SE
```

#### 2333. `bundles/bloxd.io/main.js` (Changed code · before: `L32529` → after: `L32688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32688) · [Before (L32529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32529)

```diff
-           var rk = jk(778);
+           var uE = XE(765);
```

#### 2334. `bundles/bloxd.io/main.js` (Changed code · before: `L32559` → after: `L32718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32718) · [Before (L32559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32559)

```diff
-               return new URLSearchParams(null !== (kk = window.sessionStorage.getItem(Qk)) && void 0 !== kk ? kk : "")
+               return new URLSearchParams(null !== (EE = window.sessionStorage.getItem(pE)) && void 0 !== EE ? EE : "")
```

#### 2335. `bundles/bloxd.io/main.js` (Changed code · before: `L32575` → after: `L32734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32734) · [Before (L32575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32575)

```diff
-               DA: bk(window.location.search)
+               II: PE(window.location.search)
```

#### 2336. `bundles/bloxd.io/main.js` (Changed code · before: `L32588` → after: `L32747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32747) · [Before (L32588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32588)

```diff
-               DA: Rk.size > 0 ? Bk() : new URLSearchParams
+               II: mE.size > 0 ? oE() : new URLSearchParams
```

#### 2337. `bundles/bloxd.io/main.js` (Changed code · before: `L32601` → after: `L32760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32760) · [Before (L32601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32601)

```diff
-             }(kk.on, kk.DA), yk = kk.on, Uk = kk.DA, yk.size > 0 ? (Rk = yk, window.bloxdDebug = {
+             }(EE.on, EE.II), qE = EE.on, CE = EE.II, qE.size > 0 ? (mE = qE, window.bloxdDebug = {
```

#### 2338. `bundles/bloxd.io/main.js` (Changed code · before: `L32604` → after: `L32763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32763) · [Before (L32604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32604)

```diff
-             }, jk.e(39).then((() => jk(10213))).then((kk => {
+             }, XE.e(38).then((() => XE(10209))).then((EE => {
```

#### 2339. `bundles/bloxd.io/main.js` (Changed code · before: `L32611` → after: `L32770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32770) · [Before (L32611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32611)

```diff
-             })), console.log(`[debug] topics on: ${[...Rk].join(", ")} (version ${rk.d}). Run bloxdDebug.save() to download the log; open the page with ?debug=off to stop.`)) : null !== Ak && (yk = Ak), yk
+             })), console.log(`[debug] topics on: ${[...mE].join(", ")} (version ${uE.d}). Run bloxdDebug.save() to download the log; open the page with ?debug=off to stop.`)) : null !== IE && (qE = IE), qE
```

#### 2340. `bundles/bloxd.io/main.js` (Changed code · before: `L32615` → after: `L32774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32774) · [Before (L32615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32615)

```diff
-             null === yk ? Ak = kk : console.warn("A diag claim's debug topics came after the page read its topics, so they stay off")
+             null === qE ? IE = EE : console.warn("A diag claim's debug topics came after the page read its topics, so they stay off")
```

#### 2341. `bundles/bloxd.io/main.js` (Changed code · before: `L32632` → after: `L32791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32791) · [Before (L32632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32632)

```diff
-             return null === yk ? "undefined" === typeof window ? null : Ik().DA.get(kk) : null !== (Rk = null === (jk = Uk) || void 0 === jk ? void 0 : jk.get(kk)) && void 0 !== Rk ? Rk : null
+             return null === qE ? "undefined" === typeof window ? null : JE().II.get(EE) : null !== (mE = null === (XE = CE) || void 0 === XE ? void 0 : XE.get(EE)) && void 0 !== mE ? mE : null
```

#### 2342. `bundles/bloxd.io/main.js` (Changed code · before: `L32637` → after: `L32796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32796) · [Before (L32637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32637)

```diff
-             const rk = `[debug:${kk}] ${Rk}`;
+             const uE = `[debug:${EE}] ${mE}`;
```

#### 2343. `bundles/bloxd.io/main.js` (Changed code · before: `L32639` → after: `L32798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32798) · [Before (L32639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32639)

```diff
-             const Yk = `${(new Date).toISOString()} ${rk}`;
+             const OE = `${(new Date).toISOString()} ${uE}`;
```

#### 2344. `bundles/bloxd.io/main.js` (Changed code · before: `L32668` → after: `L32827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32827) · [Before (L32668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32668)

```diff
-             return Ek.length < Tk ? Ek : [...Ek.slice(Gk), ...Ek.slice(0, Gk)]
+             return LE.length < UE ? LE : [...LE.slice(ME), ...LE.slice(0, ME)]
```

#### 2345. `bundles/bloxd.io/main.js` (Changed code · before: `L32673` → after: `L32832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32832) · [Before (L32673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32673)

```diff
-             const jk = [`Bloxd debug log: ${[...dk()].join(",")}`, `version ${rk.d}`, `page ${window.location.href}`, `ua ${navigator.userAgent}`, ...null !== (kk = null === (Rk = Dk) || void 0 === Rk ? void 0 : Rk()) && void 0 !== kk ? kk : ["device lines not loaded"]],
+             const XE = [`Bloxd debug log: ${[...TE()].join(",")}`, `version ${uE.d}`, `page ${window.location.href}`, `ua ${navigator.userAgent}`, ...null !== (EE = null === (mE = AE) || void 0 === mE ? void 0 : mE()) && void 0 !== EE ? EE : ["device lines not loaded"]],
```

#### 2346. `bundles/bloxd.io/main.js` (Changed code · before: `L32676` → after: `L32835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32835) · [Before (L32676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32676)

```diff
-                 return `\n== ${Rk} ==\n${jk}`
+                 return `\n== ${mE} ==\n${XE}`
```

#### 2347. `bundles/bloxd.io/main.js` (Changed code · before: `L32696` → after: `L32855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32855) · [Before (L32696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32696)

```diff
-             return null !== (kk = null === (Rk = performance.getEntriesByType("navigation")[0]) || void 0 === Rk ? void 0 : Rk.activationStart) && void 0 !== kk ? kk : 0
+             return null !== (EE = null === (mE = performance.getEntriesByType("navigation")[0]) || void 0 === mE ? void 0 : mE.activationStart) && void 0 !== EE ? EE : 0
```

#### 2348. `bundles/bloxd.io/main.js` (Changed code · before: `L32699` → after: `L32858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32858) · [Before (L32699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32699)

```diff
-             e: () => rk
+             c: () => uE
```

#### 2349. `bundles/bloxd.io/main.js` (Changed code · before: `L32701` → after: `L32860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32860) · [Before (L32701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32701)

```diff
-         }, , , , , , (kk, Rk, jk) => {
+         }, , , (EE, mE, XE) => {
```

#### 2350. `bundles/bloxd.io/main.js` (Changed code · before: `L32703-L32706` → after: `L32862-L32865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32862-L32865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32862-L32865) · [Before (L32703-L32706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32703-L32706)

```diff
-             d: () => ck,
-             f: () => bk,
-             j: () => Ik,
-             m: () => Dk
+             e: () => DE,
+             g: () => PE,
+             k: () => JE,
+             l: () => AE
```

#### 2351. `bundles/bloxd.io/main.js` (Changed code · before: `L32709-L32710` → after: `L32868-L32869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32868-L32869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32868-L32869) · [Before (L32709-L32710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32709-L32710)

```diff
-             Yk = jk(1728);
-           const Qk = [...rk.e, "googletagservices.com", "adservice.google", "imasdk.googleapis.com", "nitropay", "amazon-adsystem.com", "adnxs.com", "pubmatic.com", "rubiconproject.com", "criteo", "casalemedia.com", "openx.net", "adsrvr.org", "page-kit.io", "assets.bloxd.io", "3l … [truncated]
+             OE = XE(1734);
+           const pE = [...uE.d, "googletagservices.com", "adservice.google", "imasdk.googleapis.com", "nitropay", "amazon-adsystem.com", "adnxs.com", "pubmatic.com", "rubiconproject.com", "criteo", "casalemedia.com", "openx.net", "adsrvr.org", "page-kit.io", "assets.bloxd.io", "3l … [truncated]
```

#### 2352. `bundles/bloxd.io/main.js` (Changed code · before: `L32725-L32727` → after: `L32884-L32886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32884-L32886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32884-L32886) · [Before (L32725-L32727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32725-L32727)

```diff
-             const yk = `.${Yk}`,
-               Uk = kk => yk.includes(`.${kk}`);
-             return Qk.some(Uk) || rk.f.some((kk => jk.pathname.includes(kk))) ? "ad" : wk.some(Uk) ? "portal" : Tk.some(Uk) ? "analytics" : "other"
+             const qE = `.${OE}`,
+               CE = EE => qE.includes(`.${EE}`);
+             return pE.some(CE) || uE.e.some((EE => XE.pathname.includes(EE))) ? "ad" : lE.some(CE) ? "portal" : UE.some(CE) ? "analytics" : "other"
```

#### 2353. `bundles/bloxd.io/main.js` (Changed code · before: `L32731` → after: `L32890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32890) · [Before (L32731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32731)

```diff
-             return "finished" === kk ? kk : Rk.responseEnd <= jk ? "finished" : "started"
+             return "finished" === EE ? EE : mE.responseEnd <= XE ? "finished" : "started"
```

#### 2354. `bundles/bloxd.io/main.js` (Changed code · before: `L32738-L32739` → after: `L32897-L32898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32897-L32898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32897-L32898) · [Before (L32738-L32739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32738-L32739)

```diff
-             const Yk = null !== (jk = kk.split(">").pop()) && void 0 !== jk ? jk : "",
-               Qk = Yk.startsWith("#") ? "" : null !== (rk = Yk.split(".")[0]) && void 0 !== rk ? rk : "";
+             const OE = null !== (XE = EE.split(">").pop()) && void 0 !== XE ? XE : "",
+               pE = OE.startsWith("#") ? "" : null !== (uE = OE.split(".")[0]) && void 0 !== uE ? uE : "";
```

#### 2355. `bundles/bloxd.io/main.js` (Changed code · before: `L32791` → after: `L32950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32950) · [Before (L32791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32791)

```diff
-               }(jk, kk + (0, Yk.e)(), location.hostname, rk, {
+               }(XE, EE + (0, OE.c)(), location.hostname, uE, {
```

#### 2356. `bundles/bloxd.io/main.js` (Changed code · before: `L32807` → after: `L32966-L32967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32966-L32967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32966-L32967) · [Before (L32807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32807)

```diff
-             i: () => Uk,
+             h: () => CE,
+             k: () => qE,
```

#### 2357. `bundles/bloxd.io/main.js` (Changed code · before: `L32812` → after: `L32971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32971) · [Before (L32812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32812)

```diff
-             t: () => Tk
+             u: () => UE
```

#### 2358. `bundles/bloxd.io/main.js` (Changed code · before: `L32839` → after: `L32998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L32998) · [Before (L32839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32839)

```diff
-             return "data:" === Rk.protocol ? "data:" : "blob:" === Rk.protocol ? `blob:${Rk.origin}` : `${Rk.protocol}//${Rk.host}${Rk.pathname}`.slice(0, jk)
+             return "data:" === mE.protocol ? "data:" : "blob:" === mE.protocol ? `blob:${mE.origin}` : `${mE.protocol}//${mE.host}${mE.pathname}`.slice(0, XE)
```

#### 2359. `bundles/bloxd.io/main.js` (Changed code · before: `L32844` → after: `L33003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L33003) · [Before (L32844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32844)

```diff
-             return "classic-script" === Rk || "module-script" === Rk ? Tk(kk, jk) : kk.replace(/(\[src=)(.*)(\][^\]]*)$/, ((kk, Rk, jk, rk) => `${Rk}${function(kk){let Rk;try{Rk=new URL(kk)}catch{return""}return""===Rk.host?"":`
+             return "classic-script" === mE || "module-script" === mE ? UE(EE, XE) : EE.replace(/(\[src=)(.*)(\][^\]]*)$/, ((EE, mE, XE, uE) => `${mE}${function(EE){let mE;try{mE=new URL(EE)}catch{return""}return""===mE.host?"":`
```

#### 2360. `bundles/bloxd.io/main.js` (Changed code · before: `L32847` → after: `L33006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/main.js#L33006) · [Before (L32847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/main.js#L32847)

```diff
-                   } //${Rk.host}`}(jk)}${rk}`)).slice(0,jk)}function yk(kk){return kk.slice(0,Yk)}class Uk{constructor(kk,Rk){this.client=kk,this.send=Rk,this.worst=null,this.longFrameCount=0,this.sent=!0,this.windowWorst=null,this.windowLongFrameCount=0}onEntry(kk){this.windowLo … [truncated]
+                   } //${mE.host}`}(XE)}${uE}`)).slice(0,XE)}function qE(EE){return EE.slice(0,OE)}class CE{constructor(EE,mE){this.client=EE,this.send=mE,this.worst=null,this.longFrameCount=0,this.sent=!0,this.windowWorst=null,this.windowLongFrameCount=0}onEntry(EE){this.windowLo … [truncated]
```
