# Changed — Bundle Modifications Report (Part 009 / 155)

- **Updated at**: `2026-11-29T03:52 JST`
- **Part**: `9 / 155` (**421** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 008](part-008.md) · [Part 010 →](part-010.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/107.js` (2ftl9.b431fc5e → 75ii39.2d2d305d · continued)

- **File**: `bundles/bloxd.io/chunks/js/107.js` (966 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa)

#### 669. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12674-L12675` → after: `L12674-L12675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12674-L12675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12674-L12675) · [Before (L12674-L12675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12674-L12675)

```diff
-       bt = null !== (Jt = null === (Vt = tt.split("\n")[jt]) || void 0 === Vt ? void 0 : Vt.trim()) && void 0 !== Jt ? Jt : "",
-       dt = bt.length > 40 ? `${bt.slice(0,37)}...` : bt,
+       cJ = null !== (iJ = null === (hJ = JJ.split("\n")[ZJ]) || void 0 === hJ ? void 0 : hJ.trim()) && void 0 !== iJ ? iJ : "",
+       eJ = cJ.length > 40 ? `${cJ.slice(0,37)}...` : cJ,
```

#### 670. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12677` → after: `L12677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12677) · [Before (L12677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12677)

```diff
-     Qt.add(`Line ${jt+1} stops all of this code from running: "${dt}" (${qt}).`)
+     xJ.add(`Line ${ZJ+1} stops all of this code from running: "${eJ}" (${sJ}).`)
```

#### 671. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12685-L12687` → after: `L12685-L12687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12685-L12687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12685-L12687) · [Before (L12685-L12687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12685-L12687)

```diff
-         bt = null !== (Bt = null === (Nt = tt.split("\n")[jt]) || void 0 === Nt ? void 0 : Nt.trim()) && void 0 !== Bt ? Bt : "",
-         dt = bt.length > 40 ? `${bt.slice(0,37)}...` : bt;
-       Qt.add(`Line ${jt+1} never runs: "${dt}" comes after a return, which ends the function first.`);
+         cJ = null !== (LJ = null === (bJ = JJ.split("\n")[ZJ]) || void 0 === bJ ? void 0 : bJ.trim()) && void 0 !== LJ ? LJ : "",
+         eJ = cJ.length > 40 ? `${cJ.slice(0,37)}...` : cJ;
+       xJ.add(`Line ${ZJ+1} never runs: "${eJ}" comes after a return, which ends the function first.`);
```

#### 672. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12692` → after: `L12692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12692) · [Before (L12692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12692)

```diff
-       const jt = ht.start + (null !== (Ot = ht.length) && void 0 !== Ot ? Ot : 0),
+       const ZJ = uJ.start + (null !== (HJ = uJ.length) && void 0 !== HJ ? HJ : 0),
```

#### 673. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12695` → after: `L12695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12695) · [Before (L12695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12695)

```diff
-         qt = new RegExp(`^${bt.replaceAll("$","\\$")}\\s*=[^=]`, "m").test(tt),
+         sJ = new RegExp(`^${cJ.replaceAll("$","\\$")}\\s*=[^=]`, "m").test(JJ),
```

#### 674. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12698-L12699` → after: `L12698-L12699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12698-L12699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12698-L12699) · [Before (L12698-L12699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12698-L12699)

```diff
-         Jt = new RegExp(`//\\s*(?:const|let|var)\\s+${bt.replaceAll("$","\\$")}\\b`).test(tt),
-         Vt = new RegExp(`typeof\\s+${bt.replaceAll("$","\\$")}\\b`).test(tt);
+         iJ = new RegExp(`//\\s*(?:const|let|var)\\s+${cJ.replaceAll("$","\\$")}\\b`).test(JJ),
+         hJ = new RegExp(`typeof\\s+${cJ.replaceAll("$","\\$")}\\b`).test(JJ);
```

#### 675. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12704` → after: `L12704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12704) · [Before (L12704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12704)

```diff
-       Qt.add(Tt ? `Line ${It+1} uses "${bt}", which is never set, so it throws there. Did you mean "${Tt}"?` : `Line ${It+1} uses "${bt}", which isn't set there, so it throws when that line runs.`);
+       xJ.add(CJ ? `Line ${RJ+1} uses "${cJ}", which is never set, so it throws there. Did you mean "${CJ}"?` : `Line ${RJ+1} uses "${cJ}", which isn't set there, so it throws when that line runs.`);
```

#### 676. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12710` → after: `L12710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12710) · [Before (L12710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12710)

```diff
-     const bt = ht.start + (null !== (It = ht.length) && void 0 !== It ? It : 0),
+     const cJ = uJ.start + (null !== (RJ = uJ.length) && void 0 !== RJ ? RJ : 0),
```

#### 677. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12717` → after: `L12717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12717) · [Before (L12717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12717)

```diff
-       Zt = Vt.length > 40 ? `${Vt.slice(0,37)}...` : Vt;
+       OJ = hJ.length > 40 ? `${hJ.slice(0,37)}...` : hJ;
```

#### 678. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12721-L12723` → after: `L12721-L12723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12721-L12723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12721-L12723) · [Before (L12721-L12723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12721-L12723)

```diff
-         bt = null !== (Mt = null === tt || void 0 === tt || null === (Ht = tt[1]) || void 0 === Ht ? void 0 : Ht.replace("-", " to ")) && void 0 !== Mt ? Mt : "a different number of",
-         qt = Number(null !== (ct = null === tt || void 0 === tt ? void 0 : tt[2]) && void 0 !== ct ? ct : dt.arguments.length);
-       Qt.add(`${Kt} needs ${bt} ${"1"===bt?"value":"values"}, but this line gives it ${qt}.`);
+         cJ = null !== (vJ = null === JJ || void 0 === JJ || null === (zJ = JJ[1]) || void 0 === zJ ? void 0 : zJ.replace("-", " to ")) && void 0 !== vJ ? vJ : "a different number of",
+         sJ = Number(null !== (QJ = null === JJ || void 0 === JJ ? void 0 : JJ[2]) && void 0 !== QJ ? QJ : eJ.arguments.length);
+       xJ.add(`${nJ} needs ${cJ} ${"1"===cJ?"value":"values"}, but this line gives it ${sJ}.`);
```

#### 679. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12732` → after: `L12732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12732) · [Before (L12732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12732)

```diff
-         Ct = (null !== (st = null === tt || void 0 === tt ? void 0 : tt.properties) && void 0 !== st ? st : []).flatMap((tt => tt.name && (vt().isIdentifier(tt.name) || vt().isStringLiteral(tt.name)) ? [{
+         FJ = (null !== (VJ = null === JJ || void 0 === JJ ? void 0 : JJ.properties) && void 0 !== VJ ? VJ : []).flatMap((JJ => JJ.name && (EJ().isIdentifier(JJ.name) || EJ().isStringLiteral(JJ.name)) ? [{
```

#### 680. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12736` → after: `L12736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12736) · [Before (L12736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12736)

```diff
-         Jt = null !== (mt = null === (et = jt.match(/'([^']*)' does not exist/)) || void 0 === et ? void 0 : et[1]) && void 0 !== mt ? mt : Zt,
+         iJ = null !== (GJ = null === (kJ = ZJ.match(/'([^']*)' does not exist/)) || void 0 === kJ ? void 0 : kJ[1]) && void 0 !== GJ ? GJ : OJ,
```

#### 681. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12738` → after: `L12738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12738) · [Before (L12738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12738)

```diff
-         pt = Vt.length > 0 ? Vt : [{
+         SJ = hJ.length > 0 ? hJ : [{
```

#### 682. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12742` → after: `L12742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12742) · [Before (L12742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12742)

```diff
-         It = bt ? ` It takes ${fb(Dt,bt)}.` : " Check Show Docs for its settings.";
+         RJ = cJ ? ` It takes ${Xc(PJ,cJ)}.` : " Check Show Docs for its settings.";
```

#### 683. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12748-L12749` → after: `L12748-L12749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12748-L12749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12748-L12749) · [Before (L12748-L12749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12748-L12749)

```diff
-         const tt = (0, Yt.d)(da, jt),
-           bt = void 0 !== tt && Wt.includes(tt) && !Ct.some((bt => bt.name === tt || bt.name !== jt && (0, Yt.d)(da, bt.name) === tt));
+         const JJ = (0, AJ.b)(nx, ZJ),
+           cJ = void 0 !== JJ && WJ.includes(JJ) && !FJ.some((cJ => cJ.name === JJ || cJ.name !== ZJ && (0, AJ.b)(nx, cJ.name) === JJ));
```

#### 684. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12751` → after: `L12751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12751) · [Before (L12751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12751)

```diff
-         void 0 !== qt && Dt.getTypeAtLocation(qt).getCallSignatures().length > 0 || Wt.includes(jt) || (dt = bt ? `"${tt}"` : HJ(jt, Wt)), Qt.add(`${Kt} has no setting called "${jt}".${dt?` Did you mean ${dt}?`:It}`)
+         void 0 !== sJ && PJ.getTypeAtLocation(sJ).getCallSignatures().length > 0 || WJ.includes(ZJ) || (eJ = cJ ? `"${JJ}"` : dh(ZJ, WJ)), xJ.add(`${nJ} has no setting called "${ZJ}".${eJ?` Did you mean ${eJ}?`:RJ}`)
```

#### 685. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12755` → after: `L12755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12755) · [Before (L12755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12755)

```diff
-     const Pt = null !== (Tt = null === Jt || void 0 === Jt ? void 0 : Jt.initializer) && void 0 !== Tt ? Tt : qt,
+     const KJ = null !== (CJ = null === iJ || void 0 === iJ ? void 0 : iJ.initializer) && void 0 !== CJ ? CJ : sJ,
```

#### 686. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12760` → after: `L12760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12760) · [Before (L12760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12760)

```diff
-       Et = null !== (nt = null === Pt || void 0 === Pt ? void 0 : Pt.getText(Wt)) && void 0 !== nt ? nt : Vt,
+       DJ = null !== (tJ = null === KJ || void 0 === KJ ? void 0 : KJ.getText(WJ)) && void 0 !== tJ ? tJ : hJ,
```

#### 687. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12764` → after: `L12764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12764) · [Before (L12764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12764)

```diff
-       const jt = null === (Ut = new RegExp(`(?:^|[{,])\\s*${Ft.replaceAll("$","\\$")}\\s*:\\s*(["'])([^"'\\n]*)\\1`, "m").exec(tt)) || void 0 === Ut ? void 0 : Ut[2];
+       const ZJ = null === (dJ = new RegExp(`(?:^|[{,])\\s*${BJ.replaceAll("$","\\$")}\\s*:\\s*(["'])([^"'\\n]*)\\1`, "m").exec(JJ)) || void 0 === dJ ? void 0 : dJ[2];
```

#### 688. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12767` → after: `L12767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12767) · [Before (L12767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12767)

```diff
-         Qt.add(`${Kt} has no ${Xt} called "${jt}" (${Et}).${tt?` Did you mean ${tt}?`:""}`)
+         xJ.add(`${nJ} has no ${yJ} called "${ZJ}" (${DJ}).${JJ?` Did you mean ${JJ}?`:""}`)
```

#### 689. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12773` → after: `L12773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12773) · [Before (L12773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12773)

```diff
-       const tt = Pt && vt().isStringLiteral(Pt) ? Pt : void 0,
+       const JJ = KJ && EJ().isStringLiteral(KJ) ? KJ : void 0,
```

#### 690. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12775-L12776` → after: `L12775-L12776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12775-L12776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12775-L12776) · [Before (L12775-L12776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12775-L12776)

```diff
-         bt = tt && !Jt ? `${Kt} has no ${Xt} called ${Gt=Zt,Gt.startsWith('"')?Gt:`"${Gt}"`}.` : `${Kt} can't take ${Zt} there.`;
-       Qt.add(`${bt}${jt?` Did you mean ${jt}?`:" Check Show Docs for what it takes."}`);
+         cJ = JJ && !iJ ? `${nJ} has no ${yJ} called ${MJ=OJ,MJ.startsWith('"')?MJ:`"${MJ}"`}.` : `${nJ} can't take ${OJ} there.`;
+       xJ.add(`${cJ}${ZJ?` Did you mean ${ZJ}?`:" Check Show Docs for what it takes."}`);
```

#### 691. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12781` → after: `L12781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12781) · [Before (L12781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12781)

```diff
-       Qt.add(`${Kt} needs ${yt} in ${Zt}: it takes ${fb(Dt,ut)}.`);
+       xJ.add(`${nJ} needs ${rJ} in ${OJ}: it takes ${Xc(PJ,lJ)}.`);
```

#### 692. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12785` → after: `L12785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12785) · [Before (L12785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12785)

```diff
-       Qt.add(`${Kt} can't take ${Zt} there: it takes ${fb(Dt,ut)}.`);
+       xJ.add(`${nJ} can't take ${OJ} there: it takes ${Xc(PJ,lJ)}.`);
```

#### 693. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12791` → after: `L12791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12791) · [Before (L12791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12791)

```diff
-       Qt.add(`${Kt} needs settings in { } there${tt?`, like ${tt}`:""}, not ${Zt}.`);
+       xJ.add(`${nJ} needs settings in { } there${JJ?`, like ${JJ}`:""}, not ${OJ}.`);
```

#### 694. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12796` → after: `L12796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12796) · [Before (L12796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12796)

```diff
-       wt = null !== (Rt = null === (zt = Dt.getResolvedSignature(dt)) || void 0 === zt || null === (lt = zt.parameters[ft]) || void 0 === lt ? void 0 : lt.name) && void 0 !== Rt ? Rt : "that part",
+       UJ = null !== (jJ = null === (IJ = PJ.getResolvedSignature(eJ)) || void 0 === IJ || null === (wJ = IJ.parameters[XJ]) || void 0 === wJ ? void 0 : wJ.name) && void 0 !== jJ ? jJ : "that part",
```

#### 695. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12799` → after: `L12799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12799) · [Before (L12799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12799)

```diff
-     "string" === kt ? Qt.add(`${Kt} needs ${wt} as text, but ${Zt} is ${tj} here.`) : "number" === kt ? Qt.add(`${Kt} needs ${wt} as a number, but ${Zt} is ${tj} here.`) : Qt.add(`${Kt} can't take ${Zt} there${ut?`: it takes ${fb(Dt,ut)}`:". Check Show Docs for what it takes"}.`)
+     "string" === fJ ? xJ.add(`${nJ} needs ${UJ} as text, but ${OJ} is ${oJ} here.`) : "number" === fJ ? xJ.add(`${nJ} needs ${UJ} as a number, but ${OJ} is ${oJ} here.`) : xJ.add(`${nJ} can't take ${OJ} there${lJ?`: it takes ${Xc(PJ,lJ)}`:". Check Show Docs for what it takes"}.`)
```

#### 696. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12814` → after: `L12814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12814) · [Before (L12814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12814)

```diff
-       Kt = null !== (bt = null === tt || void 0 === tt ? void 0 : tt[1]) && void 0 !== bt ? bt : null === tt || void 0 === tt ? void 0 : tt[2];
+       nJ = null !== (cJ = null === JJ || void 0 === JJ ? void 0 : JJ[1]) && void 0 !== cJ ? cJ : null === JJ || void 0 === JJ ? void 0 : JJ[2];
```

#### 697. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12816` → after: `L12816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12816) · [Before (L12816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12816)

```diff
-     if (Kt) jt.set(Kt, (null !== (dt = jt.get(Kt)) && void 0 !== dt ? dt : 0) + 1)
+     if (nJ) ZJ.set(nJ, (null !== (eJ = ZJ.get(nJ)) && void 0 !== eJ ? eJ : 0) + 1)
```

#### 698. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12820` → after: `L12820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12820) · [Before (L12820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12820)

```diff
-     return bt > 1 ? [`${jt} is in the code ${bt} times, so only the last one runs. Put them together in one ${jt}.`] : []
+     return cJ > 1 ? [`${ZJ} is in the code ${cJ} times, so only the last one runs. Put them together in one ${ZJ}.`] : []
```

#### 699. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12829` → after: `L12829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12829) · [Before (L12829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12829)

```diff
-       const dt = null !== (jt = null === (bt = Wt[tt]) || void 0 === bt ? void 0 : bt.trim()) && void 0 !== jt ? jt : "";
+       const eJ = null !== (ZJ = null === (cJ = WJ[JJ]) || void 0 === cJ ? void 0 : cJ.trim()) && void 0 !== ZJ ? ZJ : "";
```

#### 700. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12832` → after: `L12832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12832) · [Before (L12832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12832)

```diff
-         text: dt.length > 50 ? `${dt.slice(0,47)}...` : dt
+         text: eJ.length > 50 ? `${eJ.slice(0,47)}...` : eJ
```

#### 701. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12840` → after: `L12840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12840) · [Before (L12840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12840)

```diff
-       jt = new RegExp(`^(?:async\\s+)?function\\s*\\*?\\s*${tt}\\s*\\(|^${tt}\\s*=`),
+       ZJ = new RegExp(`^(?:async\\s+)?function\\s*\\*?\\s*${JJ}\\s*\\(|^${JJ}\\s*=`),
```

#### 702. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12844` → after: `L12844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12844) · [Before (L12844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12844)

```diff
-   const Jt = null !== (bt = null === (dt = /"([^"]+)"/.exec(tt)) || void 0 === dt ? void 0 : dt[1]) && void 0 !== bt ? bt : null === (qt = /^api\.[\w$]+/.exec(tt)) || void 0 === qt ? void 0 : qt[0];
+   const iJ = null !== (cJ = null === (eJ = /"([^"]+)"/.exec(JJ)) || void 0 === eJ ? void 0 : eJ[1]) && void 0 !== cJ ? cJ : null === (sJ = /^api\.[\w$]+/.exec(JJ)) || void 0 === sJ ? void 0 : sJ[0];
```

#### 703. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12848` → after: `L12848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12848) · [Before (L12848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12848)

```diff
-     It = null !== (Kt = pt.find((tt => !Vt.has(Wt[tt])))) && void 0 !== Kt ? Kt : pt[0];
+     RJ = null !== (nJ = SJ.find((JJ => !hJ.has(WJ[JJ])))) && void 0 !== nJ ? nJ : SJ[0];
```

#### 704. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12893` → after: `L12893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12893) · [Before (L12893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12893)

```diff
-     return [`Line ${jt.getLineAndCharacterOfPosition(tt.at).line+1} uses "CONFIG.${tt.name}", but CONFIG has no ${tt.name}, so it is undefined there. Add ${tt.name} to CONFIG.`]
+     return [`Line ${ZJ.getLineAndCharacterOfPosition(JJ.at).line+1} uses "CONFIG.${JJ.name}", but CONFIG has no ${JJ.name}, so it is undefined there. Add ${JJ.name} to CONFIG.`]
```

#### 705. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12899` → after: `L12899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12899) · [Before (L12899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12899)

```diff
-   const dt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] && !(void 0 !== jt.path && (0, nt.f)(jt.path)),
+   const eJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] && !(void 0 !== ZJ.path && (0, tJ.h)(ZJ.path)),
```

#### 706. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12933` → after: `L12933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12933) · [Before (L12933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12933)

```diff
-           bt(null !== (tt = qt.error) && void 0 !== tt ? tt : new Error("IndexedDB didn't open"))
+           cJ(null !== (JJ = sJ.error) && void 0 !== JJ ? JJ : new Error("IndexedDB didn't open"))
```

#### 707. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12982` → after: `L12982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12982) · [Before (L12982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12982)

```diff
-           Qt = bt(void 0 === Ct.result ? dt : Ct.result), Dt.put(Qt, jt)
+           xJ = cJ(void 0 === FJ.result ? eJ : FJ.result), PJ.put(xJ, ZJ)
```

#### 708. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12986` → after: `L12986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12986) · [Before (L12986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12986)

```diff
-   }(aW.e),
+   }(iW.h),
```

#### 709. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12989` → after: `L12989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12989) · [Before (L12989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12989)

```diff
-       this.store = tt, this.signal = jt, this.tJ = new Map
+       this.store = JJ, this.signal = ZJ, this.Ih = new Map
```

#### 710. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12996-L12997` → after: `L12996-L12997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12996-L12997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L12996-L12997) · [Before (L12996-L12997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L12996-L12997)

```diff
-         this.tJ.set(tt, dt), dt.then(jt)
-       }))) && void 0 !== bt ? bt : () => {}
+         this.Ih.set(JJ, eJ), eJ.then(ZJ)
+       }))) && void 0 !== cJ ? cJ : () => {}
```

#### 711. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13026` → after: `L13026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13026) · [Before (L13026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13026)

```diff
-       this.tJ.set(tt, Wt.then((tt => {
+       this.Ih.set(JJ, WJ.then((JJ => {
```

#### 712. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13045` → after: `L13045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13045) · [Before (L13045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13045)

```diff
-       this.tJ.set(tt, dt.then((tt => {
+       this.Ih.set(JJ, eJ.then((JJ => {
```

#### 713. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13062` → after: `L13062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13062) · [Before (L13062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13062)

```diff
-           snapshots: await this.store.update(this.storeKey(tt), (tt => jt(GQ(tt) ? tt : null))),
+           snapshots: await this.store.update(this.storeKey(JJ), (JJ => ZJ(OF(JJ) ? JJ : null))),
```

#### 714. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13073` → after: `L13073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13073) · [Before (L13073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13073)

```diff
-       return this.store.getItem(this.storeKey(tt)).then((tt => GQ(tt) ? tt : null)).catch((() => null))
+       return this.store.getItem(this.storeKey(JJ)).then((JJ => OF(JJ) ? JJ : null)).catch((() => null))
```

#### 715. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13076-L13077` → after: `L13076-L13077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13076-L13077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13076-L13077) · [Before (L13076-L13077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13076-L13077)

```diff
-       let jt = this.tJ.get(tt);
-       return jt || (jt = this.store.getItem(this.storeKey(tt)).then((tt => GQ(tt) ? tt : [])).catch((() => [])), this.tJ.set(tt, jt)), jt
+       let ZJ = this.Ih.get(JJ);
+       return ZJ || (ZJ = this.store.getItem(this.storeKey(JJ)).then((JJ => OF(JJ) ? JJ : [])).catch((() => [])), this.Ih.set(JJ, ZJ)), ZJ
```

#### 716. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13080` → after: `L13080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13080) · [Before (L13080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13080)

```diff
-       return `worldCodeAiHistory:${tt}`
+       return `worldCodeAiHistory:${JJ}`
```

#### 717. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13085` → after: `L13085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13085) · [Before (L13085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13085)

```diff
-       this.store = tt, this.signal = jt, this.tJ = new Map
+       this.store = JJ, this.signal = ZJ, this.Ih = new Map
```

#### 718. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13093` → after: `L13093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13093) · [Before (L13093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13093)

```diff
-           return null !== (bt = await this.read(tt)) && void 0 !== bt ? bt : jt
+           return null !== (cJ = await this.read(JJ)) && void 0 !== cJ ? cJ : ZJ
```

#### 719. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13095-L13096` → after: `L13095-L13096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13095-L13096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13095-L13096) · [Before (L13095-L13096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13095-L13096)

```diff
-         this.tJ.set(tt, dt), dt.then(jt)
-       }))) && void 0 !== bt ? bt : () => {}
+         this.Ih.set(JJ, eJ), eJ.then(ZJ)
+       }))) && void 0 !== cJ ? cJ : () => {}
```

#### 720. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13102` → after: `L13102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13102) · [Before (L13102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13102)

```diff
-       return this.update(tt, (tt => tt.includes(jt) || tt.length >= 8 ? tt : [...tt, jt]))
+       return this.update(JJ, (JJ => JJ.includes(ZJ) || JJ.length >= 8 ? JJ : [...JJ, ZJ]))
```

#### 721. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13114` → after: `L13114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13114) · [Before (L13114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13114)

```diff
-         const qt = jt(null !== (dt = await this.read(tt)) && void 0 !== dt ? dt : bt);
+         const sJ = ZJ(null !== (eJ = await this.read(JJ)) && void 0 !== eJ ? eJ : cJ);
```

#### 722. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13117` → after: `L13117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13117) · [Before (L13117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13117)

```diff
-       this.tJ.set(tt, dt);
+       this.Ih.set(JJ, eJ);
```

#### 723. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13125-L13126` → after: `L13125-L13126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13125-L13126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13125-L13126) · [Before (L13125-L13126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13125-L13126)

```diff
-       let jt = this.tJ.get(tt);
-       return jt || (jt = this.read(tt).then((tt => null !== tt && void 0 !== tt ? tt : [])), this.tJ.set(tt, jt)), jt
+       let ZJ = this.Ih.get(JJ);
+       return ZJ || (ZJ = this.read(JJ).then((JJ => null !== JJ && void 0 !== JJ ? JJ : [])), this.Ih.set(JJ, ZJ)), ZJ
```

#### 724. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13129` → after: `L13129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13129) · [Before (L13129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13129)

```diff
-       return `worldCodeAiNotes:${tt}`
+       return `worldCodeAiNotes:${JJ}`
```

#### 725. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13141` → after: `L13141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13141) · [Before (L13141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13141)

```diff
-         return null !== (jt = null === (bt = qt(tt)) || void 0 === bt ? void 0 : bt.content) && void 0 !== jt ? jt : ""
+         return null !== (ZJ = null === (cJ = sJ(JJ)) || void 0 === cJ ? void 0 : cJ.content) && void 0 !== ZJ ? ZJ : ""
```

#### 726. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13149-L13150` → after: `L13149-L13150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13149-L13150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13149-L13150) · [Before (L13149-L13150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13149-L13150)

```diff
-       itemNames: null !== (tt = null === (jt = qt("itemNames")) || void 0 === jt ? void 0 : jt.raw) && void 0 !== tt ? tt : "",
-       blockNames: null !== (bt = null === (dt = qt("blockNames")) || void 0 === dt ? void 0 : dt.raw) && void 0 !== bt ? bt : "",
+       itemNames: null !== (JJ = null === (ZJ = sJ("itemNames")) || void 0 === ZJ ? void 0 : ZJ.raw) && void 0 !== JJ ? JJ : "",
+       blockNames: null !== (cJ = null === (eJ = sJ("blockNames")) || void 0 === eJ ? void 0 : eJ.raw) && void 0 !== cJ ? cJ : "",
```

#### 727. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13192` → after: `L13192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13192) · [Before (L13192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13192)

```diff
-       ...Ea.f,
+       ...mx.c,
```

#### 728. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13233` → after: `L13233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13233) · [Before (L13233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13233)

```diff
-   return Object.entries(null !== (bt = tt.leftFiles) && void 0 !== bt ? bt : {}).every((tt => {
+   return Object.entries(null !== (cJ = JJ.leftFiles) && void 0 !== cJ ? cJ : {}).every((JJ => {
```

#### 729. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13236` → after: `L13236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13236) · [Before (L13236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13236)

```diff
-     return (null !== (bt = jt[dt]) && void 0 !== bt ? bt : "") === qt
+     return (null !== (cJ = ZJ[eJ]) && void 0 !== cJ ? cJ : "") === sJ
```

#### 730. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13245-L13246` → after: `L13245-L13246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13245-L13246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13245-L13246) · [Before (L13245-L13246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13245-L13246)

```diff
-     return bt.length > 0 && bt.every((tt => void 0 !== tt && (void 0 === jt || jt.some((jt => ga(jt, [tt]) !== jt))))) ? bt : void 0
-   }(null !== (jt = tt.warnings) && void 0 !== jt ? jt : [], tt.changes.map((tt => tt.after)))
+     return cJ.length > 0 && cJ.every((JJ => void 0 !== JJ && (void 0 === ZJ || ZJ.some((ZJ => Bx(ZJ, [JJ]) !== ZJ))))) ? cJ : void 0
+   }(null !== (ZJ = JJ.warnings) && void 0 !== ZJ ? ZJ : [], JJ.changes.map((JJ => JJ.after)))
```

#### 731. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13272` → after: `L13272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13272) · [Before (L13272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13272)

```diff
-     et = null !== (jt = pt.warnings) && void 0 !== jt ? jt : [],
+     kJ = null !== (ZJ = SJ.warnings) && void 0 !== ZJ ? ZJ : [],
```

#### 732. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13275` → after: `L13275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13275) · [Before (L13275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13275)

```diff
-     xt = null !== (bt = null === (qt = pt.swappedTo) || void 0 === qt ? void 0 : qt[0]) && void 0 !== bt ? bt : Ut ? null !== (Qt = null === (Ct = /"([^"]+)"/.exec(et[0])) || void 0 === Ct ? void 0 : Ct[1]) && void 0 !== Qt ? Qt : null === (Jt = /^api\.[\w$]+/.exec(et[0])) || voi … [truncated]
+     YJ = null !== (cJ = null === (sJ = SJ.swappedTo) || void 0 === sJ ? void 0 : sJ[0]) && void 0 !== cJ ? cJ : dJ ? null !== (xJ = null === (FJ = /"([^"]+)"/.exec(kJ[0])) || void 0 === FJ ? void 0 : FJ[1]) && void 0 !== xJ ? xJ : null === (iJ = /^api\.[\w$]+/.exec(kJ[0])) || voi … [truncated]
```

#### 733. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13280` → after: `L13280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13280) · [Before (L13280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13280)

```diff
-       return new Map((null !== (tt = pt.warnings) && void 0 !== tt ? tt : []).map((tt => [tt, 1 === pt.changes.length && jt ? UJ(tt, jt) : void 0])))
+       return new Map((null !== (JJ = SJ.warnings) && void 0 !== JJ ? JJ : []).map((JJ => [JJ, 1 === SJ.changes.length && ZJ ? Kh(JJ, ZJ) : void 0])))
```

#### 734. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13284` → after: `L13284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13284) · [Before (L13284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13284)

```diff
-       return null !== (jt = null === (bt = Zt.get(tt)) || void 0 === bt ? void 0 : bt.line) && void 0 !== jt ? jt : tt
+       return null !== (ZJ = null === (cJ = OJ.get(JJ)) || void 0 === cJ ? void 0 : cJ.line) && void 0 !== ZJ ? ZJ : JJ
```

#### 735. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13293` → after: `L13293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13293) · [Before (L13293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13293)

```diff
-     Et((tt => 0 === tt.size ? tt : new Set))
+     DJ((JJ => 0 === JJ.size ? JJ : new Set))
```

#### 736. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13305` → after: `L13305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13305) · [Before (L13305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13305)

```diff
-         const bt = new Set((null !== (jt = Lt.get(tt.path)) && void 0 !== jt ? jt : []).filter((jt => !Xt.has(`${tt.path}:${jt.index}`))).map((tt => tt.index))),
+         const cJ = new Set((null !== (ZJ = mJ.get(JJ.path)) && void 0 !== ZJ ? ZJ : []).filter((ZJ => !yJ.has(`${JJ.path}:${ZJ.index}`))).map((JJ => JJ.index))),
```

#### 737. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13311` → after: `L13311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13311) · [Before (L13311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13311)

```diff
-             return `${dt.join("\n")}${qt}`
+             return `${eJ.join("\n")}${sJ}`
```

#### 738. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13333` → after: `L13333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13333) · [Before (L13333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13333)

```diff
-       title: qj ? `Editing code: ${Kj}` : `Code change: ${Kj}`,
+       title: eZ ? `Editing code: ${sZ}` : `Code change: ${sZ}`,
```

#### 739. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13353` → after: `L13353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13353) · [Before (L13353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13353)

```diff
-           }(bj ? null !== (jt = bj.find((jt => jt.path === tt.path))) && void 0 !== jt ? jt : {
+           }(ZZ ? null !== (ZJ = ZZ.find((ZJ => ZJ.path === JJ.path))) && void 0 !== ZJ ? ZJ : {
```

#### 740. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13356` → after: `L13356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13356) · [Before (L13356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13356)

```diff
-           } : tt), Kt = null !== (bt = Lt.get(tt.path)) && void 0 !== bt ? bt : [], Dt = "offered" !== Mt && "applied" !== Mt || "" === tt.before ? [] : function(tt, jt) {
+           } : JJ), nJ = null !== (cJ = mJ.get(JJ.path)) && void 0 !== cJ ? cJ : [], PJ = "offered" !== vJ && "applied" !== vJ || "" === JJ.before ? [] : function(JJ, ZJ) {
```

#### 741. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13369` → after: `L13369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13369) · [Before (L13369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13369)

```diff
-                 children: 1 === dt ? "1 line added" : `${dt} lines added`
+                 children: 1 === eJ ? "1 line added" : `${eJ} lines added`
```

#### 742. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13377-L13379` → after: `L13377-L13379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13377-L13379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13377-L13379) · [Before (L13377-L13379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13377-L13379)

```diff
-                 const bt = `${tt.path}:${jt.index}`,
-                   dt = [jt.added.length > 0 ? `+${jt.added.length}` : "", jt.removed.length > 0 ? `\u2212${jt.removed.length}` : ""].filter(Boolean).join(" "),
-                   qt = [jt.added.length > 0 ? `${jt.added.length} ${1===jt.added.length?"line":"lines"} added` : "", jt.removed.length > 0 ? `${jt.removed.length} taken out` : ""].filter(Boolean).join(", ");
+                 const cJ = `${JJ.path}:${ZJ.index}`,
+                   eJ = [ZJ.added.length > 0 ? `+${ZJ.added.length}` : "", ZJ.removed.length > 0 ? `\u2212${ZJ.removed.length}` : ""].filter(Boolean).join(" "),
+                   sJ = [ZJ.added.length > 0 ? `${ZJ.added.length} ${1===ZJ.added.length?"line":"lines"} added` : "", ZJ.removed.length > 0 ? `${ZJ.removed.length} taken out` : ""].filter(Boolean).join(", ");
```

#### 743. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13405` → after: `L13405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13405) · [Before (L13405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13405)

```diff
-                       children: `${dt} ${jt.added.length+jt.removed.length===1?"line":"lines"}`
+                       children: `${eJ} ${ZJ.added.length+ZJ.removed.length===1?"line":"lines"}`
```

#### 744. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13421` → after: `L13421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13421) · [Before (L13421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13421)

```diff
-               children: wt ? `Hide the ${Kt.length} parts` : `Show the ${Kt.length} parts that went in`
+               children: UJ ? `Hide the ${nJ.length} parts` : `Show the ${nJ.length} parts that went in`
```

#### 745. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13434` → after: `L13434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13434) · [Before (L13434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13434)

```diff
-               }, `${tt.path}:${jt.index}`)))
+               }, `${JJ.path}:${ZJ.index}`)))
```

#### 746. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13444` → after: `L13444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13444) · [Before (L13444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13444)

```diff
-                 const bt = null !== (jt = IC(tt)) && void 0 !== jt ? jt : vC(tt);
+                 const cJ = null !== (ZJ = qi(JJ)) && void 0 !== ZJ ? ZJ : Qi(JJ);
```

#### 747. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13446` → after: `L13446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13446) · [Before (L13446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13446)

```diff
-               })).join(", "), Dt.length > 6 ? ` and ${Dt.length-6} more` : "", ".", " ", (0, Wt.jsx)("code", {
+               })).join(", "), PJ.length > 6 ? ` and ${PJ.length-6} more` : "", ".", " ", (0, WJ.jsx)("code", {
```

#### 748. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13471-L13472` → after: `L13471-L13472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13471-L13472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13471-L13472) · [Before (L13471-L13472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13471-L13472)

```diff
-           children: ht ? 1 === Pt ? `${ut?`Line ${ut.line}`:"This line"} ${Gt?"will":"would"} never work:` : `${Pt} lines ${Gt?"will":"would"} never work:` : 1 === Pt ? `${ut?`Line ${ut.line}`:"This line"} ${Gt?"will":"would"} break:` : `${Pt} lines ${Gt?"will":"would"} break:`
-         }), (st ? et : et.slice(0, 1)).map(((tt, jt, bt) => {
+           children: uJ ? 1 === KJ ? `${lJ?`Line ${lJ.line}`:"This line"} ${MJ?"will":"would"} never work:` : `${KJ} lines ${MJ?"will":"would"} never work:` : 1 === KJ ? `${lJ?`Line ${lJ.line}`:"This line"} ${MJ?"will":"would"} break:` : `${KJ} lines ${MJ?"will":"would"} break:`
+         }), (VJ ? kJ : kJ.slice(0, 1)).map(((JJ, ZJ, cJ) => {
```

#### 749. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13479` → after: `L13479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13479) · [Before (L13479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13479)

```diff
-               children: [Pt > 1 && `Line ${Kt.line}: `, (0, Wt.jsx)("code", {
+               children: [KJ > 1 && `Line ${nJ.line}: `, (0, WJ.jsx)("code", {
```

#### 750. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13483` → after: `L13483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13483) · [Before (L13483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13483)

```diff
-               children: !Kt || 1 !== Pt && xJ(tt) ? tt : hJ(tt)
+               children: !nJ || 1 !== KJ && Nh(JJ) ? JJ : yh(JJ)
```

#### 751. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13494` → after: `L13494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13494) · [Before (L13494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13494)

```diff
-         ...gt ? {} : Ea.f,
+         ...NJ ? {} : mx.c,
```

#### 752. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13506` → after: `L13506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13506) · [Before (L13506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13506)

```diff
-         children: Ot ? Ot.codeBlock ? "Apply in that code block" : "Apply in World Code" : ft && jj < kt ? `Apply ${jj} of ${kt} changes` : Ut ? "Apply anyway" : "Apply to my code"
+         children: HJ ? HJ.codeBlock ? "Apply in that code block" : "Apply in World Code" : XJ && JZ < fJ ? `Apply ${JZ} of ${fJ} changes` : dJ ? "Apply anyway" : "Apply to my code"
```

#### 753. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13520` → after: `L13520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13520) · [Before (L13520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13520)

```diff
-           ...Ea.f,
+           ...mx.c,
```

#### 754. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13621` → after: `L13621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13621) · [Before (L13621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13621)

```diff
-       title: dt ? "That change didn't work, so your code is the same." : 1 === bt.length ? "One part didn't work, so it's left out." : `${bt.length} parts didn't work, so they're left out.`,
+       title: eJ ? "That change didn't work, so your code is the same." : 1 === cJ.length ? "One part didn't work, so it's left out." : `${cJ.length} parts didn't work, so they're left out.`,
```

#### 755. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13629` → after: `L13629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13629) · [Before (L13629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13629)

```diff
-           children: Ct.text.split("\n").length > 4 ? `${Ct.text.split("\n").slice(0,4).join("\n")}\n\u2026` : Ct.text
+           children: FJ.text.split("\n").length > 4 ? `${FJ.text.split("\n").slice(0,4).join("\n")}\n\u2026` : FJ.text
```

#### 756. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13637` → after: `L13637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13637) · [Before (L13637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13637)

```diff
-         ...Ea.f,
+         ...mx.c,
```

#### 757. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13683` → after: `L13683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13683) · [Before (L13683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13683)

```diff
-         return `Not answered: ${dt} didn't accept your key.`;
+         return `Not answered: ${eJ} didn't accept your key.`;
```

#### 758. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13685` → after: `L13685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13685) · [Before (L13685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13685)

```diff
-         return `Not answered: ${dt} couldn't find ${bt}.`;
+         return `Not answered: ${eJ} couldn't find ${cJ}.`;
```

#### 759. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13687` → after: `L13687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13687) · [Before (L13687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13687)

```diff
-         return `Not answered: ${dt} stopped your key for now.`;
+         return `Not answered: ${eJ} stopped your key for now.`;
```

#### 760. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13689` → after: `L13689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13689) · [Before (L13689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13689)

```diff
-         return `Not answered: too many requests to ${bt}.`;
+         return `Not answered: too many requests to ${cJ}.`;
```

#### 761. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13691` → after: `L13691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13691) · [Before (L13691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13691)

```diff
-         return `Not answered: ${bt} took too long.`;
+         return `Not answered: ${cJ} took too long.`;
```

#### 762. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13693` → after: `L13693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13693) · [Before (L13693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13693)

```diff
-         return `Not answered: couldn't reach ${dt}.`;
+         return `Not answered: couldn't reach ${eJ}.`;
```

#### 763. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13695` → after: `L13695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13695) · [Before (L13695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13695)

```diff
-         return `Not answered: ${dt} doesn't work from where you are.`;
+         return `Not answered: ${eJ} doesn't work from where you are.`;
```

#### 764. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13699` → after: `L13699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13699) · [Before (L13699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13699)

```diff
-         return `Not answered: ${bt} couldn't be used.`
+         return `Not answered: ${cJ} couldn't be used.`
```

#### 765. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13705` → after: `L13705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13705) · [Before (L13705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13705)

```diff
-   return `Add this to my World Code:\n\`\`\`js\n${tt.join("\n").replace(/\s*$/,"\n")}\`\`\``
+   return `Add this to my World Code:\n\`\`\`js\n${JJ.join("\n").replace(/\s*$/,"\n")}\`\`\``
```

#### 766. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13710` → after: `L13710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13710) · [Before (L13710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13710)

```diff
-   return `${Math.floor(jt/60)}:${String(jt%60).padStart(2,"0")}`
+   return `${Math.floor(ZJ/60)}:${String(ZJ%60).padStart(2,"0")}`
```

#### 767. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13722` → after: `L13722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13722) · [Before (L13722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13722)

```diff
-   const dt = (qt = bt.phase, Dt = null !== (jt = bt.reasoningChars) && void 0 !== jt ? jt : 0, "screening" === qt ? 3 : "writing" === qt ? 2 : "thinking" === qt && Dt >= 400 ? 1 : 0);
+   const eJ = (sJ = cJ.phase, PJ = null !== (ZJ = cJ.reasoningChars) && void 0 !== ZJ ? ZJ : 0, "screening" === sJ ? 3 : "writing" === sJ ? 2 : "thinking" === sJ && PJ >= 400 ? 1 : 0);
```

#### 768. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13726` → after: `L13726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13726) · [Before (L13726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13726)

```diff
-     children: (Qt = !bt.skipsSafetyCheck, Qt ? XC : XC.filter((tt => "Safety check" !== tt))).map(((tt, jt) => (0, Wt.jsx)("li", {
+     children: (xJ = !cJ.skipsSafetyCheck, xJ ? fi : fi.filter((JJ => "Safety check" !== JJ))).map(((JJ, ZJ) => (0, WJ.jsx)("li", {
```

#### 769. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13728` → after: `L13728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13728) · [Before (L13728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13728)

```diff
-       children: jt < dt ? `\u2713 ${tt}` : tt
+       children: ZJ < eJ ? `\u2713 ${JJ}` : JJ
```

#### 770. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13773` → after: `L13773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13773) · [Before (L13773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13773)

```diff
-         const jt = "function" === typeof tt ? tt : () => tt;
+         const ZJ = "function" === typeof JJ ? JJ : () => JJ;
```

#### 771. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13779` → after: `L13779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13779) · [Before (L13779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13779)

```diff
-     const [Jj, Vj] = (0, dt.useState)(null), [pj, Ij] = (0, dt.useState)([]), [Tj, nj] = (0, dt.useState)(!1), [oj, rj] = (0, dt.useState)([]), [ij, Rj] = (0, dt.useState)(!1), [zj, lj] = (0, dt.useState)(!1), [Bj, Yj] = (0, dt.useState)(null), [Nj, vj] = (0, dt.useState)(!1), [O … [truncated]
+     const [iZ, hZ] = (0, eJ.useState)(null), [SZ, RZ] = (0, eJ.useState)([]), [CZ, tZ] = (0, eJ.useState)(!1), [gZ, pZ] = (0, eJ.useState)([]), [qZ, jZ] = (0, eJ.useState)(!1), [IZ, wZ] = (0, eJ.useState)(!1), [LZ, AZ] = (0, eJ.useState)(null), [bZ, EZ] = (0, eJ.useState)(!1), [H … [truncated]
```

#### 772. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13782` → after: `L13782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13782) · [Before (L13782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13782)

```diff
-         const jt = JSON.parse(null !== (tt = localStorage.getItem(wC)) && void 0 !== tt ? tt : "{}");
+         const ZJ = JSON.parse(null !== (JJ = localStorage.getItem(ch)) && void 0 !== JJ ? JJ : "{}");
```

#### 773. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13799` → after: `L13799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13799) · [Before (L13799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13799)

```diff
-       [Lj, kj] = (0, dt.useState)(null !== (jt = qj.dismissedErrorCounts.get(ut.key)) && void 0 !== jt ? jt : 0),
+       [mZ, fZ] = (0, eJ.useState)(null !== (ZJ = eZ.dismissedErrorCounts.get(lJ.key)) && void 0 !== ZJ ? ZJ : 0),
```

#### 774. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13807-L13808` → after: `L13807-L13808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13807-L13808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13807-L13808) · [Before (L13807-L13808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13807-L13808)

```diff
-       ab = (0, mQ.n)(gt),
-       Qb = null !== Wb && void 0 !== Wb ? Wb : null === ab || void 0 === ab ? void 0 : ab.entryId,
+       Pc = (0, MF.r)(NJ),
+       xc = null !== nc && void 0 !== nc ? nc : null === Pc || void 0 === Pc ? void 0 : Pc.entryId,
```

#### 775. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13860` → after: `L13860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13860) · [Before (L13860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13860)

```diff
-           qt = Math.max(qt, Math.min(Wt, jt ? dt(jt) - bt : dt(Qt)))
+           sJ = Math.max(sJ, Math.min(WJ, ZJ ? eJ(ZJ) - cJ : eJ(xJ)))
```

#### 776. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13921` → after: `L13921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13921) · [Before (L13921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13921)

```diff
-     const Yb = null !== (qt = null === (It = Wj.findLast((tt => tt.target.key === ut.key))) || void 0 === It ? void 0 : It.retryAt) && void 0 !== qt ? qt : 0,
+     const Ac = null !== (sJ = null === (RJ = nZ.findLast((JJ => JJ.target.key === lJ.key))) || void 0 === RJ ? void 0 : RJ.retryAt) && void 0 !== sJ ? sJ : 0,
```

#### 777. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13951` → after: `L13951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13951) · [Before (L13951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13951)

```diff
-         return null !== (bt = dt) && void 0 !== bt ? bt : Ya(tt)
+         return null !== (cJ = eJ) && void 0 !== cJ ? cJ : Hx(JJ)
```

#### 778. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13991` → after: `L13991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L13991) · [Before (L13991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L13991)

```diff
-           about: Wt = (null !== jt && void 0 !== jt ? jt : tt.trim()),
+           about: WJ = (null !== ZJ && void 0 !== ZJ ? ZJ : JJ.trim()),
```

#### 779. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14016` → after: `L14016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14016) · [Before (L14016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14016)

```diff
-             } = await Promise.resolve().then((() => bt(1461)));
+             } = await Promise.resolve().then((() => cJ(1427)));
```

#### 780. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14032` → after: `L14032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14032) · [Before (L14032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14032)

```diff
-         const Mt = null !== It && void 0 !== It ? It : Nj && !Vt && void 0 === ot && void 0 === rt;
+         const vJ = null !== RJ && void 0 !== RJ ? RJ : bZ && !hJ && void 0 === gJ && void 0 === pJ;
```

#### 781. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14036` → after: `L14036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14036) · [Before (L14036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14036)

```diff
-         const Ht = null !== (dt = null !== Nt && void 0 !== Nt ? Nt : null === Ot || void 0 === Ot ? void 0 : Ot.openPath) && void 0 !== dt ? dt : st;
+         const zJ = null !== (eJ = null !== bJ && void 0 !== bJ ? bJ : null === HJ || void 0 === HJ ? void 0 : HJ.openPath) && void 0 !== eJ ? eJ : VJ;
```

#### 782. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14041` → after: `L14041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14041) · [Before (L14041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14041)

```diff
-           xt = Gt && !Tt.c.get(),
+           YJ = MJ && !CJ.g.get(),
```

#### 783. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14054` → after: `L14054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14054) · [Before (L14054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14054)

```diff
-           ft = (Lt < 0 ? Wj : Wj.slice(0, Lt)).filter((tt => !tt.isNotice && !tt.leftOut && Hb(tt) && (xt || !tt.isUnchecked))).slice(-4).map((tt => ({
+           XJ = (mJ < 0 ? nZ : nZ.slice(0, mJ)).filter((JJ => !JJ.isNotice && !JJ.leftOut && zc(JJ) && (YJ || !JJ.isUnchecked))).slice(-4).map((JJ => ({
```

#### 784. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14056` → after: `L14056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14056) · [Before (L14056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14056)

```diff
-             text: tt.question ? `${tt.text}\n${tt.question.question}` : tt.text
+             text: JJ.question ? `${JJ.text}\n${JJ.question.question}` : JJ.text
```

#### 785. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14059` → after: `L14059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14059) · [Before (L14059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14059)

```diff
-           At = void 0 === Ct ? void 0 === jt ? St : void 0 : null !== Ct && void 0 !== Ct ? Ct : void 0,
+           TJ = void 0 === FJ ? void 0 === ZJ ? aJ : void 0 : null !== FJ && void 0 !== FJ ? FJ : void 0,
```

#### 786. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14062` → after: `L14062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14062) · [Before (L14062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14062)

```diff
-           dj = tj ? jj : void 0;
+           cZ = oJ ? JZ : void 0;
```

#### 787. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14075` → after: `L14075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14075) · [Before (L14075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14075)

```diff
-             text: tt ? St : null !== jt && void 0 !== jt ? jt : St,
+             text: JJ ? aJ : null !== ZJ && void 0 !== ZJ ? ZJ : aJ,
```

#### 788. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14148` → after: `L14148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14148) · [Before (L14148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14148)

```diff
-               if (!Xt && !Ut || xt) return null !== vt && void 0 !== vt ? vt : St;
+               if (!yJ && !dJ || YJ) return null !== EJ && void 0 !== EJ ? EJ : aJ;
```

#### 789. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14174` → after: `L14174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14174) · [Before (L14174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14174)

```diff
-           let Ct = yt || ht ? null !== vt && void 0 !== vt ? vt : St : await Kt();
+           let FJ = rJ || uJ ? null !== EJ && void 0 !== EJ ? EJ : aJ : await nJ();
```

#### 790. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14176` → after: `L14176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14176) · [Before (L14176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14176)

```diff
-           const pt = null !== (nj = null === Ot || void 0 === Ot ? void 0 : Ot.files) && void 0 !== nj ? nj : ib.current,
+           const SJ = null !== (tZ = null === HJ || void 0 === HJ ? void 0 : HJ.files) && void 0 !== tZ ? tZ : qc.current,
```

#### 791. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14196` → after: `L14196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14196) · [Before (L14196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14196)

```diff
-                 outline: (Hj = aj(It, new Set(AJ().callbackNames())), [Hj.callbacks.length > 0 ? `Callbacks: ${Hj.callbacks.join(", ")}` : "", Hj.commands.length > 0 ? `Commands: ${Hj.commands.join(", ")}` : "", Hj.functions.length > 0 ? `Functions: ${Hj.functions.join(", ")}` :  … [truncated]
+                 outline: (zZ = PZ(RJ, new Set(eS().callbackNames())), [zZ.callbacks.length > 0 ? `Callbacks: ${zZ.callbacks.join(", ")}` : "", zZ.commands.length > 0 ? `Commands: ${zZ.commands.join(", ")}` : "", zZ.functions.length > 0 ? `Functions: ${zZ.functions.join(", ")}` :  … [truncated]
```

#### 792. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14203-L14204` → after: `L14203-L14204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14203-L14204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14203-L14204) · [Before (L14203-L14204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14203-L14204)

```diff
-               const bt = `${tt.format} ${tt.nativeTools}`,
-                 dt = null !== (jt = ct.get(bt)) && void 0 !== jt ? jt : eq(AJ(), Tt, tt);
+               const cJ = `${JJ.format} ${JJ.nativeTools}`,
+                 eJ = null !== (ZJ = QJ.get(cJ)) && void 0 !== ZJ ? ZJ : ks(eS(), CJ, JJ);
```

#### 793. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14243` → after: `L14243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14243) · [Before (L14243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14243)

```diff
-               const Dt = (0, it.d)(3e4, Kt.signal);
+               const PJ = (0, qJ.b)(3e4, nJ.signal);
```

#### 794. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14269` → after: `L14269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14269) · [Before (L14269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14269)

```diff
-                 Qt || (console.warn(`World Code AI: ${OK.name} couldn't be reached`, Vt), lK.KJ(OK.name, Dt.signal.aborted ? "timeout" : "network"))
+                 xJ || (console.warn(`World Code AI: ${an.name} couldn't be reached`, hJ), Ln.Eh(an.name, PJ.signal.aborted ? "timeout" : "network"))
```

#### 795. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14317` → after: `L14317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14317) · [Before (L14317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14317)

```diff
-           }, lj = (Mj = null === (rj = cD.getState().status) || void 0 === rj ? void 0 : rj.provider, vD[null !== Mj && void 0 !== Mj ? Mj : "ovh"]), Bj = tt => {
+           }, wZ = (vZ = null === (pZ = kP.getState().status) || void 0 === pZ ? void 0 : pZ.provider, vP[null !== vZ && void 0 !== vZ ? vZ : "ovh"]), LZ = JJ => {
```

#### 796. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14337` → after: `L14337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14337) · [Before (L14337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14337)

```diff
-             const dt = Lt < 0 ? Wj : Wj.slice(0, Lt),
+             const eJ = mJ < 0 ? nZ : nZ.slice(0, mJ),
```

#### 797. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14349` → after: `L14349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14349) · [Before (L14349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14349)

```diff
-                 pn: eq(AJ(), Tt, Vt, {
+                 lg: ks(eS(), CJ, hJ, {
```

#### 798. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14351` → after: `L14351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14351) · [Before (L14351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14351)

```diff
-                   pn: !0
+                   lg: !0
```

#### 799. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14353` → after: `L14353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14353) · [Before (L14353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14353)

```diff
-                 toolResults: [...(null !== Jt && void 0 !== Jt ? Jt : []).flatMap((tt => tt.call ? [{
+                 toolResults: [...(null !== iJ && void 0 !== iJ ? iJ : []).flatMap((JJ => JJ.call ? [{
```

#### 800. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14356` → after: `L14356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14356) · [Before (L14356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14356)

```diff
-                 }] : [])), ...(null !== (tt = Tt.lookups) && void 0 !== tt ? tt : []).flatMap((tt => tt.call ? [{
+                 }] : [])), ...(null !== (JJ = CJ.lookups) && void 0 !== JJ ? JJ : []).flatMap((JJ => JJ.call ? [{
```

#### 801. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14358` → after: `L14358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14358) · [Before (L14358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14358)

```diff
-                   text: `${tt.about}:\n${tt.text}`
+                   text: `${JJ.about}:\n${JJ.text}`
```

#### 802. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14366` → after: `L14366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14366) · [Before (L14366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14366)

```diff
-                   pn: Wt,
+                   lg: WJ,
```

#### 803. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14375` → after: `L14375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14375) · [Before (L14375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14375)

```diff
-                   Tt = null !== Wt && void 0 !== Wt ? Wt : jt[jt.length - 1],
+                   CJ = null !== WJ && void 0 !== WJ ? WJ : ZJ[ZJ.length - 1],
```

#### 804. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14475` → after: `L14475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14475) · [Before (L14475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14475)

```diff
-               content: (Sj = null === dj || void 0 === dj || null === (ij = dj.cutShort) || void 0 === ij ? void 0 : ij.cutCall, "Your answer was cut short. Continue exactly where you stopped, from the next character: don't repeat anything or start again, and add nothing before i … [truncated]
+               content: (aZ = null === cZ || void 0 === cZ || null === (qZ = cZ.cutShort) || void 0 === qZ ? void 0 : qZ.cutCall, "Your answer was cut short. Continue exactly where you stopped, from the next character: don't repeat anything or start again, and add nothing before i … [truncated]
```

#### 805. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14501` → after: `L14501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14501) · [Before (L14501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14501)

```diff
-                 model: Ut.name ? `${Ut.name} \xb7 ${Ut.model.name}` : Ut.model.name
+                 model: dJ.name ? `${dJ.name} \xb7 ${dJ.model.name}` : dJ.model.name
```

#### 806. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14524` → after: `L14524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14524) · [Before (L14524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14524)

```diff
-               }, mj = null !== (Rj = lj.callFormat) && void 0 !== Rj ? Rj : "simple", Gj = {
+               }, GZ = null !== (jZ = wZ.callFormat) && void 0 !== jZ ? jZ : "simple", MZ = {
```

#### 807. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14550` → after: `L14550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14550) · [Before (L14550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14550)

```diff
-                   return !Number.isFinite(bt) || bt <= 0 ? tt : {
+                   return !Number.isFinite(cJ) || cJ <= 0 ? JJ : {
```

#### 808. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14552` → after: `L14552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14552) · [Before (L14552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14552)

```diff
-                     [jt]: [...null !== (dt = tt[jt]) && void 0 !== dt ? dt : [], bt].slice(-10)
+                     [ZJ]: [...null !== (eJ = JJ[ZJ]) && void 0 !== eJ ? eJ : [], cJ].slice(-10)
```

#### 809. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14569` → after: `L14569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14569) · [Before (L14569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14569)

```diff
-             Zj = Kq(vj.answer, mj, It, Ht, hj.callbackNames(), bj ? nt.e : void 0, Tj, new Set([vq(It, Ht, bj), Ht, ...Bt, ...Object.keys(null !== lt && void 0 !== lt ? lt : {})].filter((tt => null !== tt))), hj.realName),
+             OZ = es(EZ.answer, GZ, RJ, zJ, uZ.callbackNames(), ZZ ? tJ.d : void 0, CZ, new Set([Es(RJ, zJ, ZZ), zJ, ...LJ, ...Object.keys(null !== wJ && void 0 !== wJ ? wJ : {})].filter((JJ => null !== JJ))), uZ.realName),
```

#### 810. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14608` → after: `L14608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14608) · [Before (L14608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14608)

```diff
-               return tt.flatMap((tt => uJ(hj, tt, jt && !(0, nt.f)(tt.path))))
+               return JJ.flatMap((JJ => rh(uZ, JJ, ZJ && !(0, tJ.h)(JJ.path))))
```

#### 811. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14614` → after: `L14614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14614) · [Before (L14614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14614)

```diff
-                 return null !== (jt = Za(tt)) && void 0 !== jt ? jt : []
+                 return null !== (ZJ = Nx(JJ)) && void 0 !== ZJ ? ZJ : []
```

#### 812. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14624` → after: `L14624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14624) · [Before (L14624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14624)

```diff
-             yj = Fj.changes.filter((tt => bj && (0, nt.f)(tt.path))).map((tt => ({
+             rZ = BZ.changes.filter((JJ => ZZ && (0, tJ.h)(JJ.path))).map((JJ => ({
```

#### 813. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14626` → after: `L14626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14626) · [Before (L14626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14626)

```diff
-               path: (0, nt.g)(tt.path)
+               path: (0, tJ.k)(JJ.path)
```

#### 814. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14628` → after: `L14628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14628) · [Before (L14628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14628)

```diff
-             Lj = Fj.changes.filter((tt => !bj || !(0, nt.f)(tt.path))),
+             mZ = BZ.changes.filter((JJ => !ZZ || !(0, tJ.h)(JJ.path))),
```

#### 815. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14663` → after: `L14663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14663) · [Before (L14663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14663)

```diff
-                 failedEdits: [...(null !== Jt && void 0 !== Jt ? Jt : []).map(XJ), ...ab],
+                 failedEdits: [...(null !== iJ && void 0 !== iJ ? iJ : []).map(fh), ...Pc],
```

#### 816. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14680` → after: `L14680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14680) · [Before (L14680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14680)

```diff
-             Ob = () => kj.changes.length > 0 ? "Here's a change for your code." : yj.length > 0 ? "This changes your World Code." : kj.worldCode.length > 0 ? "This needs World Code." : Kb.length > 0 ? `I'll put it into ${Kb.map((tt=>tt.path)).join(" and ")}.` : Bb ? "Quick questi … [truncated]
+             Hc = () => fZ.changes.length > 0 ? "Here's a change for your code." : rZ.length > 0 ? "This changes your World Code." : fZ.worldCode.length > 0 ? "This needs World Code." : sc.length > 0 ? `I'll put it into ${sc.map((JJ=>JJ.path)).join(" and ")}.` : Lc ? "Quick questi … [truncated]
```

#### 817. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14689-L14690` → after: `L14689-L14690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14689-L14690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14689-L14690) · [Before (L14689-L14690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14689-L14690)

```diff
-               failedEdits: Db.length > 0 ? Db : void 0,
-               question: null !== Bb && void 0 !== Bb ? Bb : void 0,
+               failedEdits: Wc.length > 0 ? Wc : void 0,
+               question: null !== Lc && void 0 !== Lc ? Lc : void 0,
```

#### 818. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14696` → after: `L14696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14696) · [Before (L14696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14696)

```diff
-               plan: zb.length > 0 ? zb : void 0,
+               plan: Ic.length > 0 ? Ic : void 0,
```

#### 819. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14750` → after: `L14750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14750) · [Before (L14750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14750)

```diff
-             text: (0, mQ.r)(wj),
+             text: (0, MF.w)(UZ),
```

#### 820. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14790` → after: `L14790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14790) · [Before (L14790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14790)

```diff
-             }, aJ.h);
+             }, Sh.f);
```

#### 821. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14813` → after: `L14813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14813) · [Before (L14813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14813)

```diff
-               return `They asked: "${tt}"\nYour last answer wrote this for ${jt}, but you hadn't seen that file, so it didn't go in. ${jt} is open now, its code above. Put your code into it, keeping everything it already has and changing only what the request needs:\n\`\`\`js\n${ … [truncated]
+               return `They asked: "${JJ}"\nYour last answer wrote this for ${ZJ}, but you hadn't seen that file, so it didn't go in. ${ZJ} is open now, its code above. Put your code into it, keeping everything it already has and changing only what the request needs:\n\`\`\`js\n${ … [truncated]
```

#### 822. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14852` → after: `L14852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14852) · [Before (L14852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14852)

```diff
-                 return `In a code block, they asked: "${tt}"\nThe code block's answer needs this part in World Code, which is open now, its code above. Put it in, keeping everything World Code already has: a callback it already defines is changed, with what it does kept, never de … [truncated]
+                 return `In a code block, they asked: "${JJ}"\nThe code block's answer needs this part in World Code, which is open now, its code above. Put it in, keeping everything World Code already has: a callback it already defines is changed, with what it does kept, never de … [truncated]
```

#### 823. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14854-L14855` → after: `L14854-L14855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14854-L14855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14854-L14855) · [Before (L14854-L14855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14854-L14855)

```diff
-             Wd(null !== (zj = null === bt || void 0 === bt ? void 0 : bt.request) && void 0 !== zj ? zj : jt ? function(tt) {
-               return `In a code block, they asked for this in World Code, which is open now: ${tt}`
+             ne(null !== (IZ = null === cJ || void 0 === cJ ? void 0 : cJ.request) && void 0 !== IZ ? IZ : ZJ ? function(JJ) {
+               return `In a code block, they asked for this in World Code, which is open now: ${JJ}`
```

#### 824. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14864` → after: `L14864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14864) · [Before (L14864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14864)

```diff
-             }, Qb ? tt : void 0)
+             }, xc ? JJ : void 0)
```

#### 825. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14869` → after: `L14869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14869) · [Before (L14869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14869)

```diff
-             dd(null !== tt && void 0 !== tt ? tt : kj.worldCode.length > 0 ? YV(kj.worldCode) : "", {
+             ce(null !== JJ && void 0 !== JJ ? JJ : fZ.worldCode.length > 0 ? vS(fZ.worldCode) : "", {
```

#### 826. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14878` → after: `L14878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14878) · [Before (L14878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14878)

```diff
-               text: (0, mQ.B)(fj),
+               text: (0, MF.F)(XZ),
```

#### 827. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14887` → after: `L14887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14887) · [Before (L14887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14887)

```diff
-               text: mQ.p,
+               text: MF.u,
```

#### 828. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14912` → after: `L14912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14912) · [Before (L14912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14912)

```diff
-             ...Qj.chatGpt ? Qj : {}
+             ...xZ.chatGpt ? xZ : {}
```

#### 829. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14936` → after: `L14936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14936) · [Before (L14936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14936)

```diff
-               text: null === bt ? qt : `${qt} ${bt}`,
+               text: null === cJ ? sJ : `${sJ} ${cJ}`,
```

#### 830. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L14942` → after: `L14942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L14942) · [Before (L14942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L14942)

```diff
-               chatGpt: null !== (lj = Qj.chatGpt) && void 0 !== lj ? lj : dt ? {
+               chatGpt: null !== (wZ = xZ.chatGpt) && void 0 !== wZ ? wZ : eJ ? {
```

#### 831. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15005` → after: `L15005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15005) · [Before (L15005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15005)

```diff
-             const Kt = null !== (bt = null === (dt = xd.askedFor) || void 0 === dt ? void 0 : dt.request) && void 0 !== bt ? bt : "",
+             const nJ = null !== (cJ = null === (eJ = de.askedFor) || void 0 === eJ ? void 0 : eJ.request) && void 0 !== cJ ? cJ : "",
```

#### 832. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15010` → after: `L15010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15010) · [Before (L15010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15010)

```diff
-               asked: `${Kt} ${tt}`,
+               asked: `${nJ} ${JJ}`,
```

#### 833. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15029` → after: `L15029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15029) · [Before (L15029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15029)

```diff
-           const qt = null !== (dt = bt.useFree) && void 0 !== dt ? dt : Nj && null !== gd;
+           const sJ = null !== (eJ = cJ.useFree) && void 0 !== eJ ? eJ : bZ && null !== Ke;
```

#### 834. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15051` → after: `L15051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15051) · [Before (L15051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15051)

```diff
-           return (null !== (jt = ct[bt]) && void 0 !== jt ? jt : "") === dt
+           return (null !== (ZJ = QJ[cJ]) && void 0 !== ZJ ? ZJ : "") === eJ
```

#### 835. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15054` → after: `L15054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15054) · [Before (L15054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15054)

```diff
-         const tt = (null !== (Wt = dt.until) && void 0 !== Wt ? Wt : 0) - Date.now();
+         const JJ = (null !== (WJ = eJ.until) && void 0 !== WJ ? WJ : 0) - Date.now();
```

#### 836. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15086` → after: `L15086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15086) · [Before (L15086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15086)

```diff
-       const Qt = null !== (bt = dt.followUp) && void 0 !== bt ? bt : {
+       const xJ = null !== (cJ = eJ.followUp) && void 0 !== cJ ? cJ : {
```

#### 837. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15121` → after: `L15121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15121) · [Before (L15121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15121)

```diff
-             return (null !== (jt = dt[tt.path]) && void 0 !== jt ? jt : "") !== tt.before
+             return (null !== (ZJ = eJ[JJ.path]) && void 0 !== ZJ ? ZJ : "") !== JJ.before
```

#### 838. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15132` → after: `L15132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15132) · [Before (L15132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15132)

```diff
-           return `Before "${jt.length>200?`${jt.slice(0,200).trimEnd()}\u2026`:jt}"`
+           return `Before "${ZJ.length>200?`${ZJ.slice(0,200).trimEnd()}\u2026`:ZJ}"`
```

#### 839. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15136` → after: `L15136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15136) · [Before (L15136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15136)

```diff
-             return null !== (jt = tt.why) && void 0 !== jt ? jt : []
+             return null !== (ZJ = JJ.why) && void 0 !== ZJ ? ZJ : []
```

#### 840. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15140` → after: `L15140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15140) · [Before (L15140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15140)

```diff
-           return bt.length > 400 ? `${bt.slice(0,400).trimEnd()}\u2026` : bt
+           return cJ.length > 400 ? `${cJ.slice(0,400).trimEnd()}\u2026` : cJ
```

#### 841. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15155` → after: `L15155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15155) · [Before (L15155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15155)

```diff
-               planDone: Math.max(null !== (jt = tt.planDone) && void 0 !== jt ? jt : 0, dt.index + 1)
+               planDone: Math.max(null !== (ZJ = JJ.planDone) && void 0 !== ZJ ? ZJ : 0, eJ.index + 1)
```

#### 842. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15166` → after: `L15166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15166) · [Before (L15166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15166)

```diff
-       const dt = null !== (tt = jt.picked) && void 0 !== tt ? tt : bt.changes,
+       const eJ = null !== (JJ = ZJ.picked) && void 0 !== JJ ? JJ : cJ.changes,
```

#### 843. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15169` → after: `L15169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15169) · [Before (L15169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15169)

```diff
-           return (null !== (jt = ib.current[tt.path]) && void 0 !== jt ? jt : "") === tt.before
+           return (null !== (ZJ = qc.current[JJ.path]) && void 0 !== ZJ ? ZJ : "") === JJ.before
```

#### 844. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15238` → after: `L15238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15238) · [Before (L15238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15238)

```diff
-             VW: "//export",
+             HW: "//export",
```

#### 845. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15283` → after: `L15283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15283) · [Before (L15283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15283)

```diff
-             targetKey: aJ.h.key,
+             targetKey: Sh.f.key,
```

#### 846. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15286` → after: `L15286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15286) · [Before (L15286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15286)

```diff
-           }, kt(aJ.h)
+           }, fJ(Sh.f)
```

#### 847. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15306` → after: `L15306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15306) · [Before (L15306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15306)

```diff
-             targetKey: aJ.h.key,
+             targetKey: Sh.f.key,
```

#### 848. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15312` → after: `L15312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15312) · [Before (L15312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15312)

```diff
-           }), kt(aJ.h)
+           }), fJ(Sh.f)
```

#### 849. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15330` → after: `L15330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15330) · [Before (L15330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15330)

```diff
-             } : tt.result), dt = null !== (qt = tt.worldCodeFiles) && void 0 !== qt ? qt : dt
+             } : JJ.result), eJ = null !== (sJ = JJ.worldCodeFiles) && void 0 !== sJ ? sJ : eJ
```

#### 850. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15340-L15341` → after: `L15340-L15341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15340-L15341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15340-L15341) · [Before (L15340-L15341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15340-L15341)

```diff
-           viewChunk: null !== yt && void 0 !== yt ? yt : aV,
-           viewGameState: null !== Lt && void 0 !== Lt ? Lt : QV,
+           viewChunk: null !== rJ && void 0 !== rJ ? rJ : SS,
+           viewGameState: null !== mJ && void 0 !== mJ ? mJ : RS,
```

#### 851. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15344` → after: `L15344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15344) · [Before (L15344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15344)

```diff
-             if ("" === tt.trim()) return `No url was given: give ${rt.o}, or a page it links to.`;
+             if ("" === JJ.trim()) return `No url was given: give ${pJ.k}, or a page it links to.`;
```

#### 852. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15346-L15349` → after: `L15346-L15349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15346-L15349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15346-L15349) · [Before (L15346-L15349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15346-L15349)

```diff
-             if (null === dt) return tt.includes(rt.h) ? `${tt} is every page at once, too long to read: read ${rt.o}, then the page you need.` : `Only Bloxd's docs can be read: ${rt.o} and the pages it links to.`;
-             const qt = `There is no docs page at ${tt}. ${rt.o} lists every page with its link.`,
-               Kt = `${tt} couldn't be read just now. Use get_docs instead.`,
-               Wt = (0, it.d)(2e4, bt);
+             if (null === eJ) return JJ.includes(pJ.f) ? `${JJ} is every page at once, too long to read: read ${pJ.k}, then the page you need.` : `Only Bloxd's docs can be read: ${pJ.k} and the pages it links to.`;
+             const sJ = `There is no docs page at ${JJ}. ${pJ.k} lists every page with its link.`,
+               nJ = `${JJ} couldn't be read just now. Use get_docs instead.`,
+               WJ = (0, qJ.b)(2e4, cJ);
```

#### 853. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15353` → after: `L15353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15353) · [Before (L15353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15353)

```diff
-               const tt = await fetch(`${jt}${dt}`, {
+               const JJ = await fetch(`${ZJ}${eJ}`, {
```

#### 854. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15365-L15366` → after: `L15365-L15366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15365-L15366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15365-L15366) · [Before (L15365-L15366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15365-L15366)

```diff
-             const Ct = (0, rt.D)(dt);
-             return null !== Ct && null === Ct.part && Dt.length > rt.d ? `${tt} is too long to read whole: read the part you need. Its parts start at ${ot.e}${(0,rt.x)(Ct.name,0)}, and ${rt.o} says what each part has.` : Dt.length <= 4e4 ? Dt : (console.warn("AI Helper: a docs fi … [truncated]
+             const FJ = (0, pJ.t)(eJ);
+             return null !== FJ && null === FJ.part && PJ.length > pJ.c ? `${JJ} is too long to read whole: read the part you need. Its parts start at ${gJ.e}${(0,pJ.q)(FJ.name,0)}, and ${pJ.k} says what each part has.` : PJ.length <= 4e4 ? PJ : (console.warn("AI Helper: a docs fi … [truncated]
```

#### 855. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15374-L15376` → after: `L15374-L15376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15374-L15376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15374-L15376) · [Before (L15374-L15376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15374-L15376)

```diff
-             lookups: [...(null !== (bt = jt.options.lookups) && void 0 !== bt ? bt : []).map(XJ), ...Qt],
-             worldCodeFiles: null !== (dt = Dt.worldCodeFiles) && void 0 !== dt ? dt : jt.options.worldCodeFiles,
-             viewedPaths: [...null !== (qt = jt.options.viewedPaths) && void 0 !== qt ? qt : [], ...Ct]
+             lookups: [...(null !== (cJ = ZJ.options.lookups) && void 0 !== cJ ? cJ : []).map(fh), ...xJ],
+             worldCodeFiles: null !== (eJ = PJ.worldCodeFiles) && void 0 !== eJ ? eJ : ZJ.options.worldCodeFiles,
+             viewedPaths: [...null !== (sJ = ZJ.options.viewedPaths) && void 0 !== sJ ? sJ : [], ...FJ]
```

#### 856. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15392` → after: `L15392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15392) · [Before (L15392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15392)

```diff
-           trialErrors: null !== bt && void 0 !== bt ? bt : dt.trialErrors
+           trialErrors: null !== cJ && void 0 !== cJ ? cJ : eJ.trialErrors
```

#### 857. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15405` → after: `L15405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15405) · [Before (L15405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15405)

```diff
-         pb(), (0, mQ.b)(gt)
+         Sc(), (0, MF.d)(NJ)
```

#### 858. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15408-L15409` → after: `L15408-L15409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15408-L15409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15408-L15409) · [Before (L15408-L15409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15408-L15409)

```diff
-       if (!ft || void 0 === (null === ab || void 0 === ab ? void 0 : ab.endedAt) || (null === Cb || void 0 === Cb ? void 0 : Cb.target.key) !== ut.key) return void(void 0 === (null === ab || void 0 === ab ? void 0 : ab.endedAt) || Cb || (0, mQ.j)(gt));
-       const tt = (0, mQ.j)(gt);
+       if (!XJ || void 0 === (null === Pc || void 0 === Pc ? void 0 : Pc.endedAt) || (null === Fc || void 0 === Fc ? void 0 : Fc.target.key) !== lJ.key) return void(void 0 === (null === Pc || void 0 === Pc ? void 0 : Pc.endedAt) || Fc || (0, MF.o)(NJ));
+       const JJ = (0, MF.o)(NJ);
```

#### 859. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15411` → after: `L15411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15411) · [Before (L15411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15411)

```diff
-       const jt = (0, mQ.w)(tt);
+       const ZJ = (0, MF.B)(JJ);
```

#### 860. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15422` → after: `L15422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15422) · [Before (L15422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15422)

```diff
-         text: (0, mQ.v)(tt.errors),
+         text: (0, MF.x)(JJ.errors),
```

#### 861. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15431` → after: `L15431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15431) · [Before (L15431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15431)

```diff
-           forgetStatus: jt ? "forgotten" : "tJ"
+           forgetStatus: ZJ ? "forgotten" : "Ih"
```

#### 862. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15433` → after: `L15433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15433) · [Before (L15433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15433)

```diff
-         for (const jt of null !== (bt = tt.forgetNotes) && void 0 !== bt ? bt : []) {
+         for (const ZJ of null !== (cJ = JJ.forgetNotes) && void 0 !== cJ ? cJ : []) {
```

#### 863. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15453` → after: `L15453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15453) · [Before (L15453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15453)

```diff
-             const Dt = new Map(tC(null !== (dt = tt[qt]) && void 0 !== dt ? dt : "").map((tt => [tt.key, tt.value]))),
+             const PJ = new Map(ci(null !== (eJ = JJ[sJ]) && void 0 !== eJ ? eJ : "").map((JJ => [JJ.key, JJ.value]))),
```

#### 864. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15459` → after: `L15459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15459) · [Before (L15459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15459)

```diff
-               jt && jt.value !== bt && Qt.get(tt) === jt.value && (Ct = null !== (Jt = jC(Ct, jt, bt)) && void 0 !== Jt ? Jt : Ct)
+               ZJ && ZJ.value !== cJ && xJ.get(JJ) === ZJ.value && (FJ = null !== (iJ = ei(FJ, ZJ, cJ)) && void 0 !== iJ ? iJ : FJ)
```

#### 865. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15475` → after: `L15475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15475) · [Before (L15475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15475)

```diff
-           return jt.length > 0 ? KC(jt, "undoing") : 0 === tt.length ? "Before undoing settings" : `Before undoing settings: ${(tt.length>3?[...tt.slice(0,3),tt.length-3+" more"]:tt).join(", ")}`
+           return ZJ.length > 0 ? Pi(ZJ, "undoing") : 0 === JJ.length ? "Before undoing settings" : `Before undoing settings: ${(JJ.length>3?[...JJ.slice(0,3),JJ.length-3+" more"]:JJ).join(", ")}`
```

#### 866. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15486` → after: `L15486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15486) · [Before (L15486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15486)

```diff
-         (0, YQ.E)("aiNotes", !jt)
+         (0, HF.D)("aiNotes", !ZJ)
```

#### 867. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15488` → after: `L15488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15488) · [Before (L15488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15488)

```diff
-         (0, YQ.E)("aiGameSettings", bt)
+         (0, HF.D)("aiGameSettings", cJ)
```

#### 868. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15490-L15491` → after: `L15490-L15491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15490-L15491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15490-L15491) · [Before (L15490-L15491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15490-L15491)

```diff
-         (0, YQ.E)("aiEdits", qt)
-       }), [qt]), (0, NQ.o)("aiHelperOverview")
+         (0, HF.D)("aiEdits", sJ)
+       }), [sJ]), (0, aF.n)("aiHelperOverview")
```

#### 869. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15529-L15530` → after: `L15529-L15530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15529-L15530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15529-L15530) · [Before (L15529-L15530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15529-L15530)

```diff
-       return null !== (jt = null !== (bt = null === dt || void 0 === dt ? void 0 : dt.about) && void 0 !== bt ? bt : null === dt || void 0 === dt ? void 0 : dt.text) && void 0 !== jt ? jt : "a change"
-     }, sd = Wj.filter(Hb), md = null === (Rt = sd[sd.length - 1]) || void 0 === Rt ? void 0 : Rt.id, ed = null !== (lt = null === (Bt = sd.findLast((tt => "user" === tt.role))) || void 0 === Bt ? void 0 : Bt.id) && void 0 !== lt ? lt : 0, Ud = sd.length < Wj.length, Gd = sd[sd.le … [truncated]
+       return null !== (ZJ = null !== (cJ = null === eJ || void 0 === eJ ? void 0 : eJ.about) && void 0 !== cJ ? cJ : null === eJ || void 0 === eJ ? void 0 : eJ.text) && void 0 !== ZJ ? ZJ : "a change"
+     }, ze = nZ.filter(zc), Qe = null === (jJ = ze[ze.length - 1]) || void 0 === jJ ? void 0 : jJ.id, Ve = null !== (wJ = null === (LJ = ze.findLast((JJ => "user" === JJ.role))) || void 0 === LJ ? void 0 : LJ.id) && void 0 !== wJ ? wJ : 0, Ge = ze.length < nZ.length, ke = ze[ze.le … [truncated]
```

#### 870. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15532` → after: `L15532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15532) · [Before (L15532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15532)

```diff
-       Gb(null !== (bt = tt.retry) && void 0 !== bt ? bt : "", tt.retryShown, {
+       Mc(null !== (cJ = JJ.retry) && void 0 !== cJ ? cJ : "", JJ.retryShown, {
```

#### 871. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15620` → after: `L15620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15620) · [Before (L15620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15620)

```diff
-           tt.nextAt = Date.now() + (null !== (dt = jt[tt.count]) && void 0 !== dt ? dt : 0), tt.count++, cD.refresh().then((() => {
+           JJ.nextAt = Date.now() + (null !== (eJ = ZJ[JJ.count]) && void 0 !== eJ ? eJ : 0), JJ.count++, kP.refresh().then((() => {
```

#### 872. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15635` → after: `L15635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15635) · [Before (L15635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15635)

```diff
-     const kd = gd ? `${gd.id}/${gd.model.id}` : null;
+     const re = Ke ? `${Ke.id}/${Ke.model.id}` : null;
```

#### 873. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15641` → after: `L15641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15641) · [Before (L15641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15641)

```diff
-       Ad = "aiAnswer" === Nd || ("aiNotes" === Nd || "aiGameSettings" === Nd || "aiGear" === Nd) && wd ? Nd : "aiPanel",
+       Xe = "aiAnswer" === Le || ("aiNotes" === Le || "aiGameSettings" === Le || "aiGear" === Le) && fe ? Le : "aiPanel",
```

#### 874. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15650` → after: `L15650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15650) · [Before (L15650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15650)

```diff
-         null === (tt = (Bj ? tq : jq).current) || void 0 === tt || tt.focus()
+         null === (JJ = (LZ ? Ue : Te).current) || void 0 === JJ || JJ.focus()
```

#### 875. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15725` → after: `L15725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15725) · [Before (L15725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15725)

```diff
-           children: "settings" === Bj ? "AI settings" : Mj ? `Edit ${ID(Mj)} key` : "Add an API key"
+           children: "settings" === LZ ? "AI settings" : vZ ? `Edit ${gP(vZ)} key` : "Add an API key"
```

#### 876. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15730` → after: `L15730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15730) · [Before (L15730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15730)

```diff
-             children: ["Using:", " ", gd ? Nj ? "Bot.xd (free) for the next question" : MQ(gd) : Fd ? ND : "Bot.xd (free)"]
+             children: ["Using:", " ", Ke ? bZ ? "Bot.xd (free) for the next question" : VF(Ke) : ye ? aP : "Bot.xd (free)"]
```

#### 877. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15786` → after: `L15786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15786) · [Before (L15786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15786)

```diff
-             children: [(0, Wt.jsx)(pt.d, {
+             children: [(0, WJ.jsx)(SJ.e, {
```

#### 878. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15816` → after: `L15816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15816) · [Before (L15816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15816)

```diff
-                   return null !== (jt = tt.note) && void 0 !== jt ? jt : ""
+                   return null !== (ZJ = JJ.note) && void 0 !== ZJ ? ZJ : ""
```

#### 879. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15832` → after: `L15832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15832) · [Before (L15832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15832)

```diff
-                 forgetNotes: Kt.length > 0 ? Kt : void 0
+                 forgetNotes: nJ.length > 0 ? nJ : void 0
```

#### 880. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15844` → after: `L15844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15844) · [Before (L15844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15844)

```diff
-                 Ct = void 0 !== Qt && (null !== (dt = Dt[tt]) && void 0 !== dt ? dt : "") === Td.current[tt] ? {
+                 FJ = void 0 !== xJ && (null !== (eJ = PJ[JJ]) && void 0 !== eJ ? eJ : "") === Re.current[JJ] ? {
```

#### 881. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15848` → after: `L15848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15848) · [Before (L15848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15848)

```diff
-                 Jt = jC(null !== (qt = Ct[tt]) && void 0 !== qt ? qt : "", jt, bt);
+                 iJ = ei(null !== (sJ = FJ[JJ]) && void 0 !== sJ ? sJ : "", ZJ, cJ);
```

#### 882. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15856-L15857` → after: `L15856-L15857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15856-L15857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15856-L15857) · [Before (L15856-L15857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15856-L15857)

```diff
-                 pt = `${tt}:${jt.key}`,
-                 It = null !== (Kt = Rd.current.get(pt)) && void 0 !== Kt ? Kt : jt.value;
+                 SJ = `${JJ}:${ZJ.key}`,
+                 RJ = null !== (nJ = pe.current.get(SJ)) && void 0 !== nJ ? nJ : ZJ.value;
```

#### 883. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15881` → after: `L15881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15881) · [Before (L15881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15881)

```diff
-               return od.current.includes(Vt) || od.current.push(Vt), Td.current[tt] = null !== (Wt = Ct[tt]) && void 0 !== Wt ? Wt : "", Id.current[tt] = Jt, rb.current = Date.now(), !0
+               return te.current.includes(hJ) || te.current.push(hJ), Re.current[JJ] = null !== (WJ = FJ[JJ]) && void 0 !== WJ ? WJ : "", Se.current[JJ] = iJ, pc.current = Date.now(), !0
```

#### 884. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15908` → after: `L15908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15908) · [Before (L15908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15908)

```diff
-           editing: null !== Mj && void 0 !== Mj ? Mj : void 0,
+           editing: null !== vZ && void 0 !== vZ ? vZ : void 0,
```

#### 885. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15915` → after: `L15915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15915) · [Before (L15915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15915)

```diff
-         }, null !== (Nt = null === Mj || void 0 === Mj ? void 0 : Mj.id) && void 0 !== Nt ? Nt : "new"), ij && (0, Wt.jsx)(XQ, {
+         }, null !== (bJ = null === vZ || void 0 === vZ ? void 0 : vZ.id) && void 0 !== bJ ? bJ : "new"), qZ && (0, WJ.jsx)(rF, {
```

#### 886. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15918` → after: `L15918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15918) · [Before (L15918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15918)

```diff
-           zN: vd,
+           qE: Ae,
```

#### 887. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15936` → after: `L15936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15936) · [Before (L15936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15936)

```diff
-                 Gb(mQ.p, CV, {
+                 Mc(MF.u, CS, {
```

#### 888. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15948` → after: `L15948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15948) · [Before (L15948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15948)

```diff
-               className: Kt()("WorldCodeAiEntry", `WorldCodeAiEntry-${tt.role}`, {
+               className: nJ()("WorldCodeAiEntry", `WorldCodeAiEntry-${JJ.role}`, {
```

#### 889. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15979` → after: `L15979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15979) · [Before (L15979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15979)

```diff
-                         files: null !== (jt = tt.undoFiles) && void 0 !== jt ? jt : {}
+                         files: null !== (ZJ = JJ.undoFiles) && void 0 !== ZJ ? ZJ : {}
```

#### 890. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15994` → after: `L15994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR15994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L15994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L15994) · [Before (L15994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L15994)

```diff
-                         return (null !== (jt = qt[tt.path]) && void 0 !== jt ? jt : "") === tt.after
+                         return (null !== (ZJ = sJ[JJ.path]) && void 0 !== ZJ ? ZJ : "") === JJ.after
```

#### 891. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16004` → after: `L16004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16004) · [Before (L16004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16004)

```diff
-               }) : "assistant" === tt.role ? (0, Wt.jsx)(Ct.c, {
+               }) : "assistant" === JJ.role ? (0, WJ.jsx)(FJ.b, {
```

#### 892. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16023` → after: `L16023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16023) · [Before (L16023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16023)

```diff
-                       children: tt.forgetNotes.map((tt => `"${tt}"`)).join(", ")
+                       children: JJ.forgetNotes.map((JJ => `"${JJ}"`)).join(", ")
```

#### 893. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16051` → after: `L16051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16051) · [Before (L16051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16051)

```diff
-                   return (null !== (jt = ct[tt.path]) && void 0 !== jt ? jt : "") !== tt.before
+                   return (null !== (ZJ = QJ[JJ.path]) && void 0 !== ZJ ? ZJ : "") !== JJ.before
```

#### 894. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16053` → after: `L16053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16053) · [Before (L16053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16053)

```diff
-                 canEdit: nt ? mt : !!kt && (!tt.target.codeBlock || tt.target.canChangePos),
+                 canEdit: tJ ? GJ : !!fJ && (!JJ.target.codeBlock || JJ.target.canChangePos),
```

#### 895. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16069` → after: `L16069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16069) · [Before (L16069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16069)

```diff
-                 checkPicked: nt ? pd : void 0,
+                 checkPicked: tJ ? he : void 0,
```

#### 896. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16082` → after: `L16082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16082) · [Before (L16082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16082)

```diff
-                         return (null !== (bt = jt[tt.path]) && void 0 !== bt ? bt : "") !== tt.after
+                         return (null !== (cJ = ZJ[JJ.path]) && void 0 !== cJ ? cJ : "") !== JJ.after
```

#### 897. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16099` → after: `L16099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16099) · [Before (L16099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16099)

```diff
-                   return (null !== (jt = ct[tt.path]) && void 0 !== jt ? jt : "") === tt.after
+                   return (null !== (ZJ = QJ[JJ.path]) && void 0 !== ZJ ? ZJ : "") === JJ.after
```

#### 898. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16105` → after: `L16105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16105) · [Before (L16105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16105)

```diff
-                     if (!jt) return void Gb(`Fix this in your change: ${null===(bt=tt.warnings)||void 0===bt?void 0:bt.join(" ")}`);
+                     if (!ZJ) return void Mc(`Fix this in your change: ${null===(cJ=JJ.warnings)||void 0===cJ?void 0:cJ.join(" ")}`);
```

#### 899. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16119` → after: `L16119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16119) · [Before (L16119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16119)

```diff
-                       text: `Fixed without asking the AI: ${jt.map(Xa).join(" ")}`,
+                       text: `Fixed without asking the AI: ${ZJ.map(rx).join(" ")}`,
```

#### 900. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16130` → after: `L16130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16130) · [Before (L16130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16130)

```diff
-                     return jt.length > 0 ? `${nV} These names were checked against the game and are right, so keep them: ${jt.map((tt=>`"${tt}"`)).join(", ")}.` : nV
+                     return ZJ.length > 0 ? `${IS} These names were checked against the game and are right, so keep them: ${ZJ.map((JJ=>`"${JJ}"`)).join(", ")}.` : IS
```

#### 901. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16133` → after: `L16133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16133) · [Before (L16133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16133)

```diff
-                     return null !== (jt = tt.swappedTo) && void 0 !== jt ? jt : []
+                     return null !== (ZJ = JJ.swappedTo) && void 0 !== ZJ ? ZJ : []
```

#### 902. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16136` → after: `L16136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16136) · [Before (L16136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16136)

```diff
-                 busy: nt ? !!Jj : !Ab
+                 busy: tJ ? !!iZ : !Tc
```

#### 903. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16142-L16144` → after: `L16142-L16144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16142-L16144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16142-L16144) · [Before (L16142-L16144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16142-L16144)

```diff
-                   const Jt = null !== (dt = null === (qt = tt.question) || void 0 === qt ? void 0 : qt.question) && void 0 !== dt ? dt : "",
-                     Vt = null !== (Kt = null === (Wt = tt.askedFor) || void 0 === Wt ? void 0 : Wt.request) && void 0 !== Kt ? Kt : "";
-                   Gb(LQ(Vt, Jt, jt), null !== jt && void 0 !== jt ? jt : "Let the AI pick", {
+                   const iJ = null !== (eJ = null === (sJ = JJ.question) || void 0 === sJ ? void 0 : sJ.question) && void 0 !== eJ ? eJ : "",
+                     hJ = null !== (nJ = null === (WJ = JJ.askedFor) || void 0 === WJ ? void 0 : WJ.request) && void 0 !== nJ ? nJ : "";
+                   Mc(UF(hJ, iJ, ZJ), null !== ZJ && void 0 !== ZJ ? ZJ : "Let the AI pick", {
```

#### 904. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16147-L16148` → after: `L16147-L16148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16147-L16148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16147-L16148) · [Before (L16147-L16148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16147-L16148)

```diff
-                     asked: bt && jt ? `${Vt} ${jt}` : null,
-                     guardWords: LQ(null !== (Qt = null === (Ct = tt.askedFor) || void 0 === Ct ? void 0 : Ct.guardWords) && void 0 !== Qt ? Qt : "", Jt, jt)
+                     asked: cJ && ZJ ? `${hJ} ${ZJ}` : null,
+                     guardWords: UF(null !== (xJ = null === (FJ = JJ.askedFor) || void 0 === FJ ? void 0 : FJ.guardWords) && void 0 !== xJ ? xJ : "", iJ, ZJ)
```

#### 905. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16161-L16162` → after: `L16161-L16162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16161-L16162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16161-L16162) · [Before (L16161-L16162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16161-L16162)

```diff
-                 built: null !== (Qt = tt.planBuilt) && void 0 !== Qt ? Qt : 0,
-                 done: null !== (Jt = tt.planDone) && void 0 !== Jt ? Jt : 0,
+                 built: null !== (xJ = JJ.planBuilt) && void 0 !== xJ ? xJ : 0,
+                 done: null !== (iJ = JJ.planDone) && void 0 !== iJ ? iJ : 0,
```

#### 906. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16165` → after: `L16165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16165) · [Before (L16165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16165)

```diff
-                   const dt = null !== (bt = tt.plan) && void 0 !== bt ? bt : [];
+                   const eJ = null !== (cJ = JJ.plan) && void 0 !== cJ ? cJ : [];
```

#### 907. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16170-L16172` → after: `L16170-L16172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16170-L16172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16170-L16172) · [Before (L16170-L16172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16170-L16172)

```diff
-                       const bt = tt.map(((tt, bt) => `${bt+1}. ${tt}${bt<jt?" (built)":""}`)).join("\n");
-                       return `Build step ${jt+1} of our plan now: ${tt[jt]}\nThe whole plan:\n${bt}\nBuild only step ${jt+1}, keeping what earlier steps built, so I can try it before the next.`
-                     }(dt, jt), `Build step ${jt+1}: ${dt[jt]}`, {
+                       const cJ = JJ.map(((JJ, cJ) => `${cJ+1}. ${JJ}${cJ<ZJ?" (built)":""}`)).join("\n");
+                       return `Build step ${ZJ+1} of our plan now: ${JJ[ZJ]}\nThe whole plan:\n${cJ}\nBuild only step ${ZJ+1}, keeping what earlier steps built, so I can try it before the next.`
+                     }(eJ, ZJ), `Build step ${ZJ+1}: ${eJ[ZJ]}`, {
```

#### 908. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16190` → after: `L16190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16190) · [Before (L16190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16190)

```diff
-               }, "asked" === tt.noteStatus ? "asked" : "tJ"), !rt && Rt, tt.lookups && (0, Wt.jsx)(lV, {
+               }, "asked" === JJ.noteStatus ? "asked" : "Ih"), !pJ && jJ, JJ.lookups && (0, WJ.jsx)(HS, {
```

#### 909. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16231` → after: `L16231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16231) · [Before (L16231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16231)

```diff
-                   Et(YV(null !== (jt = tt.worldCode) && void 0 !== jt ? jt : []))
+                   DJ(vS(null !== (ZJ = JJ.worldCode) && void 0 !== ZJ ? ZJ : []))
```

#### 910. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16233` → after: `L16233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16233) · [Before (L16233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16233)

```diff
-               }), nt && "ask" === tt.trial && tt.id > ed && Ut <= (null !== (Vt = tt.trialErrors) && void 0 !== Vt ? Vt : 0) && (0, Wt.jsxs)("div", {
+               }), tJ && "ask" === JJ.trial && JJ.id > Ve && dJ <= (null !== (hJ = JJ.trialErrors) && void 0 !== hJ ? hJ : 0) && (0, WJ.jsxs)("div", {
```

#### 911. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16312` → after: `L16312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16312) · [Before (L16312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16312)

```diff
-                       request: null !== (jt = tt.retry) && void 0 !== jt ? jt : "",
+                       request: null !== (ZJ = JJ.retry) && void 0 !== ZJ ? ZJ : "",
```

#### 912. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16334` → after: `L16334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16334) · [Before (L16334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16334)

```diff
-                   ...Ea.f,
+                   ...mx.c,
```

#### 913. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16336` → after: `L16336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16336) · [Before (L16336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16336)

```diff
-                   disabled: (null !== (pt = tt.retryAt) && void 0 !== pt ? pt : 0) > Aj,
+                   disabled: (null !== (SJ = JJ.retryAt) && void 0 !== SJ ? SJ : 0) > TZ,
```

#### 914. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16342` → after: `L16342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16342) · [Before (L16342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16342)

```diff
-                   children: (null !== (It = tt.retryAt) && void 0 !== It ? It : 0) > Aj ? `Try again in ${NV((null!==(Tt=tt.retryAt)&&void 0!==Tt?Tt:0)-Aj)}` : "Try again"
+                   children: (null !== (RJ = JJ.retryAt) && void 0 !== RJ ? RJ : 0) > TZ ? `Try again in ${zS((null!==(CJ=JJ.retryAt)&&void 0!==CJ?CJ:0)-TZ)}` : "Try again"
```

#### 915. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16368` → after: `L16368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16368) · [Before (L16368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16368)

```diff
-               title: null !== (zt = tt.logTitle) && void 0 !== zt ? zt : tt.isCalm ? "Update" : "Problem",
+               title: null !== (IJ = JJ.logTitle) && void 0 !== IJ ? IJ : JJ.isCalm ? "Update" : "Problem",
```

#### 916. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16386` → after: `L16386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16386) · [Before (L16386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16386)

```diff
-               ...Ea.f,
+               ...mx.c,
```

#### 917. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16393` → after: `L16393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16393) · [Before (L16393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16393)

```diff
-               ...Ea.f,
+               ...mx.c,
```

#### 918. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16399-L16400` → after: `L16399-L16400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16399-L16400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16399-L16400) · [Before (L16399-L16400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16399-L16400)

```diff
-             }), (mt ? bj ? jV : tV : []).map((tt => (0, dt.createElement)("button", {
-               ...Ea.f,
+             }), (GJ ? ZZ ? nS : sS : []).map((JJ => (0, eJ.createElement)("button", {
+               ...mx.c,
```

#### 919. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16409` → after: `L16409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16409) · [Before (L16409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16409)

```diff
-             children: [gd ? Oj ? `Bloxd's safety check first makes sure your request is about your game, then it goes with your code to ${gd.model.name} with your key.` : `Your request goes with your code to ${gd.model.name} with your key, without Bloxd's safety check.` : Fd ? "d … [truncated]
+             children: [Ke ? HZ ? `Bloxd's safety check first makes sure your request is about your game, then it goes with your code to ${Ke.model.name} with your key.` : `Your request goes with your code to ${Ke.model.name} with your key, without Bloxd's safety check.` : ye ? "d … [truncated]
```

#### 920. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16428` → after: `L16428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16428) · [Before (L16428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16428)

```diff
-                 title: null !== (Ot = vV(Jj)) && void 0 !== Ot ? Ot : "Thinking\u2026",
+                 title: null !== (HJ = QS(iZ)) && void 0 !== HJ ? HJ : "Thinking\u2026",
```

#### 921. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16432` → after: `L16432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16432) · [Before (L16432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16432)

```diff
-                   children: [EC((null !== (St = Jj.until) && void 0 !== St ? St : Aj) - Aj), " Lots of people share Bot.xd."]
+                   children: [Xi((null !== (aJ = iZ.until) && void 0 !== aJ ? aJ : TZ) - TZ), " Lots of people share Bot.xd."]
```

#### 922. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16436` → after: `L16436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16436) · [Before (L16436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16436)

```diff
-                   }), "screening" === Jj.phase && (null !== (Mt = Jj.until) && void 0 !== Mt ? Mt : 0) > Aj && (0, Wt.jsxs)("span", {
+                   }), "screening" === iZ.phase && (null !== (vJ = iZ.until) && void 0 !== vJ ? vJ : 0) > TZ && (0, WJ.jsxs)("span", {
```

#### 923. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16438` → after: `L16438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16438) · [Before (L16438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16438)

```diff
-                     children: [EC((null !== (Ht = Jj.until) && void 0 !== Ht ? Ht : Aj) - Aj), " Lots of people share the safety check."]
+                     children: [Xi((null !== (zJ = iZ.until) && void 0 !== zJ ? zJ : TZ) - TZ), " Lots of people share the safety check."]
```

#### 924. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16441` → after: `L16441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16441) · [Before (L16441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16441)

```diff
-                     children: Jj.keyModel ? `${Jj.keyModel} is answering with your key.` : Jj.isSuperBot ? `${ND} is answering from your usage.` : AC(cj.current, Jj.model)
+                     children: iZ.keyModel ? `${iZ.keyModel} is answering with your key.` : iZ.isSuperBot ? `${aP} is answering from your usage.` : eh(QZ.current, iZ.model)
```

#### 925. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16465` → after: `L16465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16465) · [Before (L16465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16465)

```diff
-                   children: bj ? "Your code block runs once in your world, as if you clicked it. If it shows an error, the AI fixes it." : `Your change runs in your world for ${mQ.y/1e3} seconds. If it shows an error, the AI fixes it.`
+                   children: ZZ ? "Your code block runs once in your world, as if you clicked it. If it shows an error, the AI fixes it." : `Your change runs in your world for ${MF.E/1e3} seconds. If it shows an error, the AI fixes it.`
```

#### 926. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16479` → after: `L16479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16479) · [Before (L16479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16479)

```diff
-               children: null !== (bt = tt.shown) && void 0 !== bt ? bt : tt.text
+               children: null !== (cJ = JJ.shown) && void 0 !== cJ ? cJ : JJ.text
```

#### 927. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16482` → after: `L16482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16482) · [Before (L16482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16482)

```diff
-               children: [tt.id === Xb ? "Pick Bot.xd to send it" : null !== (dt = fJ[jt]) && void 0 !== dt ? dt : "In line", (0, Wt.jsx)("button", {
+               children: [JJ.id === yc ? "Pick Bot.xd to send it" : null !== (eJ = ZS[ZJ]) && void 0 !== eJ ? eJ : "In line", (0, WJ.jsx)("button", {
```

#### 928. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16502` → after: `L16502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16502) · [Before (L16502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16502)

```diff
-                 Pt(null !== (tt = Sb.path) && void 0 !== tt ? tt : st, null !== (jt = Sb.line) && void 0 !== jt ? jt : 1), (0, Vt.f)() && Zt()
+                 KJ(null !== (JJ = ac.path) && void 0 !== JJ ? JJ : VJ, null !== (ZJ = ac.line) && void 0 !== ZJ ? ZJ : 1), (0, hJ.i)() && OJ()
```

#### 929. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16504` → after: `L16504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16504) · [Before (L16504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16504)

```diff
-               children: [Sb.path && Sb.path !== st ? `${Sb.path} line` : "Line", " ", Sb.line]
+               children: [ac.path && ac.path !== VJ ? `${ac.path} line` : "Line", " ", ac.line]
```

#### 930. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16513` → after: `L16513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16513) · [Before (L16513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16513)

```diff
-             ...Ea.f,
+             ...mx.c,
```

#### 931. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16517` → after: `L16517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16517) · [Before (L16517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16517)

```diff
-                 kj(Ut), Pb.current(`Fix this error: ${Ob}`)
+                 fZ(dJ), Kc.current(`Fix this error: ${Hc}`)
```

#### 932. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16522` → after: `L16522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16522) · [Before (L16522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16522)

```diff
-             ...Ea.f,
+             ...mx.c,
```

#### 933. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16526` → after: `L16526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16526) · [Before (L16526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16526)

```diff
-                 kj(Ut), Pb.current(`Explain this error in simple words, and where it is in my code: ${Ob}`)
+                 fZ(dJ), Kc.current(`Explain this error in simple words, and where it is in my code: ${Hc}`)
```

#### 934. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16573` → after: `L16573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16573) · [Before (L16573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16573)

```diff
-               placeholder: Xj ? `How should ${VJ(Xj)} change?` : xd ? "Or type your own answer here" : "Ask AI",
+               placeholder: yZ ? `How should ${gh(yZ)} change?` : de ? "Or type your own answer here" : "Ask AI",
```

#### 935. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16580` → after: `L16580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16580) · [Before (L16580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16580)

```diff
-             }), (0, Wt.jsx)(Jt.q, {
+             }), (0, WJ.jsx)(iJ.o, {
```

#### 936. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16585` → after: `L16585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16585) · [Before (L16585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16585)

```diff
-               children: (0, Wt.jsx)(pt.d, {
+               children: (0, WJ.jsx)(SJ.e, {
```

#### 937. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16596` → after: `L16596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16596) · [Before (L16596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16596)

```diff
-             editsOn: mt ? sj : null,
+             editsOn: GJ ? VZ : null,
```

#### 938. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16601-L16603` → after: `L16601-L16603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16601-L16603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16601-L16603) · [Before (L16601-L16603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16601-L16603)

```diff
-               if (Jj) return 0 === Fb.length ? "You can type your next request: it sends when this answer is done." : 1 === Fb.length ? "1 request waiting: it sends when this answer is done." : `${Fb.length} requests waiting: they send one at a time.`;
-               if (gd && Nj) return `Your next question goes to Bot.xd, then back to ${gd.model.name}.`;
-               if (gd) return `Your question and code go to ${PW(gd.provider,gd.baseUrl,!0)}.${Oj?"":" Safety check off."}`;
+               if (iZ) return 0 === Bc.length ? "You can type your next request: it sends when this answer is done." : 1 === Bc.length ? "1 request waiting: it sends when this answer is done." : `${Bc.length} requests waiting: they send one at a time.`;
+               if (Ke && bZ) return `Your next question goes to Bot.xd, then back to ${Ke.model.name}.`;
+               if (Ke) return `Your question and code go to ${yW(Ke.provider,Ke.baseUrl,!0)}.${HZ?"":" Safety check off."}`;
```

#### 939. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16606` → after: `L16606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16606) · [Before (L16606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16606)

```diff
-                   return tt <= jt ? null : `Limit resets in ${(0,YD.e)(Math.ceil((tt-jt)/6e4))}`
+                   return JJ <= ZJ ? null : `Limit resets in ${(0,HP.e)(Math.ceil((JJ-ZJ)/6e4))}`
```

#### 940. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16618` → after: `L16618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16618) · [Before (L16618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16618)

```diff
-               return Nb > Aj ? `Send now and it starts by itself. ${EC(Nb-Aj)}` : null
+               return bc > TZ ? `Send now and it starts by itself. ${Xi(bc-TZ)}` : null
```

#### 941. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16626` → after: `L16626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16626) · [Before (L16626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16626)

```diff
-       onPrevious: "aiPanel" === Ad ? Zt : void 0,
+       onPrevious: "aiPanel" === Xe ? OJ : void 0,
```

#### 942. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16631` → after: `L16631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16631) · [Before (L16631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16631)

```diff
- }, 41205: (tt, jt, bt) => {
+ }, 41368: (JJ, ZJ, cJ) => {
```

#### 943. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16634-L16635` → after: `L16634-L16635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16634-L16635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16634-L16635) · [Before (L16634-L16635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16634-L16635)

```diff
-     g: () => Kt,
-     i: () => qt
+     h: () => nJ,
+     j: () => sJ
```

#### 944. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16644` → after: `L16644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16644) · [Before (L16644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16644)

```diff
-     const jt = (null !== tt && void 0 !== tt ? tt : "").match(/-?\d+(?:\.\d+)?/g);
+     const ZJ = (null !== JJ && void 0 !== JJ ? JJ : "").match(/-?\d+(?:\.\d+)?/g);
```

#### 945. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16649` → after: `L16649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16649) · [Before (L16649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16649)

```diff
-     return tt === jt ? String(tt) : `${tt}-${jt}`
+     return JJ === ZJ ? String(JJ) : `${JJ}-${ZJ}`
```

#### 946. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16663` → after: `L16663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16663) · [Before (L16663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16663)

```diff
-           const tt = `${Qt} ${Ct} ${qt}`,
+           const JJ = `${xJ} ${FJ} ${sJ}`,
```

#### 947. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16677` → after: `L16677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16677) · [Before (L16677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16677)

```diff
-     return qt.push(...Kt.values()), qt.sort(((tt, jt) => tt.z0 - jt.z0 || tt.x0 - jt.x0)).map((tt => `x${Wt(tt.x0,tt.x1)} z${Wt(tt.z0,tt.z1)} ${tt.name}`))
+     return sJ.push(...nJ.values()), sJ.sort(((JJ, ZJ) => JJ.z0 - ZJ.z0 || JJ.x0 - ZJ.x0)).map((JJ => `x${WJ(JJ.x0,JJ.x1)} z${WJ(JJ.z0,JJ.z1)} ${JJ.name}`))
```

#### 948. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16684-L16685` → after: `L16684-L16685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16684-L16685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16684-L16685) · [Before (L16684-L16685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16684-L16685)

```diff
-       Jt = [`The chunk from ${tt.join(" ")} to ${Qt.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
-     null !== qt && Jt.push(`The player's feet are at ${qt.map(Math.floor).join(" ")}, ${Ct?"in this chunk":"outside this chunk"}.`);
+       iJ = [`The chunk from ${JJ.join(" ")} to ${xJ.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
+     null !== sJ && iJ.push(`The player's feet are at ${sJ.map(Math.floor).join(" ")}, ${FJ?"in this chunk":"outside this chunk"}.`);
```

#### 949. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16690` → after: `L16690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16690) · [Before (L16690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16690)

```diff
-       (null === Kt || void 0 === Kt ? void 0 : Kt.boxes) === qt ? Kt.to = dt : Vt.push({
+       (null === nJ || void 0 === nJ ? void 0 : nJ.boxes) === sJ ? nJ.to = eJ : hJ.push({
```

#### 950. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16700` → after: `L16700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16700) · [Before (L16700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16700)

```diff
-       const tt = `y${Wt(dt.from,dt.to)}: ${dt.boxes}`;
+       const JJ = `y${WJ(eJ.from,eJ.to)}: ${eJ.boxes}`;
```

#### 951. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16702` → after: `L16702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16702) · [Before (L16702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16702)

```diff
-         Jt.push(`Cut short: the layers from y${dt.from} up aren't shown, as there are too many blocks.`);
+         iJ.push(`Cut short: the layers from y${eJ.from} up aren't shown, as there are too many blocks.`);
```

#### 952. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16709` → after: `L16709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16709) · [Before (L16709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16709)

```diff
- }, 5620: (tt, jt, bt) => {
+ }, 5705: (JJ, ZJ, cJ) => {
```

#### 953. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16711` → after: `L16711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16711) · [Before (L16711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16711)

```diff
-     b: () => Dt,
+     d: () => PJ,
```

#### 954. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16714-L16715` → after: `L16714-L16715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16714-L16715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16714-L16715) · [Before (L16714-L16715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16714-L16715)

```diff
-     m: () => Wt,
-     q: () => Kt
+     l: () => WJ,
+     n: () => nJ
```

#### 955. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16717` → after: `L16717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16717) · [Before (L16717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16717)

```diff
-   var dt = bt(5614);
+   var eJ = cJ(5699);
```

#### 956. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16726` → after: `L16726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16726) · [Before (L16726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16726)

```diff
-     Wt = `${dt.o} lists every page of the Bloxd Code API docs.`;
+     WJ = `${eJ.k} lists every page of the Bloxd Code API docs.`;
```

#### 957. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16729` → after: `L16729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16729) · [Before (L16729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16729)

```diff
-     return `${tt.url}${encodeURIComponent(jt.toWellFormed())}`
+     return `${JJ.url}${encodeURIComponent(ZJ.toWellFormed())}`
```

#### 958. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16742` → after: `L16742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16742) · [Before (L16742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16742)

```diff
- }, 5614: (tt, jt, bt) => {
+ }, 5699: (JJ, ZJ, cJ) => {
```

#### 959. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16744-L16747` → after: `L16744-L16746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16744-L16746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16744-L16746) · [Before (L16744-L16747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16744-L16747)

```diff
-     B: () => nt,
-     D: () => It,
-     d: () => qt,
-     h: () => Qt,
+     c: () => sJ,
+     f: () => xJ,
+     g: () => nJ,
```

#### 960. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16749` → after: `L16748-L16749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16748-L16749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16748-L16749) · [Before (L16749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16749)

```diff
-     o: () => Wt,
+     l: () => PJ,
+     n: () => gJ,
```

#### 961. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16751-L16753` → after: `L16751-L16753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16751-L16753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16751-L16753) · [Before (L16751-L16753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16751-L16753)

```diff
-     r: () => ot,
-     v: () => Jt,
-     x: () => Vt
+     q: () => hJ,
+     s: () => tJ,
+     t: () => RJ
```

#### 962. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16755` → after: `L16755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16755) · [Before (L16755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16755)

```diff
-   var dt = bt(1686);
+   var eJ = cJ(1693);
```

#### 963. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16758` → after: `L16758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16758) · [Before (L16758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16758)

```diff
-     Wt = `${dt.e}${Kt}`,
+     WJ = `${eJ.e}${nJ}`,
```

#### 964. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16767` → after: `L16767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16767) · [Before (L16767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16767)

```diff
-     return `/docs/${Ct(tt)}.md`
+     return `/docs/${FJ(JJ)}.md`
```

#### 965. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16771` → after: `L16771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16771) · [Before (L16771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16771)

```diff
-     return `/docs/${Ct(tt)}/${jt+1}.md`
+     return `/docs/${FJ(JJ)}/${ZJ+1}.md`
```

#### 966. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L16792` → after: `L16792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR16792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L16792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/107.js#L16792) · [Before (L16792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/107.js#L16792)

```diff
-     return `/docsHtml/${Ct(tt)}.html`
+     return `/docsHtml/${FJ(JJ)}.html`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/108.js` (2ftl9.b431fc5e → 75ii39.2d2d305d)

- **File**: `bundles/bloxd.io/chunks/js/108.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141)

#### 1. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L4)

```diff
-   45255: (tt, jt, bt) => {
+   45412: (JJ, ZJ, cJ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6-L10` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L6-L10) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L6-L10)

```diff
-       DOCS_AGENT_PART_CHARS: () => Gj.d,
-       DOCS_LLMS_FULL_TXT_PATH: () => Gj.h,
-       DOCS_LLMS_TXT_PATH: () => Gj.k,
-       DOCS_LLMS_TXT_URL: () => Gj.o,
-       ROOT_LLMS_TXT_PATH: () => Gj.p,
+       DOCS_AGENT_PART_CHARS: () => MZ.c,
+       DOCS_LLMS_FULL_TXT_PATH: () => MZ.f,
+       DOCS_LLMS_TXT_PATH: () => MZ.g,
+       DOCS_LLMS_TXT_URL: () => MZ.k,
+       ROOT_LLMS_TXT_PATH: () => MZ.l,
```

#### 3. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L12)

```diff
-       arcadeModeStaticConfig: () => nt.e,
+       arcadeModeStaticConfig: () => tJ.c,
```

#### 4. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L14) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L14)

```diff
-       backroomsStaticConfig: () => qj.b,
+       backroomsStaticConfig: () => eZ.c,
```

#### 5. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L17-L19) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L17-L19)

```diff
-       bloxdAggregatorConfig: () => Dt.c,
-       bloxdPreprodAggregatorConfig: () => Qt.e,
-       bloxdStagingAggregatorConfig: () => Ct.c,
+       bloxdAggregatorConfig: () => PJ.d,
+       bloxdPreprodAggregatorConfig: () => xJ.d,
+       bloxdStagingAggregatorConfig: () => FJ.d,
```

#### 6. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L22` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L22) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L22)

```diff
-       classicStaticConfig: () => mt.b,
+       classicStaticConfig: () => GJ.e,
```

#### 7. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L26-L27` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L26-L27) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L26-L27)

```diff
-       cookingStaticConfig: () => Xt.d,
-       coolMathGamesAggregatorConfig: () => Jt.d,
+       cookingStaticConfig: () => yJ.c,
+       coolMathGamesAggregatorConfig: () => iJ.e,
```

#### 8. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L29) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L29)

```diff
-       crazyGamesNinetyNineNightsBundle: () => Vt.e,
+       crazyGamesNinetyNineNightsBundle: () => hJ.d,
```

#### 9. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L31-L33` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L31-L33) · [Before (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L31-L33)

```diff
-       customGameSettings: () => dt.f,
-       customGamesListingHeading: () => ej.d,
-       customGamesListingPath: () => ej.e,
+       customGameSettings: () => eJ.g,
+       customGamesListingHeading: () => kZ.c,
+       customGamesListingPath: () => kZ.g,
```

#### 10. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L35-L39` → after: `L35-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L35-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L35-L39) · [Before (L35-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L35-L39)

```diff
-       docsPageHtmlPath: () => Gj.r,
-       docsPageMarkdownPath: () => Gj.v,
-       docsPagePartPath: () => Gj.x,
-       docsPageTitles: () => vj.b,
-       docsSitePageMarkdownPath: () => Gj.B,
+       docsPageHtmlPath: () => MZ.n,
+       docsPageMarkdownPath: () => MZ.p,
+       docsPagePartPath: () => MZ.q,
+       docsPageTitles: () => EZ.e,
+       docsSitePageMarkdownPath: () => MZ.s,
```

#### 11. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L41-L45` → after: `L41-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L41-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L41-L45) · [Before (L41-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L41-L45)

```diff
-       doodleStaticConfig: () => St.d,
-       dressUpStaticConfig: () => kt.e,
-       eatToGrowStaticConfig: () => dj.b,
-       escapeHtml: () => vj.d,
-       eviltowerStaticConfig: () => it.e,
+       doodleStaticConfig: () => aJ.b,
+       dressUpStaticConfig: () => fJ.d,
+       eatToGrowStaticConfig: () => cZ.d,
+       escapeHtml: () => EZ.f,
+       eviltowerStaticConfig: () => qJ.d,
```

#### 12. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L47-L79` → after: `L47-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L47-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L47-L79) · [Before (L47-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L47-L79)

```diff
-       extractionStaticConfig: () => Et.b,
-       firstPartyStudioGames: () => Kt.c,
-       fishingStaticConfig: () => Tt.d,
-       gameImageVariantHeights: () => Yj.b,
-       gameImageVariantsEncoding: () => Bj.b,
-       getAllAggregatorGameNames: () => Wt.b,
-       getConfiguredGameImagePaths: () => Nj.d,
-       getCustomGameFromPath: () => vj.e,
-       getCustomGameListingPage: () => ej.i,
-       getCustomGamePagePath: () => vj.f,
-       getCustomGamePageRedirectPath: () => vj.h,
-       getCustomGameSchematicIdFromPath: () => vj.k,
-       getCustomGameThumbnailCandidates: () => Rj.b,
-       getCustomGameThumbnailUrls: () => Rj.e,
-       getCustomGameUrlIdFromPath: () => vj.m,
-       getFirstPartyStudioGameName: () => Kt.f,
- ... (17 more removed lines; see GitHub link above)
+       extractionStaticConfig: () => DJ.e,
+       firstPartyStudioGames: () => nJ.d,
+       fishingStaticConfig: () => CJ.c,
+       gameImageVariantHeights: () => AZ.d,
+       gameImageVariantsEncoding: () => LZ.d,
+       getAllAggregatorGameNames: () => WJ.d,
+       getConfiguredGameImagePaths: () => bZ.c,
+       getCustomGameFromPath: () => EZ.g,
+       getCustomGameListingPage: () => kZ.k,
+       getCustomGamePagePath: () => EZ.j,
+       getCustomGamePageRedirectPath: () => EZ.l,
+       getCustomGameSchematicIdFromPath: () => EZ.p,
+       getCustomGameThumbnailCandidates: () => jZ.d,
+       getCustomGameThumbnailUrls: () => jZ.h,
+       getCustomGameUrlIdFromPath: () => EZ.r,
+       getFirstPartyStudioGameName: () => nJ.g,
+ ... (17 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L81-L88` → after: `L81-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L81-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L81-L88) · [Before (L81-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L81-L88)

```diff
-       getPlayerSeoMetadata: () => vj.K,
-       getSeoMetaTagAttributes: () => vj.L,
-       getShaderPackPolicy: () => dt.i,
-       getShaderPackSeoMetadata: () => vj.O,
-       getStaticGameConfig: () => dt.l,
-       getStaticPageSeoMetadata: () => vj.Q,
-       getUndescribedPageSeoMetadata: () => vj.S,
-       goalRushStaticConfig: () => wt.d,
+       getPlayerSeoMetadata: () => EZ.O,
+       getSeoMetaTagAttributes: () => EZ.S,
+       getShaderPackPolicy: () => eJ.k,
+       getShaderPackSeoMetadata: () => EZ.V,
+       getStaticGameConfig: () => eJ.o,
+       getStaticPageSeoMetadata: () => EZ.W,
+       getUndescribedPageSeoMetadata: () => EZ.X,
+       goalRushStaticConfig: () => UJ.b,
```

#### 14. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L90-L92` → after: `L90-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L90-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L90-L92) · [Before (L90-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L90-L92)

```diff
-       greenvilleStaticConfig: () => Mt.b,
-       heroesvbrainrotsStaticConfig: () => At.d,
-       hideseekStaticConfig: () => st.b,
+       greenvilleStaticConfig: () => vJ.d,
+       heroesvbrainrotsStaticConfig: () => TJ.b,
+       hideseekStaticConfig: () => VJ.e,
```

#### 15. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L94-L95` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L94-L95) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L94-L95)

```diff
-       isGameIndexed: () => vj.T,
-       knockoutStaticConfig: () => yt.b,
+       isGameIndexed: () => EZ._,
+       knockoutStaticConfig: () => rJ.c,
```

#### 16. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L97-L100` → after: `L97-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L97-L100) · [Before (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L97-L100)

```diff
-       loadGamePageContent: () => Oj.i,
-       luckyBattlegroundsStaticConfig: () => Ot.c,
-       luckyTowersStaticConfig: () => vt.c,
-       murderMysteryStaticConfig: () => ct.e,
+       loadGamePageContent: () => HZ.k,
+       luckyBattlegroundsStaticConfig: () => HJ.d,
+       luckyTowersStaticConfig: () => EJ.e,
+       murderMysteryStaticConfig: () => QJ.c,
```

#### 17. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L103-L106` → after: `L103-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L103-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L103-L106) · [Before (L103-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L103-L106)

```diff
-       normaliseFirstPartyGameNames: () => Kt.g,
-       oneBlockStaticConfig: () => Rt.d,
-       paintballStaticConfig: () => Ut.e,
-       parkourStaticConfig: () => pt.d,
+       normaliseFirstPartyGameNames: () => nJ.h,
+       oneBlockStaticConfig: () => jJ.e,
+       paintballStaticConfig: () => dJ.b,
+       parkourStaticConfig: () => SJ.c,
```

#### 18. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L108-L109` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L108-L109) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L108-L109)

```diff
-       piratesStaticConfig: () => Yt.c,
-       plotsStaticConfig: () => Bt.b,
+       piratesStaticConfig: () => AJ.b,
+       plotsStaticConfig: () => LJ.d,
```

#### 19. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L111` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L111) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L111)

```diff
-       pvpCivStaticConfig: () => bj.d,
+       pvpCivStaticConfig: () => ZZ.e,
```

#### 20. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L113-L114` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L113-L114) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L113-L114)

```diff
-       rankedStaticConfig: () => ut.e,
-       readDocsPageMarkdownPath: () => Gj.D,
+       rankedStaticConfig: () => lJ.b,
+       readDocsPageMarkdownPath: () => MZ.t,
```

#### 21. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L116-L118` → after: `L116-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L116-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L116-L118) · [Before (L116-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L116-L118)

```diff
-       renderSeoMetaTags: () => vj.X,
-       rocketParkourStaticConfig: () => Zt.e,
-       rocketSpleefStaticConfig: () => Nt.e,
+       renderSeoMetaTags: () => EZ.cb,
+       rocketParkourStaticConfig: () => OJ.c,
+       rocketSpleefStaticConfig: () => bJ.c,
```

#### 22. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L120-L124` → after: `L120-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L120-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L120-L124) · [Before (L120-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L120-L124)

```diff
-       shootingStaticConfig: () => It.b,
-       simonSaysStaticConfig: () => Ft.c,
-       skyIslandsStaticConfig: () => ft.b,
-       skyblockStaticConfig: () => zt.d,
-       skywarsStaticConfig: () => lt.c,
+       shootingStaticConfig: () => RJ.d,
+       simonSaysStaticConfig: () => BJ.b,
+       skyIslandsStaticConfig: () => XJ.c,
+       skyblockStaticConfig: () => IJ.e,
+       skywarsStaticConfig: () => wJ.b,
```

#### 23. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L126` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L126) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L126)

```diff
-       testGymStaticConfig: () => rt.e,
+       testGymStaticConfig: () => pJ.b,
```

#### 24. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L128) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L128)

```diff
-       tsunamiStaticConfig: () => gt.e,
+       tsunamiStaticConfig: () => NJ.c,
```

#### 25. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L132) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L132)

```diff
-     var dt = bt(830);
+     var eJ = cJ(829);
```

#### 26. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L136-L140` → after: `L136-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L136-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L136-L140) · [Before (L136-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L136-L140)

```diff
-       return null !== (jt = null === (bt = (0, dt.l)(tt)) || void 0 === bt ? void 0 : bt.defaultListedVariation) && void 0 !== jt ? jt : tt
-     }
-     var Kt = bt(1072),
-       Wt = bt(1103),
-       Dt = bt(822),
+       return null !== (ZJ = null === (cJ = (0, eJ.o)(JJ)) || void 0 === cJ ? void 0 : cJ.defaultListedVariation) && void 0 !== ZJ ? ZJ : JJ
+     }
+     var nJ = cJ(1078),
+       WJ = cJ(1102),
+       PJ = cJ(820),
```

#### 27. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L142) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L142)

```diff
-       Ct = bt(815),
+       FJ = cJ(816),
```

#### 28. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L146-L158` → after: `L148-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L148-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L148-L156) · [Before (L146-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L146-L158)

```diff
-       It = bt(865),
-       Tt = bt(843),
-       nt = bt(851),
-       ot = bt(859),
-       rt = bt(863),
-       it = bt(869),
-       Rt = bt(873),
-       zt = bt(877),
-       lt = bt(887),
-       Bt = bt(894),
-       Yt = bt(900),
-       Nt = bt(906),
-       vt = bt(908),
+       tJ = cJ(845),
+       gJ = cJ(852),
+       pJ = cJ(857),
+       qJ = cJ(867),
+       jJ = cJ(876),
+       IJ = cJ(882),
+       wJ = cJ(896),
+       LJ = cJ(899),
+       AJ = cJ(905),
```

#### 29. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L160-L169` → after: `L158-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L158-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L158-L168) · [Before (L160-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L160-L169)

```diff
-       St = bt(917),
-       Mt = bt(921),
-       Ht = bt(928),
-       ct = bt(934),
-       st = bt(937),
-       mt = bt(942),
-       et = bt(946),
-       Ut = bt(949),
-       Gt = bt(957),
-       xt = bt(966),
+       EJ = cJ(916),
+       HJ = cJ(922),
+       aJ = cJ(930),
+       vJ = cJ(932),
+       zJ = cJ(935),
+       QJ = cJ(939),
+       VJ = cJ(948),
+       GJ = cJ(956),
+       kJ = cJ(963),
+       dJ = cJ(965),
+       MJ = cJ(968),
```

#### 30. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L171-L176` → after: `L170-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L170-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L170-L172) · [Before (L171-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L171-L176)

```diff
-       Zt = bt(978),
-       Pt = bt(980),
-       ut = bt(983),
-       gt = bt(986),
-       Xt = bt(989),
-       Et = bt(992),
+       uJ = cJ(979),
+       OJ = cJ(988),
+       KJ = cJ(990),
```

#### 31. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L178` → after: `L174-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L174-L175) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L178)

```diff
-       yt = bt(1e3),
+       NJ = cJ(997),
+       yJ = cJ(999),
```

#### 32. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L180-L182` → after: `L177-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L177-L178) · [Before (L180-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L180-L182)

```diff
-       kt = bt(1015),
-       ft = bt(1021),
-       wt = bt(1024),
+       BJ = cJ(1011),
+       rJ = cJ(1020),
```

#### 33. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L184-L188` → after: `L180-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L180-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L180-L188) · [Before (L184-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L184-L188)

```diff
-       tj = bt(1037),
-       jj = bt(1045),
-       bj = bt(1053),
-       dj = bt(1059),
-       qj = bt(1064);
+       fJ = cJ(1036),
+       XJ = cJ(1039),
+       UJ = cJ(1042),
+       TJ = cJ(1051),
+       oJ = cJ(1056),
+       JZ = cJ(1061),
+       ZZ = cJ(1066),
+       cZ = cJ(1068),
+       eZ = cJ(1070);
```

#### 34. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L404-L411` → after: `L404-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L404-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L404-L411) · [Before (L404-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L404-L411)

```diff
-     var Rj = bt(1668),
-       zj = bt(1677),
-       lj = bt(4774),
-       Bj = bt(4788),
-       Yj = bt(1670),
-       Nj = bt(4782),
-       vj = bt(1639),
-       Oj = bt(1699);
+     var jZ = cJ(1673),
+       IZ = cJ(1686),
+       wZ = cJ(4853),
+       LZ = cJ(4860),
+       AZ = cJ(1679),
+       bZ = cJ(4856),
+       EZ = cJ(1646),
+       HZ = cJ(1706);
```

#### 35. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L414-L433` → after: `L414-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L414-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L414-L433) · [Before (L414-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L414-L433)

```diff
-       return `<${tt}><h2>${(0,vj.d)(jt)}</h2>${bt}</${tt}>`
-     }
- 
-     function Mj(tt) {
-       return tt.map((tt => `<p>${(0,vj.d)(tt)}</p>`)).join("")
-     }
- 
-     function Hj(tt) {
-       return `<ul>${tt.map((tt=>`<li>${tt}</li>`)).join("")}</ul>`
-     }
- 
-     function cj(tt) {
-       return Hj(tt.map(vj.d))
-     }
- 
-     function sj(tt, jt) {
- ... (4 more removed lines; see GitHub link above)
+       return `<${JJ}><h2>${(0,EZ.f)(ZJ)}</h2>${cJ}</${JJ}>`
+     }
+ 
+     function vZ(JJ) {
+       return JJ.map((JJ => `<p>${(0,EZ.f)(JJ)}</p>`)).join("")
+     }
+ 
+     function zZ(JJ) {
+       return `<ul>${JJ.map((JJ=>`<li>${JJ}</li>`)).join("")}</ul>`
+     }
+ 
+     function QZ(JJ) {
+       return zZ(JJ.map(EZ.f))
+     }
+ 
+     function VZ(JJ, ZJ) {
+ ... (4 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L437` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L437) · [Before (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L437)

```diff
-       const bt = (0, vj.v)(tt);
+       const cJ = (0, EZ.A)(JJ);
```

#### 37. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L439-L440` → after: `L439-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L439-L440) · [Before (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L439-L440)

```diff
-       const dt = await (0, Oj.i)(bt),
-         qt = (0, Oj.f)(dt),
+       const eJ = await (0, HZ.k)(cJ),
+         sJ = (0, HZ.i)(eJ),
```

#### 38. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L446` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L446) · [Before (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L446)

```diff
-           return `<h3>${(0,vj.d)(jt)}</h3><p>${(0,vj.d)(bt)}</p>`
+           return `<h3>${(0,EZ.f)(ZJ)}</h3><p>${(0,EZ.f)(cJ)}</p>`
```

#### 39. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L448-L452` → after: `L448-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L448-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L448-L452) · [Before (L448-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L448-L452)

```diff
-       return `<main style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"><article>${[`<header><h1>${(0,vj.d)(dt.name)}</h1><p>${(0,vj.d)(dt.description)}</p></header>`,Sj("section",qt.whatIs,Mj(dt.whatIs)),Sj("section",qt.howToPlay,Mj(dt.howToPlay)) … [truncated]
-     }
-     var ej = bt(1691),
-       Uj = bt(1686),
-       Gj = bt(5614)
+       return `<main style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"><article>${[`<header><h1>${(0,EZ.f)(eJ.name)}</h1><p>${(0,EZ.f)(eJ.description)}</p></header>`,aZ("section",sJ.whatIs,vZ(eJ.whatIs)),aZ("section",sJ.howToPlay,vZ(eJ.howToPlay)) … [truncated]
+     }
+     var kZ = cJ(1698),
+       dZ = cJ(1693),
+       MZ = cJ(5699)
```

#### 40. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L454` → after: `L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L454) · [Before (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L454)

```diff
-   5614: (tt, jt, bt) => {
+   5699: (JJ, ZJ, cJ) => {
```

#### 41. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L456-L459` → after: `L456-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L456-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L456-L458) · [Before (L456-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L456-L459)

```diff
-       B: () => nt,
-       D: () => It,
-       d: () => qt,
-       h: () => Qt,
+       c: () => sJ,
+       f: () => xJ,
+       g: () => nJ,
```

#### 42. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L461` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L460-L461) · [Before (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L461)

```diff
-       o: () => Wt,
+       l: () => PJ,
+       n: () => gJ,
```

#### 43. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L463-L465` → after: `L463-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L463-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L463-L465) · [Before (L463-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L463-L465)

```diff
-       r: () => ot,
-       v: () => Jt,
-       x: () => Vt
+       q: () => hJ,
+       s: () => tJ,
+       t: () => RJ
```

#### 44. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L467` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L467) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L467)

```diff
-     var dt = bt(1686);
+     var eJ = cJ(1693);
```

#### 45. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L470` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L470) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L470)

```diff
-       Wt = `${dt.e}${Kt}`,
+       WJ = `${eJ.e}${nJ}`,
```

#### 46. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L479` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L479) · [Before (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L479)

```diff
-       return `/docs/${Ct(tt)}.md`
+       return `/docs/${FJ(JJ)}.md`
```

#### 47. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L483` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L483) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L483)

```diff
-       return `/docs/${Ct(tt)}/${jt+1}.md`
+       return `/docs/${FJ(JJ)}/${ZJ+1}.md`
```

#### 48. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L504` → after: `L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/108.js#L504) · [Before (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/108.js#L504)

```diff
-       return `/docsHtml/${Ct(tt)}.html`
+       return `/docsHtml/${FJ(JJ)}.html`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/109.js` (2ftl9.b431fc5e → 75ii39.2d2d305d)

- **File**: `bundles/bloxd.io/chunks/js/109.js` (4005 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df)

#### 1. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L1)

```diff
- /*! For license information please see 2ftl9.109.318f59ab.chunk.js.LICENSE.txt */
+ /*! For license information please see 75ii39.109.7d5f242d.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L5` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L5) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L5)

```diff
-   41145: () => {
+   41279: () => {
```

#### 3. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L8)

```diff
-   41158: (tt, jt, bt) => {
+   41303: (JJ, ZJ, cJ) => {
```

#### 4. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L21)

```diff
-       nt = bt(5753).b,
+       tJ = cJ(5837).c,
```

#### 5. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L36) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L36)

```diff
-         var pt = 0 === Ct ? bt : 1 === Ct ? dt : qt;
+         var SJ = 0 === FJ ? cJ : 1 === FJ ? eJ : sJ;
```

#### 6. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L46-L47` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L46-L47) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L46-L47)

```diff
-           var zt = ot > 0 ? (Jt[Ct] - Wt[Ct]) / ot : (Vt[Ct] - Kt[Ct]) / ot,
-             lt = ot > 0 ? (Vt[Ct] - Qt - Kt[Ct]) / ot : (Jt[Ct] + Qt - Wt[Ct]) / ot;
+           var IJ = gJ > 0 ? (iJ[FJ] - WJ[FJ]) / gJ : (hJ[FJ] - nJ[FJ]) / gJ,
+             wJ = gJ > 0 ? (hJ[FJ] - xJ - nJ[FJ]) / gJ : (iJ[FJ] + xJ - WJ[FJ]) / gJ;
```

#### 7. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L74-L75` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L74-L75) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L74-L75)

```diff
-         var zt = It ? rt + 1 - nt : nt - rt;
-         zt < 0 && (zt = 0), Qt[pt] = Rt < 1 / 0 ? Rt * zt : 1 / 0
+         var IJ = RJ ? pJ + 1 - tJ : tJ - pJ;
+         IJ < 0 && (IJ = 0), xJ[SJ] = jJ < 1 / 0 ? jJ * IJ : 1 / 0
```

#### 8. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L156-L157` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L156-L157) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L156-L157)

```diff
-           var Pt = Mt ? nt : 1;
-           if (Gt > 0 ? Vt[Bt] = Math.round(Vt[Bt] * Pt) / Pt : Ct[Bt] = Math.round(Ct[Bt] * Pt) / Pt, jt(zt, Bt, Gt, xt)) return zt;
+           var KJ = vJ ? tJ : 1;
+           if (MJ > 0 ? hJ[LJ] = Math.round(hJ[LJ] * KJ) / KJ : FJ[LJ] = Math.round(FJ[LJ] * KJ) / KJ, ZJ(IJ, LJ, MJ, YJ)) return IJ;
```

#### 9. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L186` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L186) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L186)

```diff
-   41205: (tt, jt, bt) => {
+   41368: (JJ, ZJ, cJ) => {
```

#### 10. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L189-L190` → after: `L189-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L189-L190) · [Before (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L189-L190)

```diff
-       g: () => Kt,
-       i: () => qt
+       h: () => nJ,
+       j: () => sJ
```

#### 11. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L199) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L199)

```diff
-       const jt = (null !== tt && void 0 !== tt ? tt : "").match(/-?\d+(?:\.\d+)?/g);
+       const ZJ = (null !== JJ && void 0 !== JJ ? JJ : "").match(/-?\d+(?:\.\d+)?/g);
```

#### 12. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L204` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L204) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L204)

```diff
-       return tt === jt ? String(tt) : `${tt}-${jt}`
+       return JJ === ZJ ? String(JJ) : `${JJ}-${ZJ}`
```

#### 13. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L218` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L218) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L218)

```diff
-             const tt = `${Qt} ${Ct} ${qt}`,
+             const JJ = `${xJ} ${FJ} ${sJ}`,
```

#### 14. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L232) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L232)

```diff
-       return qt.push(...Kt.values()), qt.sort(((tt, jt) => tt.z0 - jt.z0 || tt.x0 - jt.x0)).map((tt => `x${Wt(tt.x0,tt.x1)} z${Wt(tt.z0,tt.z1)} ${tt.name}`))
+       return sJ.push(...nJ.values()), sJ.sort(((JJ, ZJ) => JJ.z0 - ZJ.z0 || JJ.x0 - ZJ.x0)).map((JJ => `x${WJ(JJ.x0,JJ.x1)} z${WJ(JJ.z0,JJ.z1)} ${JJ.name}`))
```

#### 15. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L239-L240` → after: `L239-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L239-L240) · [Before (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L239-L240)

```diff
-         Jt = [`The chunk from ${tt.join(" ")} to ${Qt.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
-       null !== qt && Jt.push(`The player's feet are at ${qt.map(Math.floor).join(" ")}, ${Ct?"in this chunk":"outside this chunk"}.`);
+         iJ = [`The chunk from ${JJ.join(" ")} to ${xJ.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
+       null !== sJ && iJ.push(`The player's feet are at ${sJ.map(Math.floor).join(" ")}, ${FJ?"in this chunk":"outside this chunk"}.`);
```

#### 16. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L245) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L245)

```diff
-         (null === Kt || void 0 === Kt ? void 0 : Kt.boxes) === qt ? Kt.to = dt : Vt.push({
+         (null === nJ || void 0 === nJ ? void 0 : nJ.boxes) === sJ ? nJ.to = eJ : hJ.push({
```

#### 17. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L255` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L255) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L255)

```diff
-         const tt = `y${Wt(dt.from,dt.to)}: ${dt.boxes}`;
+         const JJ = `y${WJ(eJ.from,eJ.to)}: ${eJ.boxes}`;
```

#### 18. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L257` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L257) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L257)

```diff
-           Jt.push(`Cut short: the layers from y${dt.from} up aren't shown, as there are too many blocks.`);
+           iJ.push(`Cut short: the layers from y${eJ.from} up aren't shown, as there are too many blocks.`);
```

#### 19. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L265) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L265)

```diff
-   41211: (tt, jt, bt) => {
+   41375: (JJ, ZJ, cJ) => {
```

#### 20. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L267-L268` → after: `L267-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L267-L268) · [Before (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L267-L268)

```diff
-       c: () => dt,
-       f: () => qt
+       e: () => eJ,
+       h: () => sJ
```

#### 21. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L273` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L273) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L273)

```diff
-   40740: (tt, jt, bt) => {
+   40886: (JJ, ZJ, cJ) => {
```

#### 22. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L277-L279` → after: `L277-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L277-L279) · [Before (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L277-L279)

```diff
-     var dt = bt(1893),
-       qt = bt(1461),
-       Kt = bt(44),
+     var eJ = cJ(1892),
+       sJ = cJ(1427),
+       nJ = cJ(45),
```

#### 23. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L282-L283` → after: `L282-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L282-L283) · [Before (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L282-L283)

```diff
-       Qt = bt(1545),
-       Ct = bt(75);
+       xJ = cJ(1536),
+       FJ = cJ(80);
```

#### 24. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L288` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L288) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L288)

```diff
-       return "webm" === tt ? Jt : Vt
+       return "webm" === JJ ? iJ : hJ
```

#### 25. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L369` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L369) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L369)

```diff
-             children: `Your device does not support exporting. Try recording with an external software like ${tt}.`
+             children: `Your device does not support exporting. Try recording with an external software like ${JJ}.`
```

#### 26. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L372` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L372) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L372)

```diff
-             children: (0, nt.jsx)(Qt.H, {
+             children: (0, tJ.jsx)(xJ.Q, {
```

#### 27. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L444` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L444) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L444)

```diff
-           children: [(0, nt.jsx)(Qt.q, {
+           children: [(0, tJ.jsx)(xJ.o, {
```

#### 28. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L454` → after: `L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L454) · [Before (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L454)

```diff
-           }), (0, nt.jsx)(Qt.H, {
+           }), (0, tJ.jsx)(xJ.Q, {
```

#### 29. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L464-L466` → after: `L464-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L464-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L464-L466) · [Before (L464-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L464-L466)

```diff
-     var zt = bt(5645),
-       lt = bt(38446),
-       Bt = bt(38449);
+     var IJ = cJ(5730),
+       wJ = cJ(38488),
+       LJ = cJ(38490);
```

#### 30. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L471` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L471) · [Before (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L471)

```diff
-         const tt = (0, Bt.d)();
+         const JJ = (0, LJ.b)();
```

#### 31. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L476` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L476) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L476)

```diff
-           of lt.g)
+           of wJ.f)
```

#### 32. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L505` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L505) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L505)

```diff
-     var Ot = bt(40563);
+     var HJ = cJ(40661);
```

#### 33. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L509` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L509) · [Before (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L509)

```diff
-       tt.holdInput(!1), (0, Ot.h)(!1)
+       JJ.holdInput(!1), (0, HJ.d)(!1)
```

#### 34. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L513` → after: `L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L513) · [Before (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L513)

```diff
-       if ((0, Ot.e)() || St) return;
+       if ((0, HJ.c)() || aJ) return;
```

#### 35. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L555` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L555) · [Before (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L555)

```diff
-       const Jt = null !== (jt = null === (bt = Kt.startFailure) || void 0 === bt ? void 0 : bt.call(Kt)) && void 0 !== jt ? jt : null;
+       const iJ = null !== (ZJ = null === (cJ = nJ.startFailure) || void 0 === cJ ? void 0 : cJ.call(nJ)) && void 0 !== ZJ ? ZJ : null;
```

#### 36. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L561` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L561) · [Before (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L561)

```diff
-           return !(0, Ot.e)() && ((0, Ot.h)(!0), tt.holdInput(!0), !0)
+           return !(0, HJ.c)() && ((0, HJ.d)(!0), JJ.holdInput(!0), !0)
```

#### 37. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L565` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L565) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L565)

```diff
-         Vt = await vt(Wt.includeUi, (() => Kt.canvas()), Kt.hG)
+         hJ = await EJ(WJ.includeUi, (() => nJ.canvas()), nJ.Nk)
```

#### 38. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L578` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L578) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L578)

```diff
-         Tt = Kt.playbackSpeed(), Kt.closeViewer(), Kt.setPlaybackSpeed(1), Kt.pause(), Kt.seekToTick(null !== Dt && void 0 !== Dt ? Dt : 0);
+         CJ = nJ.playbackSpeed(), nJ.closeViewer(), nJ.setPlaybackSpeed(1), nJ.pause(), nJ.seekToTick(null !== PJ && void 0 !== PJ ? PJ : 0);
```

#### 39. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L586` → after: `L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L586) · [Before (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L586)

```diff
-           return null !== bt && void 0 !== bt ? bt : null
+           return null !== cJ && void 0 !== cJ ? cJ : null
```

#### 40. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L593` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L593) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L593)

```diff
-           if (!jt) throw new Error(`No MediaRecorder mime type available for ${tt}`);
+           if (!ZJ) throw new Error(`No MediaRecorder mime type available for ${JJ}`);
```

#### 41. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L636` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L636) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L636)

```diff
-         const Jt = null !== (Bt = null === (Ht = Kt.playbackFailure) || void 0 === Ht ? void 0 : Ht.call(Kt)) && void 0 !== Bt ? Bt : null;
+         const iJ = null !== (LJ = null === (zJ = nJ.playbackFailure) || void 0 === zJ ? void 0 : zJ.call(nJ)) && void 0 !== LJ ? LJ : null;
```

#### 42. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L639` → after: `L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L639) · [Before (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L639)

```diff
-           subtitle: `${Jt} Nothing was saved.`
+           subtitle: `${iJ} Nothing was saved.`
```

#### 43. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L644` → after: `L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L644) · [Before (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L644)

```diff
-         nt.size > 0 ? (0, dt.e)(nt, function(tt, jt) {
+         tJ.size > 0 ? (0, eJ.b)(tJ, function(JJ, ZJ) {
```

#### 44. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L648-L649` → after: `L648-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L648-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L648-L649) · [Before (L648-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L648-L649)

```diff
-           if (tt) return `${tt.replace(/\.bloxdreplay$/i,"")}.${bt}`;
-           return `bloxd-replay-${Date.now()}.${bt}`
+           if (JJ) return `${JJ.replace(/\.bloxdreplay$/i,"")}.${cJ}`;
+           return `bloxd-replay-${Date.now()}.${cJ}`
```

#### 45. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L682` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L682) · [Before (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L682)

```diff
-   5638: (tt, jt, bt) => {
+   5726: (JJ, ZJ, cJ) => {
```

#### 46. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L685` → after: `L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L685) · [Before (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L685)

```diff
-       f: () => Vt
+       e: () => hJ
```

#### 47. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L687) · [Before (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L687)

```diff
-     var dt = bt(5645),
+     var eJ = cJ(5730),
```

#### 48. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L745` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L745) · [Before (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L745)

```diff
-       if (!Kt || !Wt || !qt.e.get("soundOnFromAd")) return () => {};
+       if (!nJ || !WJ || !sJ.d.get("soundOnFromAd")) return () => {};
```

#### 49. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L747` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L747) · [Before (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L747)

```diff
-       return null === (bt = Dt._autoResume) || void 0 === bt || bt.call(Dt), Jt(Kt, Wt, tt, jt, qt.e.get("soundVolume"), (() => {
+       return null === (cJ = PJ._autoResume) || void 0 === cJ || cJ.call(PJ), iJ(nJ, WJ, JJ, ZJ, sJ.d.get("soundVolume"), (() => {
```

#### 50. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L753` → after: `L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L753) · [Before (L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L753)

```diff
-   37775: (tt, jt, bt) => {
+   37849: (JJ, ZJ, cJ) => {
```

#### 51. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L761-L764` → after: `L761-L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L761-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L761-L764) · [Before (L761-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L761-L764)

```diff
-     var dt = bt(5593),
-       qt = bt(3942),
-       Kt = bt(2031);
-     const Wt = new Map(Object.entries(dt.k).map((tt => {
+     var eJ = cJ(5685),
+       sJ = cJ(4010),
+       nJ = cJ(2040);
+     const WJ = new Map(Object.entries(eJ.l).map((JJ => {
```

#### 52. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L770` → after: `L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L770) · [Before (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L770)

```diff
-       return (0, Kt.y)(tt).toFixed(1)
+       return (0, nJ.C)(JJ).toFixed(1)
```

#### 53. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L774` → after: `L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L774) · [Before (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L774)

```diff
-       return `camera set by ${Wt.get(tt[jt+1])}: heading ${`${Dt(tt[jt+2])} -> ${Dt(tt[jt+4])}`} deg, pitch ${`${Dt(tt[jt+3])} -> ${Dt(tt[jt+5])}`} deg, at ${tt[jt].toFixed(1)} ms`
+       return `camera set by ${WJ.get(JJ[ZJ+1])}: heading ${`${PJ(JJ[ZJ+2])} -> ${PJ(JJ[ZJ+4])}`} deg, pitch ${`${PJ(JJ[ZJ+3])} -> ${PJ(JJ[ZJ+5])}`} deg, at ${JJ[ZJ].toFixed(1)} ms`
```

#### 54. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L776` → after: `L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L776) · [Before (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L776)

```diff
-     var Ct = bt(37782);
+     var FJ = cJ(37858);
```

#### 55. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L788` → after: `L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L788) · [Before (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L788)

```diff
-         this.frames = 0, this.looked = 0, this.idle = 0, this.wG = 0, this.pastLimit = 0, this.lockSkips = 0, this.pn = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.turned = [0, 0], this.peakR … [truncated]
+         this.frames = 0, this.looked = 0, this.idle = 0, this.gM = 0, this.pastLimit = 0, this.lockSkips = 0, this.lg = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.turned = [0, 0], this.peakR … [truncated]
```

#### 56. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L791` → after: `L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L791) · [Before (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L791)

```diff
-         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.wG > 0 || this.dropped > 0 || this.cameraSets > 0
+         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.gM > 0 || this.dropped > 0 || this.cameraSets > 0
```

#### 57. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L794` → after: `L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L794) · [Before (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L794)

```diff
-         return this.wG > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
+         return this.gM > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
```

#### 58. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L800` → after: `L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L800) · [Before (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L800)

```diff
-         this.topicOn = (0, qt.p)("look"), this.remote = (0, qt.t)(), this.tally = new It, this.takes = null, this.started = !1, this.record = function(jt) {
+         this.topicOn = (0, sJ.r)("look"), this.remote = (0, sJ.t)(), this.tally = new RJ, this.takes = null, this.started = !1, this.record = function(ZJ) {
```

#### 59. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L802` → after: `L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L802) · [Before (L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L802)

```diff
-           if (Ct.r.step(jt, bt), !tt.topicOn) return;
+           if (FJ.p.step(ZJ, cJ), !JJ.topicOn) return;
```

#### 60. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L815` → after: `L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L815) · [Before (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L815)

```diff
-             case Ct.p.idle:
+             case FJ.m.idle:
```

#### 61. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L817-L820` → after: `L817-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L817-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L817-L820) · [Before (L817-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L817-L820)

```diff
-             case Ct.p.pn:
-               return void ot.pn++;
-             case Ct.p.Bx:
-               return ot.lockSkips++, void(0 === Kt && 0 === Wt || tt.outlier(`lock skip dropped raw (${Vt(Kt)}, ${Vt(Wt)}) at ${pt(dt)} ms`))
+             case FJ.m.lg:
+               return void gJ.lg++;
+             case FJ.m.bM:
+               return gJ.lockSkips++, void(0 === nJ && 0 === WJ || JJ.outlier(`lock skip dropped raw (${hJ(nJ)}, ${hJ(WJ)}) at ${SJ(eJ)} ms`))
```

#### 62. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L824-L825` → after: `L824-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L824-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L824-L825) · [Before (L824-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L824-L825)

```diff
-             it = `raw (${Vt(Kt)}, ${Vt(Wt)}) over ${pt(qt)} ms, limit ${Vt(nt)}, filter v (${It.toFixed(3)}, ${Tt.toFixed(3)}) px/ms, at ${pt(dt)} ms`;
-           Jt === Ct.p.wG ? (ot.wG++, tt.outlier(`spike put right: ${it} -> turned (${Vt(Dt)}, ${Vt(Qt)})`)) : rt ? (ot.pastLimit++, tt.outlier(`kept past limit: ${it}`)) : qt > 50 && (ot.longFrames++, tt.remote || tt.outlier(`long frame: ${it}, turned in full`))
+             qJ = `raw (${hJ(nJ)}, ${hJ(WJ)}) over ${SJ(sJ)} ms, limit ${hJ(tJ)}, filter v (${RJ.toFixed(3)}, ${CJ.toFixed(3)}) px/ms, at ${SJ(eJ)} ms`;
+           iJ === FJ.m.gM ? (gJ.gM++, JJ.outlier(`spike put right: ${qJ} -> turned (${hJ(PJ)}, ${hJ(xJ)})`)) : pJ ? (gJ.pastLimit++, JJ.outlier(`kept past limit: ${qJ}`)) : sJ > 50 && (gJ.longFrames++, JJ.remote || JJ.outlier(`long frame: ${qJ}, turned in full`))
```

#### 63. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L828` → after: `L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L828) · [Before (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L828)

```diff
-           if (Ct.r.mouseMove(tt, jt), !this.topicOn) return;
+           if (FJ.p.mouseMove(JJ, ZJ), !this.topicOn) return;
```

#### 64. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L836` → after: `L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L836) · [Before (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L836)

```diff
-           bt.eventMax = Math.max(bt.eventMax, Kt), Kt >= 200 && (bt.bigEvents++, this.eventOutlier(`big mousemove (${dt}, ${qt}) at ${pt(tt.timeStamp)} ms, lock ${jt?"ED":"free"}`))
+           cJ.eventMax = Math.max(cJ.eventMax, nJ), nJ >= 200 && (cJ.bigEvents++, this.eventOutlier(`big mousemove (${eJ}, ${sJ}) at ${SJ(JJ.timeStamp)} ms, lock ${ZJ?"xx":"free"}`))
```

#### 65. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L839` → after: `L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L839) · [Before (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L839)

```diff
-           tt ? Ct.r.lockGained() : Ct.r.change(Ct.e.lockLost), this.topicOn && (0, qt.k)("look", `pointer lock ${tt?`gained (${tt.tagName.toLowerCase()})`:"lost"} at ${pt(performance.now())} ms`)
+           JJ ? FJ.p.lockGained() : FJ.p.change(FJ.d.lockLost), this.topicOn && (0, sJ.l)("look", `pointer lock ${JJ?`gained (${JJ.tagName.toLowerCase()})`:"lost"} at ${SJ(performance.now())} ms`)
```

#### 66. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L841` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L841) · [Before (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L841)

```diff
-           Ct.r.change(Ct.e.lockError), this.topicOn && (0, qt.k)("look", `pointer lock request failed at ${pt(performance.now())} ms`)
+           FJ.p.change(FJ.d.lockError), this.topicOn && (0, sJ.l)("look", `pointer lock request failed at ${SJ(performance.now())} ms`)
```

#### 67. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L843` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L843) · [Before (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L843)

```diff
-           Ct.r.change("hidden" === document.visibilityState ? Ct.e.hidden : Ct.e.visible), this.topicOn && (0, qt.k)("look", `page ${document.visibilityState} at ${pt(performance.now())} ms`)
+           FJ.p.change("hidden" === document.visibilityState ? FJ.d.hidden : FJ.d.visible), this.topicOn && (0, sJ.l)("look", `page ${document.visibilityState} at ${SJ(performance.now())} ms`)
```

#### 68. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L845` → after: `L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L845) · [Before (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L845)

```diff
-           Ct.r.change(Ct.e.focus)
+           FJ.p.change(FJ.d.focus)
```

#### 69. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L847` → after: `L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L847) · [Before (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L847)

```diff
-           Ct.r.change(Ct.e.blur)
+           FJ.p.change(FJ.d.blur)
```

#### 70. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L853-L854` → after: `L853-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L853-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L853-L854) · [Before (L853-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L853-L854)

```diff
-             bt = [`${tt.frames} frames (${tt.looked} looked, ${tt.idle} idle${"wasm"===Ct.r.client?`, ${tt.pn} carried`:""})`, `dt avg ${pt(jt)} min ${pt(tt.dtMin)} max ${pt(tt.dtMax)}, ${tt.longFrames} long`, `${tt.events} mousemoves (max ${Vt(tt.eventMax)} px, ${tt.bigEvents} b … [truncated]
-           tt.dropped > 0 && bt.push(`${tt.dropped} doubled spike copies dropped`), tt.cameraSets > 0 && bt.push(`${tt.cameraSets} camera sets`), tt.cameraSetsLost > 0 && bt.push(`${tt.cameraSetsLost} camera set records lost`), tt.lost > 0 && bt.push(`${tt.lost} records lost`), tt … [truncated]
+             cJ = [`${JJ.frames} frames (${JJ.looked} looked, ${JJ.idle} idle${"wasm"===FJ.p.client?`, ${JJ.lg} carried`:""})`, `dt avg ${SJ(ZJ)} min ${SJ(JJ.dtMin)} max ${SJ(JJ.dtMax)}, ${JJ.longFrames} long`, `${JJ.events} mousemoves (max ${hJ(JJ.eventMax)} px, ${JJ.bigEvents} b … [truncated]
+           JJ.dropped > 0 && cJ.push(`${JJ.dropped} doubled spike copies dropped`), JJ.cameraSets > 0 && cJ.push(`${JJ.cameraSets} camera sets`), JJ.cameraSetsLost > 0 && cJ.push(`${JJ.cameraSetsLost} camera set records lost`), JJ.lost > 0 && cJ.push(`${JJ.lost} records lost`), JJ … [truncated]
```

#### 71. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L858` → after: `L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L858) · [Before (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L858)

```diff
-         if (Ct.r.start(tt, null !== document.pointerLockElement), this.takes = jt, this.topicOn) {
+         if (FJ.p.start(JJ, null !== document.pointerLockElement), this.takes = ZJ, this.topicOn) {
```

#### 72. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L862` → after: `L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L862) · [Before (L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L862)

```diff
-           (0, qt.k)("look", `start: ${tt} client, dpr ${window.devicePixelRatio}, screen ${jt.width}x${jt.height}, pointer lock ${document.pointerLockElement?"ED":"free"}`)
+           (0, sJ.l)("look", `start: ${JJ} client, dpr ${window.devicePixelRatio}, screen ${ZJ.width}x${ZJ.height}, pointer lock ${document.pointerLockElement?"xx":"free"}`)
```

#### 73. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L867` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L867) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L867)

```diff
-         }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychang … [truncated]
+         }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychang … [truncated]
```

#### 74. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L871` → after: `L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L871) · [Before (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L871)

```diff
-         jt.outliers >= 20 ? jt.suppressed++ : (jt.outliers++, (0, qt.k)("look", tt))
+         ZJ.outliers >= 20 ? ZJ.suppressed++ : (ZJ.outliers++, (0, sJ.l)("look", JJ))
```

#### 75. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L875` → after: `L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L875) · [Before (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L875)

```diff
-         jt.eventLines >= 10 ? jt.suppressed++ : (jt.eventLines++, (0, qt.k)("look", tt))
+         ZJ.eventLines >= 10 ? ZJ.suppressed++ : (ZJ.eventLines++, (0, sJ.l)("look", JJ))
```
