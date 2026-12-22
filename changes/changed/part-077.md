# Changed — Bundle Modifications Report (Part 077 / 088)

- **Updated at**: `2026-12-23T00:39 JST`
- **Part**: `77 / 88` (**379** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 076](part-076.md) · [Part 078 →](part-078.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmPlay.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmPlay.js` (1181 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f)

#### 204. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2384-L2392` → after: `L2603-L2611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2603-L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2603-L2611) · [Before (L2384-L2392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2384-L2392)

```diff
-     var Tm = XE(41439),
-       ym = XE(43700);
-     var bm = XE(25),
-       Hm = XE(2633),
-       hm = XE(2605),
-       jm = XE(2686),
-       zm = XE(1530),
-       Qm = XE(1580),
-       Sm = XE(41229);
+     var Cm = Gk(41811),
+       om = Gk(44141);
+     var Rm = Gk(19),
+       Pm = Gk(2581),
+       Lm = Gk(2560),
+       im = Gk(2638),
+       Im = Gk(1424),
+       Tm = Gk(1480),
+       Sm = Gk(41596);
```

#### 205. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2395` → after: `L2614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2614) · [Before (L2395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2395)

```diff
-       return Qm.c.get().getCurrentLanguageCode()
+       return Tm.e.get().getCurrentLanguageCode()
```

#### 206. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2401` → after: `L2620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2620) · [Before (L2401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2401)

```diff
-           translate: (EE, mE) => (0, zm.w)(im(), EE, mE),
+           translate: (kk, mk) => (0, Im.u)(um(), kk, mk),
```

#### 207. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2403-L2404` → after: `L2622-L2623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2622-L2623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2622-L2623) · [Before (L2403-L2404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2403-L2404)

```diff
-             const mE = (0, hm.r)(EE, bm.e.get("isTouchScreen"));
-             return null !== mE ? (0, zm.A)(im(), mE.translationKey, mE.params) : (0, hm.l)((0, hm.n)(EE))
+             const mk = (0, Lm.t)(kk, Rm.b.get("isTouchScreen"));
+             return null !== mk ? (0, Im.y)(um(), mk.translationKey, mk.params) : (0, Lm.o)((0, Lm.s)(kk))
```

#### 208. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2406-L2408` → after: `L2625-L2627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2625-L2627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2625-L2627) · [Before (L2406-L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2406-L2408)

```diff
-           socialBadge: jm.m,
-           hiddenNames: Hm.b.shown,
-           loadsFontRest: (0, Sm.b)(im())
+           socialBadge: im.f,
+           hiddenNames: Pm.d.shown,
+           loadsFontRest: (0, Sm.e)(um())
```

#### 209. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2414` → after: `L2633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2633) · [Before (L2414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2414)

```diff
-         (0, zm.o)(EE).then((() => {
+         (0, Im.m)(kk).then((() => {
```

#### 210. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2418` → after: `L2637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2637) · [Before (L2418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2418)

```diff
-       let OE = (0, jm.p)();
+       let hk = (0, im.i)();
```

#### 211. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2422-L2423` → after: `L2641-L2642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2641-L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2641-L2642) · [Before (L2422-L2423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2422-L2423)

```diff
-       })), (0, DE.q)("customBindingsChanged", mE), (0, DE.q)("appManagerUpdated|isTouchScreen", mE), (0, jm.e)((() => {
-         const EE = (0, jm.p)();
+       })), (0, Jk.n)("customBindingsChanged", mk), (0, Jk.n)("appManagerUpdated|isTouchScreen", mk), (0, im.b)((() => {
+         const kk = (0, im.i)();
```

#### 212. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2425` → after: `L2644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2644) · [Before (L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2425)

```diff
-       })), Hm.b.subscribe(mE)];
+       })), Pm.d.subscribe(mk)];
```

#### 213. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2431-L2433` → after: `L2650-L2652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2650-L2652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2650-L2652) · [Before (L2431-L2433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2431-L2433)

```diff
-     var Rm = XE(1539),
-       Bm = XE(43452),
-       fm = XE(41500);
+     var am = Gk(1432),
+       wm = Gk(43876),
+       Em = Gk(41876);
```

#### 214. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2470` → after: `L2689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2689) · [Before (L2470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2470)

```diff
-         const [OE, pE] = EE.split(":"), lE = null !== (mE = null === (XE = Km[OE]) || void 0 === XE ? void 0 : XE[pE]) && void 0 !== mE ? mE : EE;
+         const [hk, ck] = kk.split(":"), xk = null !== (mk = null === (Gk = Ym[hk]) || void 0 === Gk ? void 0 : Gk[ck]) && void 0 !== mk ? mk : kk;
```

#### 215. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2473` → after: `L2692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2692) · [Before (L2473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2473)

```diff
-           return null !== (XE = uE[mE]) && void 0 !== XE ? XE : EE
+           return null !== (Gk = Qk[mk]) && void 0 !== Gk ? Gk : kk
```

#### 216. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2479` → after: `L2698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2698) · [Before (L2479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2479)

```diff
-       (0, Bm.d)();
+       (0, wm.e)();
```

#### 217. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2489` → after: `L2708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2708) · [Before (L2489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2489)

```diff
-         EE.href = fm.d, EE.target = "_blank", EE.rel = "noreferrer", EE.style.color = "#8ab4ff", EE.textContent = Wm("wasmScreens:reportOnDiscord"), uE.append(EE)
+         kk.href = Em.c, kk.target = "_blank", kk.rel = "noreferrer", kk.style.color = "#8ab4ff", kk.textContent = Km("wasmScreens:reportOnDiscord"), Qk.append(kk)
```

#### 218. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2511-L2517` → after: `L2730-L2736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2730-L2736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2730-L2736) · [Before (L2511-L2517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2511-L2517)

```diff
-     var Nm = XE(12852),
-       Fm = XE(765),
-       wm = XE(769),
-       Gm = XE(2663),
-       nm = XE(3369),
-       Vm = XE(43671),
-       Ym = XE(3375);
+     var tm = Gk(13090),
+       Bm = Gk(749),
+       Nm = Gk(757),
+       Wm = Gk(2609),
+       Vm = Gk(3358),
+       zm = Gk(44099),
+       Am = Gk(3363);
```

#### 219. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2521` → after: `L2740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2740) · [Before (L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2521)

```diff
-       const EE = () => (0, nm.C)();
+       const kk = () => (0, Vm.u)();
```

#### 220. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2523-L2525` → after: `L2742-L2744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2742-L2744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2742-L2744) · [Before (L2523-L2525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2523-L2525)

```diff
-         memoryBytes: () => (0, nm.r)().buffer.byteLength,
-         reserveUpFront: mE => EE().Pc(mE),
-         reserveAhead: mE => EE().Ac(mE),
+         memoryBytes: () => (0, Vm.o)().buffer.byteLength,
+         reserveUpFront: mk => kk().EM(mk),
+         reserveAhead: mk => kk().wM(mk),
```

#### 221. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2527` → after: `L2746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2746) · [Before (L2527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2527)

```diff
-           EE().oc(mE)
+           kk().YM(mk)
```

#### 222. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2529` → after: `L2748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2748) · [Before (L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2529)

```diff
-         lowWater: () => km[EE().ec()] ?? "none",
+         lowWater: () => ym[kk().aM()] ?? "none",
```

#### 223. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2531` → after: `L2750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2750) · [Before (L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2531)

```diff
-           const mE = new Uint32Array((0, nm.r)().buffer, EE, 17),
+           const mk = new Uint32Array((0, Vm.o)().buffer, kk, 17),
```

#### 224. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2552-L2568` → after: `L2771-L2787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2771-L2787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2771-L2787) · [Before (L2552-L2568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2552-L2568)

```diff
-         }(EE().Jc()),
-         takeBallast: () => EE().Tc(),
-         takePressure: () => EE().yc()
-       }
-     }
-     var Zm = XE(7630),
-       dm = XE(6069);
-     var am = XE(43613),
-       tm = XE(1669),
-       EX = XE(2501),
-       mX = XE(1676),
-       XX = XE(5906),
-       uX = XE(3406),
-       OX = XE(41705),
-       pX = XE(41708),
-       lX = XE(831);
- ... (1 more removed lines; see GitHub link above)
+         }(kk().bM()),
+         takeBallast: () => kk().tM(),
+         takePressure: () => kk().NM()
+       }
+     }
+     var fm = Gk(7574),
+       rm = Gk(6052);
+     var sm = Gk(44061),
+       kG = Gk(1567),
+       mG = Gk(2418),
+       GG = Gk(1569),
+       QG = Gk(5836),
+       hG = Gk(42122),
+       cG = Gk(42086),
+       xG = Gk(42091),
+       HG = Gk(808);
+ ... (1 more added lines; see GitHub link above)
```

#### 225. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2570-L2586` → after: `L2789-L2805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2789-L2805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2789-L2805) · [Before (L2570-L2586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2570-L2586)

```diff
-     var qX = XE(1547),
-       CX = XE(1562),
-       IX = XE(2530),
-       cX = XE(6873),
-       LX = XE(6967),
-       MX = XE(6487),
-       eX = XE(77),
-       AX = XE(1052),
-       PX = XE(2503),
-       oX = XE(1048),
-       JX = XE(12698),
-       TX = XE(1040),
-       yX = XE(43704),
-       bX = XE(7839),
-       HX = XE(42074),
-       hX = XE(6894),
- ... (1 more removed lines; see GitHub link above)
+     var ZG = Gk(1439),
+       jG = Gk(1450),
+       MG = Gk(2449),
+       nG = Gk(6816),
+       eG = Gk(6903),
+       XG = Gk(6435),
+       UG = Gk(63),
+       gG = Gk(994),
+       lG = Gk(2423),
+       pG = Gk(990),
+       qG = Gk(12919),
+       CG = Gk(980),
+       oG = Gk(44150),
+       RG = Gk(7777),
+       PG = Gk(42479),
+       LG = Gk(6835),
+ ... (1 more added lines; see GitHub link above)
```

#### 226. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2589` → after: `L2808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2808) · [Before (L2589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2589)

```diff
-     var SX = XE(43709);
+     var vG = Gk(44153);
```

#### 227. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2607` → after: `L2826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2826) · [Before (L2607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2607)

```diff
-     var sX = XE(6903);
+     var uG = Gk(6843);
```

#### 228. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2620-L2621` → after: `L2839-L2840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2839-L2840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2839-L2840) · [Before (L2620-L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2620-L2621)

```diff
-     var BX = XE(43652),
-       fX = XE(41680);
+     var aG = Gk(44088),
+       wG = Gk(42070);
```

#### 229. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2624-L2625` → after: `L2843-L2844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2843-L2844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2843-L2844) · [Before (L2624-L2625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2624-L2625)

```diff
-       return "any" === mE || "cores" === mE ? mE : null
-     }("undefined" === typeof window ? "" : window.location.search), WX = lX.b.wasm_fill_any_cores_v1, null !== gX ? "any" === gX : "any_cores" === WX);
+       return "any" === mk || "cores" === mk ? mk : null
+     }("undefined" === typeof window ? "" : window.location.search), OG = HG.d.wasm_fill_any_cores_v1, null !== YG ? "any" === YG : "any_cores" === OG);
```

#### 230. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2638-L2639` → after: `L2857-L2858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2857-L2858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2857-L2858) · [Before (L2638-L2639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2638-L2639)

```diff
-           } = (0, BX.e)(), lE = function(EE, mE, XE) {
-             if (!(0, fX.c)(KX)) return "gate";
+           } = (0, aG.b)(), xk = function(kk, mk, Gk) {
+             if (!(0, wG.b)(EG)) return "gate";
```

#### 231. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2648` → after: `L2867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2867) · [Before (L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2648)

```diff
-               result: null !== lE && void 0 !== lE ? lE : "filling"
+               result: null !== xk && void 0 !== xk ? xk : "filling"
```

#### 232. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2650` → after: `L2869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2869) · [Before (L2650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2650)

```diff
-             console.info(`${xX} wasm cache fill: downloading ${OE} module(s) for the HTTP cache, ${uE/1e3} s after playable`);
+             console.info(`${KG} wasm cache fill: downloading ${hk} module(s) for the HTTP cache, ${Qk/1e3} s after playable`);
```

#### 233. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2652` → after: `L2871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2871) · [Before (L2652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2652)

```diff
-             return void(0, BX.f)().then((mE => {
+             return void(0, aG.e)().then((mk => {
```

#### 234. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2657` → after: `L2876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2876) · [Before (L2657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2657)

```diff
-               const OE = (0, BX.e)().due,
+               const hk = (0, aG.b)().due,
```

#### 235. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2667` → after: `L2886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2886) · [Before (L2667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2667)

```diff
-               }), console.info(`${xX} wasm cache fill ${lE}: ${XE} downloaded, ${uE} failed, ${OE} still due, ${pE} ms`)
+               }), console.info(`${KG} wasm cache fill ${xk}: ${Gk} downloaded, ${Qk} failed, ${hk} still due, ${ck} ms`)
```

#### 236. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2671` → after: `L2890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2890) · [Before (L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2671)

```diff
-             DE = `${xX} wasm cache fill skipped: ${lE}, ${uE/1e3} s after playable, ${`${OE} module(s) due, ${pE} filled before`}${void 0===UE?"":"; checking again later"}`;
+             Jk = `${KG} wasm cache fill skipped: ${xk}, ${Qk/1e3} s after playable, ${`${hk} module(s) due, ${ck} filled before`}${void 0===Hk?"":"; checking again later"}`;
```

#### 237. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2677-L2678` → after: `L2896-L2897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2896-L2897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2896-L2897) · [Before (L2677-L2678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2677-L2678)

```diff
-     var vX = XE(41371),
-       nX = XE(1168);
+     var WG = Gk(41721),
+       VG = Gk(1104);
```

#### 238. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2686` → after: `L2903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2903) · [Before (L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2686)

```diff
-     var YX = XE(43713);
+     var AG = Gk(44155);
```

#### 239. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2692` → after: `L2909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2909) · [Before (L2692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2692)

```diff
-         (0, yX.B)()
+         (0, oG.C)()
```

#### 240. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2697` → after: `L2914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2914) · [Before (L2697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2697)

```diff
-           value: String((0, yX.t)())
+           value: String((0, oG.q)())
```

#### 241. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2704` → after: `L2921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2921) · [Before (L2704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2704)

```diff
-         (0, YX.k)(EE)
+         (0, AG.i)(kk)
```

#### 242. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2716-L2717` → after: `L2933-L2934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2933-L2934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2933-L2934) · [Before (L2716-L2717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2716-L2717)

```diff
-           if (null !== (0, LE.d)().websocketUrl) try {
-             (0, tE.H)().leaveGame(EE)
+           if (null !== (0, nk.c)().websocketUrl) try {
+             (0, km.O)().leaveGame(kk)
```

#### 243. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2719` → after: `L2936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2936) · [Before (L2719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2719)

```diff
-             (0, LE.s)({
+             (0, nk.q)({
```

#### 244. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2746-L2748` → after: `L2963-L2965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR2963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L2963-L2965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2963-L2965) · [Before (L2746-L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2746-L2748)

```diff
-     var dX = XE(41515),
-       aX = XE(1824),
-       tX = XE(43720);
+     var rG = Gk(41889),
+       sG = Gk(1731),
+       kQ = Gk(44162);
```

#### 245. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2796-L2808` → after: `L3013-L3025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3013-L3025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3013-L3025) · [Before (L2796-L2808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2796-L2808)

```diff
-       return Xu((await XE.e(9).then((() => XE(39106)))).averageColors)
-     }
-     var pu = XE(7843),
-       lu = XE(7849),
-       Uu = XE(41392),
-       Du = XE(6304),
-       qu = XE(41509),
-       Cu = XE(41351),
-       Iu = XE(751),
-       cu = XE(9822),
-       Lu = XE(743),
-       Mu = XE(460),
-       eu = XE(41281);
+       return QQ((await Gk.e(9).then((() => Gk(39389)))).averageColors)
+     }
+     var xQ = Gk(7786),
+       HQ = Gk(7791),
+       JQ = Gk(41746),
+       dQ = Gk(6245),
+       ZQ = Gk(41883),
+       jQ = Gk(41705),
+       MQ = Gk(741),
+       nQ = Gk(9897),
+       eQ = Gk(732),
+       XQ = Gk(450),
+       UQ = Gk(41639);
```

#### 246. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2813` → after: `L3030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3030) · [Before (L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2813)

```diff
-       vehicleTypes: cu.b,
+       vehicleTypes: nQ.c,
```

#### 247. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2815` → after: `L3032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3032) · [Before (L2815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2815)

```diff
-       playerPoses: Lu.j
+       playerPoses: eQ.h
```

#### 248. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2817-L2819` → after: `L3034-L3036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3034-L3036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3034-L3036) · [Before (L2817-L2819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2817-L2819)

```diff
-     var Ju = XE(41268),
-       Tu = XE(41288),
-       yu = XE(41308);
+     var qQ = Gk(41625),
+       CQ = Gk(41648),
+       oQ = Gk(41670);
```

#### 249. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2824-L2831` → after: `L3041-L3048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3041-L3048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3041-L3048) · [Before (L2824-L2831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2824-L2831)

```diff
-     var Hu = XE(41383),
-       hu = XE(5851),
-       ju = XE(1289),
-       zu = XE(10281),
-       Qu = XE(43723),
-       Su = XE(43730),
-       iu = XE(3431),
-       su = XE(1649);
+     var PQ = Gk(41740),
+       LQ = Gk(44169),
+       iQ = Gk(1199),
+       IQ = Gk(10528),
+       TQ = Gk(44174),
+       vQ = Gk(44176),
+       SQ = Gk(3415),
+       uQ = Gk(1542);
```

#### 250. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2839` → after: `L3056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3056) · [Before (L2839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2839)

```diff
-         }, this.controller = new iu.e((mE => EE.reconnect(mE)), {
+         }, this.controller = new SQ.g((mk => kk.reconnect(mk)), {
```

#### 251. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2879` → after: `L3096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3096) · [Before (L2879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2879)

```diff
-         const mE = (0, iu.C)(EE);
+         const mk = (0, SQ.G)(kk);
```

#### 252. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2882` → after: `L3099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3099) · [Before (L2882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2882)

```diff
-         XE && !this.frozen ? (0, su.t)(Ru, {
+         Gk && !this.frozen ? (0, uQ.C)(DQ, {
```

#### 253. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2884` → after: `L3101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3101) · [Before (L2884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2884)

```diff
-         }) : !XE && this.frozen && (0, su.p)(Ru), this.frozen = XE, this.setListening("connected" !== EE), DE.n.DI(iu.A, XE ? "frozen" : EE)
+         }) : !Gk && this.frozen && (0, uQ.y)(DQ), this.frozen = Gk, this.setListening("connected" !== kk), Jk.l.Ij(SQ.B, Gk ? "frozen" : kk)
```

#### 254. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2890-L2894` → after: `L3107-L3111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3107-L3111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3107-L3111) · [Before (L2890-L2894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2890-L2894)

```diff
-     var fu = XE(7710),
-       Ku = XE(4218);
-     const gu = Ku.A.KeysDisabled | Ku.A.LookFrozen | Ku.A.ClicksSuppressed,
-       Wu = iu.h;
-     var xu = (0, Su.c)("resumingConn");
+     var wQ = Gk(7637),
+       EQ = Gk(4210);
+     const YQ = EQ.z.KeysDisabled | EQ.z.LookFrozen | EQ.z.ClicksSuppressed,
+       OQ = SQ.j;
+     var KQ = (0, vQ.e)("resumingConn");
```

#### 255. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2911` → after: `L3128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3128) · [Before (L2911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2911)

```diff
-             EE.kF(mE), (0, fu.j)(gu, mE ? gu : 0, "reconnectFreeze")
+             kk.pE(mk), (0, wQ.j)(YQ, mk ? YQ : 0, "reconnectFreeze")
```

#### 256. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L2987` → after: `L3204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3204) · [Before (L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L2987)

```diff
-         this.abortAttempt(new Im.s), XE || this.shell.releaseSeat(EE)
+         this.abortAttempt(new Mm.l), Gk || this.shell.releaseSeat(kk)
```

#### 257. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3007` → after: `L3224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3224) · [Before (L3007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3007)

```diff
-           !uE || XE && this.wasVisible || (this.resumedAt = mE), this.wasVisible = uE, uE && null !== (EE = VX.serverSilenceExcused) && void 0 !== EE && EE.call(VX) ? this.lastHeardAt = mE : uE && mE - this.lastHeardAt > 12e3 && mE - this.resumedAt > 2e3 && this.onSilent()
+           !Qk || Gk && this.wasVisible || (this.resumedAt = mk), this.wasVisible = Qk, Qk && null !== (kk = zG.serverSilenceExcused) && void 0 !== kk && kk.call(zG) ? this.lastHeardAt = mk : Qk && mk - this.lastHeardAt > 12e3 && mk - this.resumedAt > 2e3 && this.onSilent()
```

#### 258. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3017-L3024` → after: `L3234-L3241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3234-L3241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3234-L3241) · [Before (L3017-L3024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3017-L3024)

```diff
-     var wu = XE(43738);
-     var Gu = XE(41332),
-       vu = XE(41325),
-       nu = XE(3007),
-       Vu = XE(2595),
-       Yu = XE(6720),
-       ku = XE(41354),
-       ru = XE(8100);
+     var BQ = Gk(44178);
+     var NQ = Gk(41686),
+       WQ = Gk(41680),
+       VQ = Gk(3021),
+       zQ = Gk(2542),
+       AQ = Gk(6660),
+       yQ = Gk(41708),
+       FQ = Gk(8072);
```

#### 259. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3031` → after: `L3248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3248) · [Before (L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3031)

```diff
-       if (null !== XE && "" !== XE) return `game:${XE}`;
+       if (null !== Gk && "" !== Gk) return `game:${Gk}`;
```

#### 260. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3037` → after: `L3254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3254) · [Before (L3037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3037)

```diff
-       if (uE !== nu.q.CUSTOM) return `${uE}@${OE}`;
+       if (Qk !== VQ.o.CUSTOM) return `${Qk}@${hk}`;
```

#### 261. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3040-L3056` → after: `L3257-L3273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3257-L3273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3257-L3273) · [Before (L3040-L3056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3040-L3056)

```diff
-         for (const [EE, mE] of Object.entries(null !== lE && void 0 !== lE ? lE : {})) pE.push(`${EE}:${mE.length}`);
-       return `${uE}:${(0,Vu.o)(pE.join())}`
-     }
-     var du = XE(6951),
-       au = XE(6316),
-       tu = XE(43741),
-       EO = XE(1244),
-       mO = XE(6321),
-       XO = XE(129),
-       uO = XE(6030),
-       OO = XE(5960),
-       pO = XE(6017),
-       lO = XE(5981),
-       UO = XE(5726),
-       DO = XE(6989),
-       qO = XE(43748);
- ... (1 more removed lines; see GitHub link above)
+         for (const [kk, mk] of Object.entries(null !== xk && void 0 !== xk ? xk : {})) ck.push(`${kk}:${mk.length}`);
+       return `${Qk}:${(0,zQ.o)(ck.join())}`
+     }
+     var rQ = Gk(6887),
+       sQ = Gk(6264),
+       kh = Gk(44183),
+       mh = Gk(1155),
+       Gh = Gk(6267),
+       Qh = Gk(110),
+       hh = Gk(6016),
+       ch = Gk(5954),
+       xh = Gk(6003),
+       Hh = Gk(5975),
+       Jh = Gk(42072),
+       dh = Gk(6928),
+       Zh = Gk(44186);
+ ... (1 more added lines; see GitHub link above)
```

#### 262. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3069` → after: `L3286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3286) · [Before (L3069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3069)

```diff
-       if (!(null !== XE && void 0 !== XE ? XE : mE && !uE)) return 0;
+       if (!(null !== Gk && void 0 !== Gk ? Gk : mk && !Qk)) return 0;
```

#### 263. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3073-L3074` → after: `L3290-L3291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3290-L3291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3290-L3291) · [Before (L3073-L3074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3073-L3074)

```diff
-             return EE || "low" === mE ? pu.r.Low : "high" === mE || "ultra" === mE ? pu.r.High : pu.r.Default
-           }(OE, pE), qE === pu.r.Low && !lE) return 0
+             return kk || "low" === mk ? xQ.w.Low : "high" === mk || "ultra" === mk ? xQ.w.High : xQ.w.Default
+           }(hk, ck), dk === xQ.w.Low && !xk) return 0
```

#### 264. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3076-L3077` → after: `L3293-L3294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3293-L3294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3293-L3294) · [Before (L3076-L3077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3076-L3077)

```diff
-       const CE = (lE ? pu.g : 0) | (DE ? pu.d : 0);
-       return (CO | qE << pu.j | CE) >>> 0
+       const Zk = (xk ? xQ.h : 0) | (Jk ? xQ.d : 0);
+       return (jh | dk << xQ.k | Zk) >>> 0
```

#### 265. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3080-L3082` → after: `L3297-L3299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3297-L3299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3297-L3299) · [Before (L3080-L3082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3080-L3082)

```diff
-       low: pu.r.Low,
-       default: pu.r.Default,
-       high: pu.r.High
+       low: xQ.w.Low,
+       default: xQ.w.Default,
+       high: xQ.w.High
```

#### 266. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3084-L3098` → after: `L3301-L3315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3301-L3315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3301-L3315) · [Before (L3084-L3098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3084-L3098)

```diff
-     var LO = XE(38752),
-       MO = XE(6728),
-       eO = XE(41416),
-       AO = XE(41411),
-       PO = XE(41424);
-     const oO = lu.fb.ChunkRequested | lu.fb.ChunkStored | lu.fb.MeshLanded | lu.fb.PlayerChunk | lu.fb.WorldgenQueued | lu.fb.WorldgenGenerated;
-     var JO = XE(6478),
-       TO = XE(42293),
-       yO = XE(4221),
-       bO = XE(2200),
-       HO = XE(2288),
-       hO = XE(1943),
-       jO = XE(5388),
-       zO = XE(799),
-       QO = XE(890);
+     var eh = Gk(39048),
+       Xh = Gk(6674),
+       Uh = Gk(41775),
+       gh = Gk(41773),
+       lh = Gk(41778);
+     const ph = HQ.cb.ChunkRequested | HQ.cb.ChunkStored | HQ.cb.MeshLanded | HQ.cb.PlayerChunk | HQ.cb.WorldgenQueued | HQ.cb.WorldgenGenerated;
+     var qh = Gk(6425),
+       Ch = Gk(42713),
+       oh = Gk(4216),
+       Rh = Gk(2113),
+       Ph = Gk(2202),
+       Lh = Gk(1858),
+       ih = Gk(5436),
+       Ih = Gk(780),
+       Th = Gk(862);
```

#### 267. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3116` → after: `L3333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3333) · [Before (L3116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3116)

```diff
-           return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && KO === EE && !(0, cE.d)()
+           return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && Eh === kk && !(0, Mk.i)()
```

#### 268. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3120` → after: `L3337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3337) · [Before (L3120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3120)

```diff
-     var xO = XE(2394);
+     var Kh = Gk(2308);
```

#### 269. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3123` → after: `L3340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3340) · [Before (L3123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3123)

```diff
-       const mE = EE instanceof Element && EE !== document.body && EE !== document.documentElement && !(0, HO.n)(EE) && !EE.closest("#root");
+       const mk = kk instanceof Element && kk !== document.body && kk !== document.documentElement && !(0, Ph.k)(kk) && !kk.closest("#root");
```

#### 270. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3129-L3133` → after: `L3346-L3350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3346-L3350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3346-L3350) · [Before (L3129-L3133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3129-L3133)

```diff
-     var FO = XE(1255),
-       wO = XE(4223),
-       GO = XE(7861),
-       vO = XE(6485);
-     const nO = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option" … [truncated]
+     var th = Gk(1181),
+       Bh = Gk(4225),
+       Nh = Gk(7801),
+       Wh = Gk(6431);
+     const Vh = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option" … [truncated]
```

#### 271. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3137` → after: `L3354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3354) · [Before (L3137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3137)

```diff
-           (0, yX.q)() && "mouse" === EE.pointerType && ("pointercancel" === EE.type ? this.end(!1) : "pointerup" !== EE.type && 0 !== EE.buttons || this.end(!0))
+           (0, oG.p)() && "mouse" === kk.pointerType && ("pointercancel" === kk.type ? this.end(!1) : "pointerup" !== kk.type && 0 !== kk.buttons || this.end(!0))
```

#### 272. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3145` → after: `L3362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3362) · [Before (L3145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3145)

```diff
-         return mE && (0, yX.K)(!0), mE
+         return mk && (0, oG.O)(!0), mk
```

#### 273. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3148` → after: `L3365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3365) · [Before (L3148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3148)

```diff
-         clearTimeout(this.askTimer), cancelAnimationFrame(this.askFrame), this.askFrame = 0, (0, yX.q)() && ((0, yX.K)(!1), EE && ((0, vO.g)() ? this.askTimer = setTimeout(this.ask, 0) : this.askFrame = requestAnimationFrame((() => {
+         clearTimeout(this.askTimer), cancelAnimationFrame(this.askFrame), this.askFrame = 0, (0, oG.p)() && ((0, oG.O)(!1), kk && ((0, Wh.f)() ? this.askTimer = setTimeout(this.ask, 0) : this.askFrame = requestAnimationFrame((() => {
```

#### 274. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3155-L3157` → after: `L3372-L3374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3372-L3374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3372-L3374) · [Before (L3155-L3157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3155-L3157)

```diff
-     var YO = XE(1726),
-       kO = XE(43756),
-       rO = XE(7197);
+     var Ah = Gk(1612),
+       yh = Gk(44192),
+       Fh = Gk(7166);
```

#### 275. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3174` → after: `L3391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3391) · [Before (L3174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3174)

```diff
-         const pE = OE > rO.e,
+         const ck = hk > Fh.b,
```

#### 276. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3203` → after: `L3420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3420) · [Before (L3203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3203)

```diff
-       return null !== (mE = XE[XE.length >> 1]) && void 0 !== mE ? mE : Number.NaN
+       return null !== (mk = Gk[Gk.length >> 1]) && void 0 !== mk ? mk : Number.NaN
```

#### 277. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3225-L3227` → after: `L3442-L3444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3442-L3444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3442-L3444) · [Before (L3225-L3227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3225-L3227)

```diff
-       } = (0, lO.j)();
-       if (!OE.has("transfer")) return console.info(`[mid frames] parts ${[...OE].join(",")||"none"}: no transfer`), EE;
-       pE && console.info(`[mid frames] parts ${[...OE].join(",")}`);
+       } = (0, Hh.n)();
+       if (!hk.has("transfer")) return console.info(`[mid frames] parts ${[...hk].join(",")||"none"}: no transfer`), kk;
+       ck && console.info(`[mid frames] parts ${[...hk].join(",")}`);
```

#### 278. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3234` → after: `L3451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3451) · [Before (L3234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3234)

```diff
-       return null !== lE ? (console.info(`[mid frames] none this session: ${lE}`), EE) : EE.transferControlToOffscreen()
+       return null !== xk ? (console.info(`[mid frames] none this session: ${xk}`), kk) : kk.transferControlToOffscreen()
```

#### 279. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3270` → after: `L3487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3487) · [Before (L3270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3270)

```diff
-         this.arm = EE, this.offscreen = mE, this.host = XE, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new lp, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = … [truncated]
+         this.arm = kk, this.offscreen = mk, this.host = Gk, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new xc, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = … [truncated]
```

#### 280. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3277` → after: `L3494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3494) · [Before (L3277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3277)

```diff
-         } = (0, lO.j)();
+         } = (0, Hh.n)();
```

#### 281. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3313` → after: `L3530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3530) · [Before (L3313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3313)

```diff
-         return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && EE && !(0, kO.i)(tO, mE)
+         return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && kk && !(0, yh.d)(kc, mk)
```

#### 282. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3323` → after: `L3540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3540) · [Before (L3323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3323)

```diff
-         if (null !== pE && this.fallBack(pE), this.hold.set(this.holds(OE, uE)), uE - this.since >= 6e4 && this.AI(uE), !this.drawsMids) return;
+         if (null !== ck && this.fallBack(ck), this.hold.set(this.holds(hk, Qk)), Qk - this.since >= 6e4 && this.Ej(Qk), !this.drawsMids) return;
```

#### 283. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3341` → after: `L3558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3558) · [Before (L3341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3341)

```diff
-             }), (0, eE.B)({
+             }), (0, Xk.z)({
```

#### 284. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3348` → after: `L3565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3565) · [Before (L3348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3348)

```diff
-         this.clearTimer(), this.hold.set(!1), Xp = !1, this.AI(performance.now())
+         this.clearTimer(), this.hold.set(!1), Qc = !1, this.Ej(performance.now())
```

#### 285. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3351` → after: `L3568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3568) · [Before (L3351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3351)

```diff
-         return EE ? document.hidden ? "hidden" : (0, kO.i)(tO, OE) ? "projected" : mE >= ZO && mE <= 20 ? "paced" === XE ? "gpu_paced" : Math.max(uE, this.midCostMs) > mE / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
+         return kk ? document.hidden ? "hidden" : (0, yh.d)(kc, hk) ? "projected" : mk >= fh && mk <= 20 ? "paced" === Gk ? "gpu_paced" : Math.max(Qk, this.midCostMs) > mk / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
```

#### 286. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3355` → after: `L3572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3572) · [Before (L3355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3355)

```diff
-         if ((0, kO.i)(tO, performance.now())) return void this.skip("projected");
+         if ((0, yh.d)(kc, performance.now())) return void this.skip("projected");
```

#### 287. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3360` → after: `L3577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3577) · [Before (L3360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3360)

```diff
-           case pu.$b.Drawn:
+           case xQ.bc.Drawn:
```

#### 288. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3363` → after: `L3580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3580) · [Before (L3363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3363)

```diff
-           case pu.$b.Paced:
+           case xQ.bc.Paced:
```

#### 289. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3366` → after: `L3583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3583) · [Before (L3366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3366)

```diff
-           case pu.$b.NotDrawn:
+           case xQ.bc.NotDrawn:
```

#### 290. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3369` → after: `L3586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3586) · [Before (L3369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3369)

```diff
-           case pu.$b.Refused:
+           case xQ.bc.Refused:
```

#### 291. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3378` → after: `L3595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3595) · [Before (L3378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3378)

```diff
-         this.skips.set(EE, (null !== (mE = this.skips.get(EE)) && void 0 !== mE ? mE : 0) + 1), null !== this.lagSamples && this.count(`skip_${EE}`)
+         this.skips.set(kk, (null !== (mk = this.skips.get(kk)) && void 0 !== mk ? mk : 0) + 1), null !== this.lagSamples && this.count(`skip_${kk}`)
```

#### 292. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3384` → after: `L3601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3601) · [Before (L3384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3384)

```diff
-         for (let XE = 0; XE < 32; XE++) mE & 1 << XE && this.count(`refused_bit_${XE}`)
+         for (let Gk = 0; Gk < 32; Gk++) mk & 1 << Gk && this.count(`refused_bit_${Gk}`)
```

#### 293. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3388` → after: `L3605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3605) · [Before (L3388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3388)

```diff
-         null !== this.lagSamples && null !== mp && (mp[EE] = (null !== (mE = mp[EE]) && void 0 !== mE ? mE : 0) + 1)
+         null !== this.lagSamples && null !== Gc && (Gc[kk] = (null !== (mk = Gc[kk]) && void 0 !== mk ? mk : 0) + 1)
```

#### 294. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3412` → after: `L3629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3629) · [Before (L3412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3412)

```diff
-         for (const [lE, UE] of this.skips) pE[`skip_${lE}`] = UE;
+         for (const [xk, Hk] of this.skips) ck[`skip_${xk}`] = Hk;
```

#### 295. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3421` → after: `L3638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3638) · [Before (L3421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3421)

```diff
-           return 0 === mE.length ? null : null !== (XE = mE[Math.min(mE.length - 1, Math.ceil(EE * mE.length) - 1)]) && void 0 !== XE ? XE : null
+           return 0 === mk.length ? null : null !== (Gk = mk[Math.min(mk.length - 1, Math.ceil(kk * mk.length) - 1)]) && void 0 !== Gk ? Gk : null
```

#### 296. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3430` → after: `L3647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3647) · [Before (L3430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3430)

```diff
-     const Cp = new Set([pu.Cb.KeyDown, pu.Cb.MouseMove, pu.Cb.MouseDown, pu.Cb.Wheel, pu.Cb.TouchStart, pu.Cb.TouchMove]);
+     const Zc = new Set([xQ.Mb.KeyDown, xQ.Mb.MouseMove, xQ.Mb.MouseDown, xQ.Mb.Wheel, xQ.Mb.TouchStart, xQ.Mb.TouchMove]);
```

#### 297. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3433` → after: `L3650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3650) · [Before (L3433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3433)

```diff
-       return (EE.shiftKey ? pu.bc.Shift : 0) | (EE.ctrlKey ? pu.bc.Ctrl : 0) | (EE.altKey ? pu.bc.Alt : 0) | (EE.metaKey ? pu.bc.Meta : 0) | ("repeat" in EE && EE.repeat ? pu.bc.Repeat : 0) | (EE.isTrusted ? 0 : pu.bc.Untrusted | function(EE) {
+       return (kk.shiftKey ? xQ.cc.Shift : 0) | (kk.ctrlKey ? xQ.cc.Ctrl : 0) | (kk.altKey ? xQ.cc.Alt : 0) | (kk.metaKey ? xQ.cc.Meta : 0) | ("repeat" in kk && kk.repeat ? xQ.cc.Repeat : 0) | (kk.isTrusted ? 0 : xQ.cc.Untrusted | function(kk) {
```

#### 298. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3439` → after: `L3656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3656) · [Before (L3439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3439)

```diff
-           return (mE ? pu.bc.UntrustedEditable : 0) | (XE ? pu.bc.UntrustedOutsideView : 0)
+           return (mk ? xQ.cc.UntrustedEditable : 0) | (Gk ? xQ.cc.UntrustedOutsideView : 0)
```

#### 299. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3447` → after: `L3664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3664) · [Before (L3447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3447)

```diff
-       return "touchOnly" !== (0, zO.d)() && "function" === typeof EE.requestPointerLock && !(0, hO.h)(navigator.userAgent)
+       return "touchOnly" !== (0, Ih.b)() && "function" === typeof kk.requestPointerLock && !(0, Lh.f)(navigator.userAgent)
```

#### 300. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3451` → after: `L3668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3668) · [Before (L3451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3451)

```diff
-       return 0 === EE.button ? EE.altKey ? GO.k["Alt+Left Click"] : GO.k.Mouse1 : 1 === EE.button ? GO.k.Mouse2 : GO.k.Mouse3
+       return 0 === kk.button ? kk.altKey ? Nh.i["Alt+Left Click"] : Nh.i.Mouse1 : 1 === kk.button ? Nh.i.Mouse2 : Nh.i.Mouse3
```

#### 301. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3480` → after: `L3697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3697) · [Before (L3480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3480)

```diff
-             (0, HO.t)(EE) || XE(EE)
+             (0, Ph.m)(kk) || Gk(kk)
```

#### 302. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3487-L3488` → after: `L3704-L3705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3704-L3705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3704-L3705) · [Before (L3487-L3488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3487-L3488)

```diff
-           uE.push((0, FO.b)(EE, (EE => {
-             (0, HO.t)(EE) || mE(EE)
+           Qk.push((0, th.d)(kk, (kk => {
+             (0, Ph.m)(kk) || mk(kk)
```

#### 303. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3495` → after: `L3712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3712) · [Before (L3495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3495)

```diff
-         UE = (EE, XE, uE, OE, pE) => (!(0, wO.c)() || !Cp.has(EE)) && (mE(EE, XE, uE, OE, pE), !0),
+         Hk = (kk, Gk, Qk, hk, ck) => (!(0, Bh.d)() || !Zc.has(kk)) && (mk(kk, Gk, Qk, hk, ck), !0),
```

#### 304. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3497` → after: `L3714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3714) · [Before (L3497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3497)

```diff
-         qE = (0, QO.i)(),
+         dk = (0, Th.f)(),
```

#### 305. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3499` → after: `L3716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3716) · [Before (L3499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3499)

```diff
-           EE.ctrlKey && XE.ctrlCombosAreGames() && !(0, fu.f)(EE.target) && !(0, jO.c)(EE) && EE.preventDefault()
+           kk.ctrlKey && Gk.ctrlCombosAreGames() && !(0, wQ.f)(kk.target) && !(0, ih.f)(kk) && kk.preventDefault()
```

#### 306. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3502` → after: `L3719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3719) · [Before (L3502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3502)

```diff
-           XE.inspect(EE, uE, !1), mE(pu.Cb.KeyUp, uE, 0, 0, (0, yO.j)(OE, EE.timeStamp)), XE.keyReleased(uE)
+           Gk.inspect(kk, Qk, !1), mk(xQ.Mb.KeyUp, Qk, 0, 0, (0, oh.g)(hk, kk.timeStamp)), Gk.keyReleased(Qk)
```

#### 307. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3512` → after: `L3729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3729) · [Before (L3512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3512)

```diff
-             for (const [mE, XE] of ME) ME.delete(mE), LE(EE, mE, XE) || (cE.delete(mE), IE(EE, GO.k[mE], Ip(EE)))
+             for (const [mk, Gk] of ek) ek.delete(mk), nk(kk, mk, Gk) || (Mk.delete(mk), jk(kk, Nh.i[mk], jc(kk)))
```

#### 308. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3522` → after: `L3739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3739) · [Before (L3522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3522)

```diff
-         yE = TE && (0, hO.h)(navigator.userAgent);
+         Ck = qk && (0, Lh.f)(navigator.userAgent);
```

#### 309. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3527` → after: `L3744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3744) · [Before (L3527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3527)

```diff
-           UE(pu.Cb.MouseMove, pu.dc.Point, mE, XE, uE)
+           Hk(xQ.Mb.MouseMove, xQ.ec.Point, mk, Gk, Qk)
```

#### 310. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3530` → after: `L3747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3747) · [Before (L3530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3530)

```diff
-           XE.viewShown() && (0, yX.S)()
+           Gk.viewShown() && (0, oG.W)()
```

#### 311. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3535` → after: `L3752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3752) · [Before (L3535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3535)

```diff
-         zE && (zE = !1, XE.viewShown() && (0, yX.R)())
+         Ik && (Ik = !1, Gk.viewShown() && (0, oG.V)())
```

#### 312. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3540` → after: `L3757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3757) · [Before (L3540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3540)

```diff
-         "Escape" === EE.key ? (0, yX.F)(!0) : EE.repeat || (0, fu.f)(EE.target) || (zE = !0, clearTimeout(QE), QE = window.setTimeout(SE, 0))
+         "Escape" === kk.key ? (0, oG.G)(!0) : kk.repeat || (0, wQ.f)(kk.target) || (Ik = !0, clearTimeout(Tk), Tk = window.setTimeout(vk, 0))
```

#### 313. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3543` → after: `L3760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3760) · [Before (L3543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3543)

```diff
-         const mE = GO.k[EE.code];
+         const mk = Nh.i[kk.code];
```

#### 314. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3546` → after: `L3763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3763) · [Before (L3546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3546)

```diff
-         uE || !XE.prevents(mE) && !ep.has(EE.code) || EE.preventDefault(), EE.repeat || XE.inspect(EE, mE, !0), UE(pu.Cb.KeyDown, mE, 0, 0, (0, yO.j)(Ip(EE), EE.timeStamp)) && cE.set(EE.code, mE), uE || XE.keyPressed(mE)
+         Qk || !Gk.prevents(mk) && !Xc.has(kk.code) || kk.preventDefault(), kk.repeat || Gk.inspect(kk, mk, !0), Hk(xQ.Mb.KeyDown, mk, 0, 0, (0, oh.g)(jc(kk), kk.timeStamp)) && Mk.set(kk.code, mk), Qk || Gk.keyPressed(mk)
```

#### 315. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3551-L3552` → after: `L3768-L3769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3768-L3769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3768-L3769) · [Before (L3551-L3552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3551-L3552)

```diff
-         "Escape" === EE.key && (0, yX.F)(!1), CE(EE), cE.delete(EE.code), ME.delete(EE.code), AE(EE);
-         const mE = GO.k[EE.code];
+         "Escape" === kk.key && (0, oG.G)(!1), Zk(kk), Mk.delete(kk.code), ek.delete(kk.code), Uk(kk);
+         const mk = Nh.i[kk.code];
```

#### 316. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3559` → after: `L3780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3780) · [Before (L3559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3559)

```diff
-         "mouse" === bE && HE() ? hE(EE, EE.movementX, EE.movementY) : DE() ? (Op(EE.timeStamp, !0), UE(pu.Cb.MouseMove, pu.dc.Stamped, EE.movementX, EE.movementY, (0, yO.j)(0, EE.timeStamp))) : UE(pu.Cb.MouseMove, 0, EE.movementX, EE.movementY, 0)
+         "mouse" === Rk && Pk() ? Lk(kk, kk.movementX, kk.movementY) : Jk() ? (hc(kk.timeStamp, !0), Hk(xQ.Mb.MouseMove, xQ.ec.Stamped, kk.movementX, kk.movementY, (0, oh.g)(0, kk.timeStamp))) : Hk(xQ.Mb.MouseMove, 0, kk.movementX, kk.movementY, 0)
```

#### 317. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3593-L3594` → after: `L3814-L3815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3814-L3815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3814-L3815) · [Before (L3593-L3594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3593-L3594)

```diff
-           const pE = uE <= 2 ? null !== (OE = GE[uE]) && void 0 !== OE ? OE : Lp(EE) : void 0;
-           void 0 !== pE && XE.inspect(EE, pE, !1), mE(pu.Cb.MouseUp, uE, EE.clientX, EE.clientY, (0, yO.j)(Ip(EE), EE.timeStamp)), void 0 !== pE && XE.keyReleased(pE)
+           const ck = Qk <= 2 ? null !== (hk = Nk[Qk]) && void 0 !== hk ? hk : nc(kk) : void 0;
+           void 0 !== ck && Gk.inspect(kk, ck, !1), mk(xQ.Mb.MouseUp, Qk, kk.clientX, kk.clientY, (0, oh.g)(jc(kk), kk.timeStamp)), void 0 !== ck && Gk.keyReleased(ck)
```

#### 318. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3598` → after: `L3819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3819) · [Before (L3598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3598)

```diff
-           if (XE && (vE = uE && 0 !== (EE.buttons & Mp(mE)) ? vE | 1 << mE : vE & ~(1 << mE)), !uE) return; - 1 === mE && 0 !== EE.buttons && (nE = !0);
+           if (Gk && (Wk = Qk && 0 !== (kk.buttons & ec(mk)) ? Wk | 1 << mk : Wk & ~(1 << mk)), !Qk) return; - 1 === mk && 0 !== kk.buttons && (Vk = !0);
```

#### 319. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3609` → after: `L3830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3830) · [Before (L3609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3609)

```diff
-           if ((0, wO.c)()) return;
+           if ((0, Bh.d)()) return;
```

#### 320. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3612` → after: `L3833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3833) · [Before (L3612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3612)

```diff
-           if (!DE() && (0, yX.O)() && (0, yX.g)() && (rE = !0, !kE)) return void(FE |= uE);
+           if (!Jk() && (0, oG.T)() && (0, oG.g)() && (Fk = !0, !yk)) return void(tk |= Qk);
```

#### 321. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3615` → after: `L3836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3836) · [Before (L3615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3615)

```diff
-           void 0 !== OE && (GE[EE.button] = OE, XE.inspect(EE, OE, !0)), HE() && hE(EE, 0, 0), mE(pu.Cb.MouseDown, EE.button, EE.clientX, EE.clientY, (0, yO.j)(Ip(EE), EE.timeStamp)), wE |= uE, void 0 !== OE && XE.keyPressed(OE)
+           void 0 !== hk && (Nk[kk.button] = hk, Gk.inspect(kk, hk, !0)), Pk() && Lk(kk, 0, 0), mk(xQ.Mb.MouseDown, kk.button, kk.clientX, kk.clientY, (0, oh.g)(jc(kk), kk.timeStamp)), Bk |= Qk, void 0 !== hk && Gk.keyPressed(hk)
```

#### 322. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3633` → after: `L3854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3854) · [Before (L3633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3633)

```diff
-         (DE() || (0, yX.o)() && (0, su.u)()) && (EE.ctrlKey || qE && !document.fullscreenElement) && EE.preventDefault()
+         (Jk() || (0, oG.o)() && (0, uQ.F)()) && (kk.ctrlKey || dk && !document.fullscreenElement) && kk.preventDefault()
```

#### 323. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3636` → after: `L3857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3857) · [Before (L3636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3636)

```diff
-         aE(EE), AE(EE), YE(EE, -1, !1), UE(pu.Cb.Wheel, EE.deltaMode, EE.deltaX, EE.deltaY, 0)
+         sk(kk), Uk(kk), Ak(kk, -1, !1), Hk(xQ.Mb.Wheel, kk.deltaMode, kk.deltaX, kk.deltaY, 0)
```

#### 324. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3648` → after: `L3869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3869) · [Before (L3648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3648)

```diff
-       Em((0, yX.o)()), uE.push((0, yX.y)(Em)), uE.push((() => {
+       mm((0, oG.o)()), Qk.push((0, oG.u)(mm)), Qk.push((() => {
```

#### 325. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3662-L3664` → after: `L3883-L3885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3883-L3885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3883-L3885) · [Before (L3662-L3664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3662-L3664)

```diff
-           Op(XE.timeStamp, EE === pu.Cb.TouchMove);
-           const uE = (0, yO.j)(Ip(XE), XE.timeStamp);
-           EE !== pu.Cb.TouchStart && EE !== pu.Cb.TouchMove || ((EE, XE) => {
+           hc(Gk.timeStamp, kk === xQ.Mb.TouchMove);
+           const Qk = (0, oh.g)(jc(Gk), Gk.timeStamp);
+           kk !== xQ.Mb.TouchStart && kk !== xQ.Mb.TouchMove || ((kk, Gk) => {
```

#### 326. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3670` → after: `L3891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3891) · [Before (L3670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3670)

```diff
-                 EE || (pm.delete(OE), mE(pu.Cb.TouchCancel, OE, 0, 0, XE))
+                 kk || (xm.delete(hk), mk(xQ.Mb.TouchCancel, hk, 0, 0, Gk))
```

#### 327. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3676-L3677` → after: `L3897-L3898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3897-L3898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3897-L3898) · [Before (L3676-L3677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3676-L3677)

```diff
-             if (EE === pu.Cb.TouchStart && um(XE) && Xm.add(XE.identifier), Xm.has(XE.identifier)) {
-               EE !== pu.Cb.TouchEnd && EE !== pu.Cb.TouchCancel || Xm.delete(XE.identifier);
+             if (kk === xQ.Mb.TouchStart && hm(Gk) && Qm.add(Gk.identifier), Qm.has(Gk.identifier)) {
+               kk !== xQ.Mb.TouchEnd && kk !== xQ.Mb.TouchCancel || Qm.delete(Gk.identifier);
```

#### 328. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3682` → after: `L3903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3903) · [Before (L3682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3682)

```diff
-             EE === pu.Cb.TouchStart ? lE && pm.add(pE) : EE !== pu.Cb.TouchMove && pm.delete(pE)
+             kk === xQ.Mb.TouchStart ? xk && xm.add(ck) : kk !== xQ.Mb.TouchMove && xm.delete(ck)
```

#### 329. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3685` → after: `L3906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3906) · [Before (L3685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3685)

```diff
-         Um = lm(pu.Cb.TouchStart);
+         Jm = Hm(xQ.Mb.TouchStart);
```

#### 330. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3687` → after: `L3908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3908) · [Before (L3687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3687)

```diff
-         EE.preventDefault(), (0, wO.c)() || (XE.touchStarting(), Um(EE))
+         kk.preventDefault(), (0, Bh.d)() || (Gk.touchStarting(), Jm(kk))
```

#### 331. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3690` → after: `L3911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3911) · [Before (L3690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3690)

```diff
-       }), OE(EE, "touchmove", lm(pu.Cb.TouchMove), lE), OE(EE, "touchend", lm(pu.Cb.TouchEnd), lE), OE(EE, "touchcancel", lm(pu.Cb.TouchCancel), lE);
+       }), hk(kk, "touchmove", Hm(xQ.Mb.TouchMove), xk), hk(kk, "touchend", Hm(xQ.Mb.TouchEnd), xk), hk(kk, "touchcancel", Hm(xQ.Mb.TouchCancel), xk);
```

#### 332. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3693` → after: `L3914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3914) · [Before (L3693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3693)

```diff
-           UE(EE, Dm(mE.pointerId), mE.clientX - PE, mE.clientY - oE, (0, yO.j)(Ip(mE), mE.timeStamp))
+           Hk(kk, dm(mk.pointerId), mk.clientX - gk, mk.clientY - lk, (0, oh.g)(jc(mk), mk.timeStamp))
```

#### 333. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3701` → after: `L3922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3922) · [Before (L3701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3701)

```diff
-         "pen" === EE.pointerType && 0 === EE.button && (0, yX.o)() && (0, su.u)() ? (EE.preventDefault(), (0, wO.c)() || (mm.set(EE.pointerId, {
+         "pen" === kk.pointerType && 0 === kk.button && (0, oG.o)() && (0, uQ.F)() ? (kk.preventDefault(), (0, Bh.d)() || (Gm.set(kk.pointerId, {
```

#### 334. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3705` → after: `L3926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3926) · [Before (L3705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3705)

```diff
-         }), XE.touchStarting(), qm(pu.Cb.TouchStart, EE))) : NE(EE) && (xE("mousedown", EE), ZE(EE))
+         }), Gk.touchStarting(), Zm(xQ.Mb.TouchStart, kk))) : bk(kk) && (Kk("mousedown", kk), fk(kk))
```

#### 335. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3709` → after: `L3930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3930) · [Before (L3709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3709)

```diff
-         if (mE.isTrusted && (KE = null), Cm.onPointer(mE), bE = (EE => yE && "touch" === EE.pointerType && 0 === EE.buttons)(mE) ? "mouse" : mE.pointerType, mm.has(mE.pointerId) && qm(pu.Cb.TouchMove, mE), "mouse" !== bE && HE() && hE(mE, 0, 0), "mouse" !== mE.pointerType) return … [truncated]
+         if (mk.isTrusted && (Ek = null), jm.onPointer(mk), Rk = (kk => Ck && "touch" === kk.pointerType && 0 === kk.buttons)(mk) ? "mouse" : mk.pointerType, Gm.has(mk.pointerId) && Zm(xQ.Mb.TouchMove, mk), "mouse" !== Rk && Pk() && Lk(mk, 0, 0), "mouse" !== mk.pointerType) return … [truncated]
```

#### 336. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3723` → after: `L3944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3944) · [Before (L3723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3723)

```diff
-         EE.isTrusted && (KE = null), Cm.onPointer(EE), "mouse" === EE.pointerType && WE(EE), mm.delete(EE.pointerId) ? qm(pu.Cb.TouchEnd, EE) : NE(EE) && (xE("mouseup", EE), dE(EE))
+         kk.isTrusted && (Ek = null), jm.onPointer(kk), "mouse" === kk.pointerType && Ok(kk), Gm.delete(kk.pointerId) ? Zm(xQ.Mb.TouchEnd, kk) : bk(kk) && (Kk("mouseup", kk), rk(kk))
```

#### 337. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3725` → after: `L3946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3946) · [Before (L3725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3725)

```diff
-         Cm.onPointer(EE), mm.delete(EE.pointerId) && qm(pu.Cb.TouchCancel, EE)
+         jm.onPointer(kk), Gm.delete(kk.pointerId) && Zm(xQ.Mb.TouchCancel, kk)
```

#### 338. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3735` → after: `L3956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3956) · [Before (L3735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3735)

```diff
-           null !== EE && (cm = !0, mE(pu.Cb.Resize, 0, EE.cssWidth, EE.cssHeight, (0, yO.g)(EE.renderScale))), JE(), XE.resized(), 0 === Im && (Im = requestAnimationFrame(Lm))
+           null !== kk && (nm = !0, mk(xQ.Mb.Resize, 0, kk.cssWidth, kk.cssHeight, (0, oh.d)(kk.renderScale))), pk(), Gk.resized(), 0 === Mm && (Mm = requestAnimationFrame(em))
```

#### 339. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3740` → after: `L3961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3961) · [Before (L3740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3740)

```diff
-         EE.isTrusted && (mE(pu.Cb.Focus, 0, 0, 0, 0), XE.viewShown() && (0, yX.S)())
+         kk.isTrusted && (mk(xQ.Mb.Focus, 0, 0, 0, 0), Gk.viewShown() && (0, oG.W)())
```

#### 340. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3745` → after: `L3966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3966) · [Before (L3745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3745)

```diff
-           (0, yX.F)(!1), Cm.end(!1), FE = 0
+           (0, oG.G)(!1), jm.end(!1), tk = 0
```

#### 341. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3753` → after: `L3974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3974) · [Before (L3753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3753)

```diff
-         em(), (0, yX.l)();
+         Um(), (0, oG.j)();
```

#### 342. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3759` → after: `L3980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3980) · [Before (L3759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3759)

```diff
-           for (const [XE, uE] of mm) mE(pu.Cb.TouchCancel, Dm(XE), uE.x, uE.y, (0, yO.j)(0, EE));
+           for (const [Gk, Qk] of Gm) mk(xQ.Mb.TouchCancel, dm(Gk), Qk.x, Qk.y, (0, oh.g)(0, kk));
```

#### 343. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3761` → after: `L3982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3982) · [Before (L3761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3761)

```diff
-         })(uE.timeStamp), mE(pu.Cb.Blur, pu.A.KeepTouches, 0, 0, 0)), qE && uE.isTrusted && (WO((() => (0, su.u)() && XE.viewShown()), (() => {
+         })(Qk.timeStamp), mk(xQ.Mb.Blur, xQ.G.KeepTouches, 0, 0, 0)), dk && Qk.isTrusted && (Oh((() => (0, uQ.F)() && Gk.viewShown()), (() => {
```

#### 344. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3771` → after: `L3992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3992) · [Before (L3771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3771)

```diff
-           document.activeElement instanceof HTMLIFrameElement && (0, su.u)() && XE.viewShown() && EE.focus({
+           document.activeElement instanceof HTMLIFrameElement && (0, uQ.F)() && Gk.viewShown() && kk.focus({
```

#### 345. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3780` → after: `L4001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4001) · [Before (L3780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3780)

```diff
-         mE.isTrusted && !document.hasFocus() && (0, su.u)() && XE.viewShown() && (window.focus(), EE.focus({
+         mk.isTrusted && !document.hasFocus() && (0, uQ.F)() && Gk.viewShown() && (window.focus(), kk.focus({
```

#### 346. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3784` → after: `L4005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4005) · [Before (L3784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3784)

```diff
-         document.hidden ? (mE(pu.Cb.Blur, 0, 0, 0, 0), Am()) : document.hasFocus() && mE(pu.Cb.Focus, 0, 0, 0, 0)
+         document.hidden ? (mk(xQ.Mb.Blur, 0, 0, 0, 0), gm()) : document.hasFocus() && mk(xQ.Mb.Focus, 0, 0, 0, 0)
```

#### 347. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3787-L3788` → after: `L4008-L4009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4008-L4009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4008-L4009) · [Before (L3787-L3788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3787-L3788)

```diff
-       }), uE.push((0, wO.j)((() => {
-         em(), mE(pu.Cb.Blur, pu.A.Release, 0, 0, 0), XE.keysReleased(), eE(), wE = 0, Am(), mE(pu.Cb.Joystick, 0, 0, 0, 0), document.hasFocus() && mE(pu.Cb.Focus, 0, 0, 0, 0)
+       }), Qk.push((0, Bh.k)((() => {
+         Um(), mk(xQ.Mb.Blur, xQ.G.Release, 0, 0, 0), Gk.keysReleased(), Xk(), Bk = 0, gm(), mk(xQ.Mb.Joystick, 0, 0, 0, 0), document.hasFocus() && mk(xQ.Mb.Focus, 0, 0, 0, 0)
```

#### 348. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3790` → after: `L4011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4011) · [Before (L3790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3790)

```diff
-       const Jm = () => TE && !(0, yX.o)() ? pu.yc.Lockless : pu.yc.Released,
+       const qm = () => qk && !(0, oG.o)() ? xQ.Ec.Lockless : xQ.Ec.Released,
```

#### 349. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3792` → after: `L4013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4013) · [Before (L3792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3792)

```diff
-           DE() && (kE = !1, rE = !1), mE(pu.Cb.PointerLock, DE() ? pu.yc.Locked : Jm(), 0, 0, 0), (0, yX.N)(DE(), null === EE || void 0 === EE ? void 0 : EE.timeStamp)
+           Jk() && (yk = !1, Fk = !1), mk(xQ.Mb.PointerLock, Jk() ? xQ.Ec.Locked : qm(), 0, 0, 0), (0, oG.S)(Jk(), null === kk || void 0 === kk ? void 0 : kk.timeStamp)
```

#### 350. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3797` → after: `L4018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4018) · [Before (L3797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3797)

```diff
-         kE ||= rE, rE = !1, (0, yX.x)()
+         yk ||= Fk, Fk = !1, (0, oG.s)()
```

#### 351. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3800-L3802` → after: `L4021-L4023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4021-L4023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4021-L4023) · [Before (L3800-L3802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3800-L3802)

```diff
-       }), TE && uE.push((0, yX.y)((() => {
-         mE(pu.Cb.PointerLock, Jm(), 0, 0, 0)
-       }))), Mm(), mE(document.hasFocus() ? pu.Cb.Focus : pu.Cb.Blur, 0, 0, 0, 0), Tm(), () => {
+       }), qk && Qk.push((0, oG.u)((() => {
+         mk(xQ.Mb.PointerLock, qm(), 0, 0, 0)
+       }))), Xm(), mk(document.hasFocus() ? xQ.Mb.Focus : xQ.Mb.Blur, 0, 0, 0, 0), Cm(), () => {
```

#### 352. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3806-L3809` → after: `L4027-L4030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4027-L4030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4027-L4030) · [Before (L3806-L3809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3806-L3809)

```diff
-     var bp = XE(6136),
-       Hp = XE(6932),
-       hp = XE(38731),
-       jp = XE(69);
+     var oc = Gk(6094),
+       Rc = Gk(6873),
+       Pc = Gk(39030),
+       Lc = Gk(60);
```

#### 353. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3815` → after: `L4036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4036) · [Before (L3815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3815)

```diff
-       return `${jp.d}${EE}`
+       return `${Lc.d}${kk}`
```

#### 354. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3822` → after: `L4043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4043) · [Before (L3822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3822)

```diff
-         const EE = "string" === typeof XE ? GO.k[XE] : void 0;
+         const kk = "string" === typeof Gk ? Nh.i[Gk] : void 0;
```

#### 355. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3830` → after: `L4051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4051) · [Before (L3830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3830)

```diff
-         for (const [EE, mE] of Object.entries(GO.h)) this.keys.set(EE, mE);
+         for (const [kk, mk] of Object.entries(Nh.f)) this.keys.set(kk, mk);
```

#### 356. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3845` → after: `L4066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4066) · [Before (L3845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3845)

```diff
-             pE = Array.isArray(OE) ? Rp(OE) : GO.h[XE];
+             ck = Array.isArray(hk) ? uc(hk) : Nh.f[Gk];
```

#### 357. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3852-L3853` → after: `L4073-L4074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4073-L4074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4073-L4074) · [Before (L3852-L3853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3852-L3853)

```diff
-           XE(pu.Cb.Binding, 0, 0, 0, uE | pu.x.Clear << 8);
-           for (const pE of [...mE, ...null !== (OE = GO.i[EE]) && void 0 !== OE ? OE : []]) {
+           Gk(xQ.Mb.Binding, 0, 0, 0, Qk | xQ.F.Clear << 8);
+           for (const ck of [...mk, ...null !== (hk = Nh.h[kk]) && void 0 !== hk ? hk : []]) {
```

#### 358. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3855` → after: `L4076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4076) · [Before (L3855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3855)

```diff
-             XE(pu.Cb.Binding, pE, 0, 0, uE | pu.x.Add << 8)
+             Gk(xQ.Mb.Binding, ck, 0, 0, Qk | xQ.F.Add << 8)
```

#### 359. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3863` → after: `L4084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4084) · [Before (L3863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3863)

```diff
-           for (const mE of null !== (EE = this.keys.get(GO.d[uE])) && void 0 !== EE ? EE : []) {
+           for (const mk of null !== (kk = this.keys.get(Nh.d[Qk])) && void 0 !== kk ? kk : []) {
```

#### 360. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3869` → after: `L4090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4090) · [Before (L3869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3869)

```diff
-           for (const EE of null !== (mE = this.keys.get(uE)) && void 0 !== mE ? mE : []) {
+           for (const kk of null !== (mk = this.keys.get(Qk)) && void 0 !== mk ? mk : []) {
```

#### 361. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3879` → after: `L4100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4100) · [Before (L3879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3879)

```diff
-             for (const mE of null !== (XE = this.keys.get(EE)) && void 0 !== XE ? XE : []) {
+             for (const mk of null !== (Gk = this.keys.get(kk)) && void 0 !== Gk ? Gk : []) {
```

#### 362. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3886-L3887` → after: `L4107-L4108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4107-L4108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4107-L4108) · [Before (L3886-L3887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3886-L3887)

```diff
-     var fp = XE(7858),
-       Kp = XE(41912);
+     var ac = Gk(7799),
+       wc = Gk(42333);
```

#### 363. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3895` → after: `L4116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4116) · [Before (L3895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3895)

```diff
-         return XE ? `${EE} ${XE}` : String(EE)
+         return Gk ? `${kk} ${Gk}` : String(kk)
```

#### 364. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3901` → after: `L4122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4122) · [Before (L3901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3901)

```diff
-       EE === pu.eb.InputAction && uE === pu.yb && Np.push(mE.getUint32(XE, !0))
+       kk === xQ.ob.InputAction && Qk === xQ.Gb && Kc.push(mk.getUint32(Gk, !0))
```

#### 365. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3903-L3904` → after: `L4124-L4125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4124-L4125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4124-L4125) · [Before (L3903-L3904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3903-L3904)

```diff
-     var wp = XE(43759),
-       Gp = XE(41348);
+     var tc = Gk(44199),
+       Bc = Gk(41703);
```

#### 366. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3907-L3909` → after: `L4128-L4130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4128-L4130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4128-L4130) · [Before (L3907-L3909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3907-L3909)

```diff
-     var Vp = XE(6627);
-     var Yp = XE(41444),
-       kp = XE(43767),
+     var Vc = Gk(6574);
+     var zc = Gk(41820),
+       Ac = Gk(44207),
```

#### 367. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3913` → after: `L4134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4134) · [Before (L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3913)

```diff
-       const XE = rp.lb.encode(mE);
+       const Gk = yc.yb.encode(mk);
```

#### 368. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3915` → after: `L4136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4136) · [Before (L3915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3915)

```diff
-         let XE = mE >= 0 ? 2 * mE : 2 * -mE - 1;
+         let Gk = mk >= 0 ? 2 * mk : 2 * -mk - 1;
```

#### 369. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3923` → after: `L4144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4144) · [Before (L3923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3923)

```diff
-       const EE = ["length", 0, 1, 2, 3, 224, "u", "e", !0, 256, 65537, "a", void 0, 100, 30, "resolv", "then", "postCo", "okies", 169, null, "b", 84, 8, "g", "f", 165, 176, 240, "i", 140, 60, "=", 7, "c", 236, 5, 46, 61, 126, 34, 204, 11, 118, "Block ", "image "];
+       const kk = [0, "B", "e", "length", 1, "b", "resolv", "then", "postCo", "okies", void 0, 241, 250, 4, 1023, 2, 32, 65536, 138, 10, 55296, 56320, "a", 6, 12, 63, 128, 147, 21, 99, "d", 192, 127, "Invalid byte index", 255, 224, 31, "Invalid continuation byte", 240, "c", 15, 7, … [truncated]
```

#### 370. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3926-L3930` → after: `L4147-L4151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4147-L4151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4147-L4151) · [Before (L3926-L3930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3926-L3930)

```diff
-       const uE = (EE[1], rp[EE[6]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=" + EE[32]),
-         OE = (EE[1], rp[EE[6]])("QkFCWUxPTg=="),
-         pE = (EE[1], rp[EE[6]])("QW5kZXNpdGU="),
-         lE = (EE[1], rp[EE[6]])("U21vb3RoIEdyYW5pdGU="),
-         UE = (EE[1], rp[EE[6]])("RGlvcml0ZQ=="),
+       const Qk = (kk[0], yc[kk[1]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=" + kk[54]),
+         hk = (kk[0], yc[kk[1]])("QkFCWUxPTg=="),
+         ck = (kk[0], yc[kk[1]])("QW5kZXNpdGU="),
+         xk = (kk[0], yc[kk[1]])("U21vb3RoIEdyYW5pdGU="),
+         Hk = (kk[0], yc[kk[1]])("RGlvcml0ZQ=="),
```

#### 371. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3936-L3982` → after: `L4157-L4164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4157-L4164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4157-L4164) · [Before (L3936-L3982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3936-L3982)

```diff
-             ["postJsonWithMetricsCookiesAndCustomRespons" + EE[7]]: qE
-           }] = await Promise.all([Promise[EE[15] + EE[7]]()[EE[16]](((...uE) => (uE[EE[0]] = EE[1], "G6nHmEo" in mE && function(...mE) {
-             mE[EE[0]] = EE[1];
-             const XE = require("big-integer");
-             CE(mE[EE[11]] = class {
-               static randomPrime(...mE) {
-                 mE[EE[0]] = EE[2];
-                 const uE = XE.one.shiftLeft(mE[EE[1]] - EE[2]),
-                   OE = XE.one.shiftLeft(mE[EE[1]]).prev();
-                 for (; EE[8];) {
-                   let mE = XE.randBetween(uE, OE);
-                   if (mE.isProbablePrime(EE[9])) return mE
-                 }
-               }
-               static generate(...mE) {
-                 mE[EE[0]] = EE[2];
- ... (31 more removed lines; see GitHub link above)
+             ["postJsonWithMetricsCookiesAndCustomRespons" + kk[2]]: dk
+           }] = await Promise.all([Promise[kk[6] + kk[2]]()[kk[7]](((...Qk) => (Qk[kk[3]] = kk[0], "xDYoYD" in mk && function(...mk) {
+             Zk(mk[kk[3]] = kk[0], mk[kk[5]] = function(mk) {
+               var Gk, Qk, hk, ck, xk, Hk, Jk = kk[0];
+               for (Zk(Gk = {}, Qk = kk[0], hk = kk[0], ck = kk[0], xk = mk.length), Hk = kk[0]; Hk < xk; Hk++) {
+                 var dk;
+                 for (Zk(Gk = {}, Qk = kk[0], hk = kk[4]), dk = Hk + kk[4]; dk < xk; dk++) mk[Hk].x !== mk[dk].x || mk[Hk].y !== mk[dk].y ? (Gk[ck = mk[Hk].y === mk[dk].y ? Number.MAX_SAFE_INTEGER : (mk[Hk].x - mk[dk].x) / (mk[Hk].y - mk[dk].y)] || (Gk[ck] = kk[0]), Zk(Gk[ck]++, Q … [truncated]
+                 Zk(Qk += hk, Jk = Math.max(Jk, Qk))
```

#### 372. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3984-L3985` → after: `L4166-L4168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4166-L4168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4166-L4168) · [Before (L3984-L3985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3984-L3985)

```diff
-             }, module.exports = mE[EE[11]])
-           }(), XE(1547)))), Promise[EE[15] + EE[7]]()[EE[16]]((() => XE(1448)))]), IE = UE.getHttpUrlFromWebSocketUrl(uE.endpoint), cE = uE[EE[17] + EE[18]] === EE[20] ? EE[12] : await uE[EE[17] + EE[18]]();
+               return Jk
+             }, console.log(mk[kk[5]]))
+           }(), Gk(1439)))), Promise[kk[6] + kk[2]]()[kk[7]]((() => Gk(1362)))]), jk = Hk.getHttpUrlFromWebSocketUrl(Qk.endpoint), Mk = Qk[kk[8] + kk[9]] === kk[47] ? kk[10] : await Qk[kk[8] + kk[9]]();
```

#### 373. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3999` → after: `L4242-L4246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4242-L4246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4242-L4246) · [Before (L3999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L3999)

```diff
-             mE[EE[0]] = EE[1]
+             Zk(mk[kk[3]] = kk[0], mk[kk[5]] = function(...mk) {
+               for (Zk(mk[kk[3]] = kk[4], mk[kk[22]] = mk[kk[0]].length, mk[kk[15]] = [], mk[kk[45]] = kk[0]), mk[kk[30]] = kk[0]; mk[kk[30]] < mk[kk[22]]; mk[kk[30]]++) mk[kk[15]].push(mk[kk[30]] !== kk[0] && mk[kk[0]][mk[kk[30]]] > mk[kk[0]][mk[kk[30]] - kk[4]] ? mk[kk[15]][mk[k … [truncated]
+               for (mk[kk[44]] = mk[kk[22]] - kk[4]; mk[kk[44]] >= kk[0]; mk[kk[44]]--) mk[kk[44]] !== mk[kk[22]] - kk[4] && mk[kk[0]][mk[kk[44]]] > mk[kk[0]][mk[kk[44]] + kk[4]] && (mk[kk[15]][mk[kk[44]]] = Math.max(mk[kk[15]][mk[kk[44]]], mk[kk[15]][mk[kk[44]] + kk[4]] + kk[4])) … [truncated]
+               return mk[kk[45]]
+             }, console.log(mk[kk[5]]))
```

#### 374. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4001-L4002` → after: `L4248-L4249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4248-L4249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4248-L4249) · [Before (L4001-L4002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4001-L4002)

```diff
-           "giglcp" in mE && pE(), await DE(XE, "/persisted/keep-alive", {
-             type: "qI",
+           "k2WYSa" in mk && ck(), await Jk(Gk, "/persisted/keep-alive", {
+             type: "Tj",
```

#### 375. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4004` → after: `L4251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4251) · [Before (L4004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4004)

```diff
-           }, EE[4])
+           }, kk[45])
```

#### 376. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4009` → after: `L4256-L4258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4256-L4258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4256-L4258) · [Before (L4009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4009)

```diff
-       const qE = (...mE) => (mE[EE[0]] = EE[3], Object.getOwnPropertyDescriptor(mE[EE[1]], mE[EE[2]]));
+       const dk = (...Gk) => (Gk[kk[3]] = kk[15], "wjDaeO" in mk && function(...mk) {
+         mk[kk[3]] = kk[0]
+       }(), Object.getOwnPropertyDescriptor(Gk[kk[0]], Gk[kk[4]]));
```

#### 377. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4015-L4023` → after: `L4264-L4284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4264-L4284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4264-L4284) · [Before (L4015-L4023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4015-L4023)

```diff
-         if ((EE[1], rp.K)(), qE(navigator, uE) !== EE[12]) {
-           function XE() {
-             console.log((function(...mE) {
-               if (CE(mE[EE[0]] = EE[2], mE[EE[2]] = mE[EE[1]].length), mE[EE[2]] < EE[3]) return EE[1];
-               if (CE(mE[EE[21]] = Math.max(...mE[EE[1]]), mE[EE[22]] = Math.min(...mE[EE[1]])), mE[EE[21]] === mE[EE[22]]) return EE[1];
-               for (CE(mE[EE[26]] = Array(mE[EE[2]] - EE[2]).fill(Number.MAX_SAFE_INTEGER), mE[-EE[27]] = Array(mE[EE[2]] - EE[2]).fill(Number.MIN_SAFE_INTEGER), mE[EE[25]] = Math.ceil((mE[EE[21]] - mE[EE[22]]) / (mE[EE[2]] - EE[2])), mE[EE[24]] = EE[1]), mE[EE[23]] = EE[1]; mE[EE … [truncated]
-               for (CE(mE[EE[29]] = Number.MIN_SAFE_INTEGER, mE[-EE[30]] = mE[EE[22]]), mE[-EE[28]] = EE[1]; mE[-EE[28]] < mE[EE[2]] - EE[2]; mE[-EE[28]]++) mE[EE[26]][mE[-EE[28]]] === Number.MAX_SAFE_INTEGER && mE[-EE[27]][mE[-EE[28]]] === Number.MIN_SAFE_INTEGER || CE(mE[EE[29]] … [truncated]
-               return mE[EE[29]] = Math.max(mE[EE[29]], mE[EE[21]] - mE[-EE[30]]), mE[EE[29]]
-             }))
+         if ((kk[0], yc.R)(), dk(navigator, Qk) !== kk[10]) return ck;
+         if (dk(window, hk) === kk[10]) {
+           function Gk(...mk) {
+             Zk(mk[kk[3]] = kk[0], mk[kk[5]] = function(...Gk) {
+               return Zk(Gk[kk[3]] = kk[4], Gk[kk[22]] = []), (Gk[kk[0]] === kk[4] || Gk[kk[0]] >= kk[13]) && mk[kk[4]](Gk[kk[22]], [], Gk[kk[0]], kk[0]), Gk[kk[22]]
+             }, mk[kk[4]] = function(...Gk) {
+               for (Gk[kk[3]] = kk[13], Gk[kk[48]] = Gk[kk[45]]; Gk[kk[48]] < Gk[kk[15]]; Gk[kk[48]]++) {
+                 if (Gk[kk[4]].length !== Gk[kk[48]]) return;
+                 for (Gk[kk[44]] = kk[0]; Gk[kk[44]] < Gk[kk[15]]; Gk[kk[44]]++) mk[kk[50]](Gk[kk[4]], [Gk[kk[48]], Gk[kk[44]]]) && (Zk(Gk[kk[4]].push([Gk[kk[48]], Gk[kk[44]]]), mk[kk[4]](Gk[kk[0]], Gk[kk[4]], Gk[kk[15]], Gk[kk[48]] + kk[4])), Gk[kk[4]].length === Gk[kk[15]] && Gk … [truncated]
+               }
+             }, mk[kk[45]] = function(...mk) {
+               for (Zk(mk[kk[3]] = kk[4], mk[kk[22]] = [], mk[kk[15]] = mk[kk[0]].length), mk[-kk[49]] = kk[0]; mk[-kk[49]] < mk[kk[15]]; mk[-kk[49]]++)
+                 for (mk[kk[22]][mk[-kk[49]]] = "", mk[kk[13]] = kk[0]; mk[kk[13]] < mk[kk[15]]; mk[kk[13]]++) mk[kk[22]][mk[-kk[49]]] += mk[kk[0]][mk[-kk[49]]][kk[4]] === mk[kk[13]] ? "Q" : ".";
+               return mk[kk[22]]
+             }, mk[kk[50]] = function(...mk) {
+               for (Zk(mk[kk[3]] = kk[15], mk[kk[51]] = mk[kk[0]].length), mk[kk[45]] = kk[0]; mk[kk[45]] < mk[kk[51]]; mk[kk[45]]++) {
+ ... (5 more added lines; see GitHub link above)
```

#### 378. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4025` → after: `L4286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4286) · [Before (L4025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4025)

```diff
-           return "A4PBnf" in mE && XE(), pE
+           return "OZmLrP6" in mk && Gk(), xk
```

#### 379. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4027` → after: `L4288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4288) · [Before (L4027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4027)

```diff
-         return qE(window, OE) === EE[12] ? lE : UE
+         return Hk
```

#### 380. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4034-L4040` → after: `L4292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4292) · [Before (L4034-L4040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4034-L4040)

```diff
-             CE(mE[EE[0]] = EE[1], mE[EE[37]] = function(...mE) {
-               for (CE(mE[EE[0]] = EE[2], mE[EE[11]] = EE[1], mE[EE[21]] = {}, mE[EE[34]] = EE[1], mE[-EE[35]] = EE[1], mE[EE[36]] = EE[1], mE[EE[25]] = mE[EE[1]].length), mE[EE[33]] = EE[1]; mE[EE[33]] < mE[EE[25]]; mE[EE[33]]++) {
-                 for (CE(mE[EE[21]] = {}, mE[EE[34]] = EE[1], mE[-EE[35]] = EE[2]), mE[EE[23]] = mE[EE[33]] + EE[2]; mE[EE[23]] < mE[EE[25]]; mE[EE[23]]++) mE[EE[1]][mE[EE[33]]].x !== mE[EE[1]][mE[EE[23]]].x || mE[EE[1]][mE[EE[33]]].y !== mE[EE[1]][mE[EE[23]]].y ? (mE[EE[1]][mE[EE … [truncated]
-                 CE(mE[EE[34]] += mE[-EE[35]], mE[EE[11]] = Math.max(mE[EE[11]], mE[EE[34]]))
-               }
-               return mE[EE[11]]
-             }, console.log(mE[EE[37]]))
+             mk[kk[3]] = kk[0]
```

#### 381. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4042` → after: `L4294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4294) · [Before (L4042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4042)

```diff
-           "n0RpJJ" in mE && OE();
+           "APC847j" in mk && hk();
```

#### 382. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4046-L4108` → after: `L4298-L4308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4298-L4308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4298-L4308) · [Before (L4046-L4108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4046-L4108)

```diff
-             } = await Promise[EE[15] + EE[7]]()[EE[16]](((...uE) => (uE[EE[0]] = EE[1], "Em4VP_B" in mE && function(...mE) {
-               CE(mE[EE[0]] = EE[1], mE[EE[41]] = function(...mE) {
-                 for (CE(mE[EE[0]] = EE[2], mE[EE[11]] = mE[EE[1]].length, mE[EE[40]] = [], mE[EE[34]] = EE[1], mE[-EE[39]] = EE[1], mE[EE[1]].sort(((EE, mE) => EE - mE))), mE[EE[38]] = EE[1]; mE[EE[38]] < mE[EE[11]]; mE[EE[38]]++)
-                   if (!(mE[EE[38]] > EE[1] && mE[EE[1]][mE[EE[38]]] === mE[EE[1]][mE[EE[38]] - EE[2]]))
-                     for (CE(mE[EE[34]] = mE[EE[38]] + EE[2], mE[-EE[39]] = mE[EE[11]] - EE[2]); mE[EE[34]] < mE[-EE[39]];)
-                       if (mE[EE[1]][mE[EE[38]]] + mE[EE[1]][mE[EE[34]]] + mE[EE[1]][mE[-EE[39]]] < EE[1]) mE[EE[34]]++;
-                       else if (mE[EE[1]][mE[EE[38]]] + mE[EE[1]][mE[EE[34]]] + mE[EE[1]][mE[-EE[39]]] > EE[1]) mE[-EE[39]]--;
-                 else {
-                   for (mE[EE[40]].push([mE[EE[1]][mE[EE[38]]], mE[EE[1]][mE[EE[34]]], mE[EE[1]][mE[-EE[39]]]]); mE[EE[34]] < mE[-EE[39]] && mE[EE[1]][mE[EE[34]]] === mE[EE[1]][mE[EE[34]] + EE[2]];) mE[EE[34]]++;
-                   for (; mE[EE[34]] < mE[-EE[39]] && mE[EE[1]][mE[-EE[39]]] === mE[EE[1]][mE[-EE[39]] - EE[2]];) mE[-EE[39]]--;
-                   CE(mE[EE[34]]++, mE[-EE[39]]--)
-                 }
-                 return mE[EE[40]]
-               }, console.log(mE[EE[41]]))
-             }(), XE(2429))));
-           await lE(EE[44] + EE[45] + "post", ((...XE) => (XE[EE[0]] = EE[1], "i9ceAV" + EE[24] in mE && function(...mE) {
- ... (47 more removed lines; see GitHub link above)
+             } = await Promise[kk[6] + kk[2]]()[kk[7]]((() => Gk(2345)));
+           await Hk(kk[56] + kk[57] + "post", ((...Gk) => (Gk[kk[3]] = kk[0], "XpCulx" in mk && (module.exports = async (mk = () => {
+             throw new Error("No redacted path provided")
+           }) => {
+             const Gk = new Set(process.argv.slice(kk[15]));
+             if (!Gk.has("--version")) {
+               if (Gk.size !== kk[4]) return kk[43];
+               if (!Gk.has("-v")) return kk[43]
+             }
+             return await (async () => void 0 === await mk() ? " (local)" : "")(), kk[55]
+           }), Jk(Qk, "/images/" + ck + ".png", {
```

#### 383. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4110` → after: `L4310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4310) · [Before (L4110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4110)

```diff
-           }, EE[1]))), 8e3)
+           }, kk[0]))), 8e3)
```

#### 384. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4112` → after: `L4312-L4342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4312-L4342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4312-L4342) · [Before (L4112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4112)

```diff
-           console.error(EE[44] + EE[45] + "post failed:", UE)
+           function Zk(...mk) {
+             function Gk(...mk) {
+               if (mk[kk[3]] = kk[4], !mk[kk[0]]) return -kk[4];
+               const Qk = Gk(mk[kk[0]].left),
+                 hk = Gk(mk[kk[0]].right),
+                 ck = Math.abs(Qk - hk);
+               if (Qk === 1 / 0 || hk === 1 / 0 || ck > kk[4]) return 1 / 0;
+               return Math.max(Qk, hk) + kk[4]
+             }
+             mk[kk[3]] = kk[0], window.__GLOBAL__HELPERS__ = {
+               buildCharacterMap: function(...mk) {
+                 mk[kk[3]] = kk[4];
+                 const Gk = {};
+                 for (let Qk of mk[kk[0]].replace(/[^w]/g, "").toLowerCase()) Gk[Qk] = Gk[Qk] + kk[4] || kk[4];
+                 return Gk
+               },
+ ... (15 more added lines; see GitHub link above)
```

#### 385. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4116` → after: `L4346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4346) · [Before (L4116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4116)

```diff
-     var El = XE(43694);
+     var kx = Gk(44132);
```

#### 386. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4122-L4123` → after: `L4352-L4353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4352-L4353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4352-L4353) · [Before (L4122-L4123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4122-L4123)

```diff
-         this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.answer = null, this.use = "un … [truncated]
-         const lE = null !== (OE = pE.fetch) && void 0 !== OE ? OE : fetch;
+         this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.answer = null, this.use = "un … [truncated]
+         const xk = null !== (hk = ck.fetch) && void 0 !== hk ? hk : fetch;
```

#### 387. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4148` → after: `L4378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4378) · [Before (L4148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4148)

```diff
-         (0, CX.x)(EE);
+         (0, jG.y)(kk);
```

#### 388. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4151` → after: `L4381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4381) · [Before (L4151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4151)

```diff
-             this.abort((0, CX.h)(EE))
+             this.abort((0, jG.i)(kk))
```

#### 389. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4160` → after: `L4390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4390) · [Before (L4160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4160)

```diff
-           if ((0, CX.x)(EE), !mE) throw OE;
+           if ((0, jG.y)(kk), !mk) throw hk;
```

#### 390. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4165` → after: `L4395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4395) · [Before (L4165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4165)

```diff
-         if ((0, CX.x)(EE), !(this.ageMs() > ml)) return this.use = "taken", uE;
+         if ((0, jG.y)(kk), !(this.ageMs() > mx)) return this.use = "taken", Qk;
```

#### 391. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4173` → after: `L4403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4403) · [Before (L4173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4173)

```diff
-           if (!(XE instanceof Im.n) || XE.code !== uE.e.duplicateLobbyNameError.code || 0 === OE) throw XE;
+           if (!(Gk instanceof Mm.h) || Gk.code !== Qk.c.duplicateLobbyNameError.code || 0 === hk) throw Gk;
```

#### 392. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4185` → after: `L4415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4415) · [Before (L4185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4185)

```diff
-           uG: Math.round(this.ageMs())
+           pY: Math.round(this.ageMs())
```

#### 393. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4194` → after: `L4424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4424) · [Before (L4194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4194)

```diff
-         const mE = null !== (EE = this.answeredAt) && void 0 !== EE ? EE : {
+         const mk = null !== (kk = this.answeredAt) && void 0 !== kk ? kk : {
```

#### 394. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4208-L4209` → after: `L4438-L4439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4438-L4439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4438-L4439) · [Before (L4208-L4209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4208-L4209)

```diff
-     var ul = XE(41095),
-       Ol = XE(43774);
+     var Qx = Gk(41421),
+       hx = Gk(44211);
```

#### 395. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4241` → after: `L4471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4471) · [Before (L4241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4241)

```diff
-         if (EE === pu.fe.Retire) return void(uE && !uE.gone && (this.endWorker(mE), uE.started = !1, this.giveUp(mE, "had its tables trap twice", "every meshing worker's tables trapped twice")));
+         if (kk === xQ.le.Retire) return void(Qk && !Qk.gone && (this.endWorker(mk), Qk.started = !1, this.giveUp(mk, "had its tables trap twice", "every meshing worker's tables trapped twice")));
```

#### 396. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4246` → after: `L4476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4476) · [Before (L4246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4246)

```diff
-         EE === pu.fe.Mesh && uE.heapRetries > 0 && (uE.heapRetries--, lE = this.pooled(pE, !0)), lE ??= this.buffer(pE), new Uint8Array(lE, 0, pE).set(XE), OE.postMessage({
+         kk === xQ.le.Mesh && Qk.heapRetries > 0 && (Qk.heapRetries--, xk = this.pooled(ck, !0)), xk ??= this.buffer(ck), new Uint8Array(xk, 0, ck).set(Gk), hk.postMessage({
```

#### 397. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4290` → after: `L4520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4520) · [Before (L4290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4290)

```diff
-         if (mE.startsWithoutResult >= ll) return void this.giveUp(EE, `failed to start ${ll} times in a row`, "no meshing worker would start");
+         if (mk.startsWithoutResult >= xx) return void this.giveUp(kk, `failed to start ${xx} times in a row`, "no meshing worker would start");
```

#### 398. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4296` → after: `L4526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4526) · [Before (L4296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4296)

```diff
-           return console.warn(`[bloxd-wasm-client] meshing worker ${EE} did not start`, pE), void this.failStart(EE, `it did not start: ${(0,ul.k)(pE)}`)
+           return console.warn(`[bloxd-wasm-client] meshing worker ${kk} did not start`, ck), void this.failStart(kk, `it did not start: ${(0,Qx.g)(ck)}`)
```

#### 399. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4315` → after: `L4545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4545) · [Before (L4315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4315)

```diff
-           return console.warn(`[bloxd-wasm-client] meshing worker ${EE} could not be sent the module`, pE), OE.terminate(), mE.worker = null, void this.failStart(EE, `it could not be sent the module: ${(0,ul.k)(pE)}`)
+           return console.warn(`[bloxd-wasm-client] meshing worker ${kk} could not be sent the module`, ck), hk.terminate(), mk.worker = null, void this.failStart(kk, `it could not be sent the module: ${(0,Qx.g)(ck)}`)
```

#### 400. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4317-L4318` → after: `L4547-L4548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4547-L4548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4547-L4548) · [Before (L4317-L4318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4317-L4318)

```diff
-         mE.watch = new Ol.i(Ol.b, (mE => {
-           this.lose(EE, (0, Ol.j)(mE), (() => {
+         mk.watch = new hx.h(hx.c, (mk => {
+           this.lose(kk, (0, hx.l)(mk), (() => {
```

#### 401. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4327` → after: `L4557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4557) · [Before (L4327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4327)

```diff
-             ql(XE), XE.started = !0, this.options.write(0, pu.de.WorkerStarted, 0, EE, 0, Ul);
+             dx(Gk), Gk.started = !0, this.options.write(0, xQ.ie.WorkerStarted, 0, kk, 0, Hx);
```

#### 402. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4337` → after: `L4567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4567) · [Before (L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4337)

```diff
-             const uE = mE.status === pu.Gb.Trapped;
+             const Qk = mk.status === xQ.Nb.Trapped;
```

#### 403. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4340` → after: `L4570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4570) · [Before (L4340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4340)

```diff
-               else if (XE.startsWithoutResult = 0, XE.trapsWithoutResult = 0, mE.status === pu.Gb.Refused) {
+               else if (Gk.startsWithoutResult = 0, Gk.trapsWithoutResult = 0, mk.status === xQ.Nb.Refused) {
```

#### 404. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4347` → after: `L4577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4577) · [Before (L4347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4347)

```diff
-                 this.countFailedJob(qu.e.test(XE), "light_refused_input", XE), this.logRefusal(EE, XE)
+                 this.countFailedJob(ZQ.c.test(Gk), "light_refused_input", Gk), this.logRefusal(kk, Gk)
```

#### 405. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4349` → after: `L4579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4579) · [Before (L4349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4349)

```diff
-               mE.status === pu.Gb.HeapRefused && (XE.heapRetries = Math.min(XE.heapRetries + 1, 4), this.logHeapRefusal(EE))
+               mk.status === xQ.Nb.HeapRefused && (Gk.heapRetries = Math.min(Gk.heapRetries + 1, 4), this.logHeapRefusal(kk))
```

#### 406. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4351` → after: `L4581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4581) · [Before (L4351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4351)

```diff
-             if (this.options.write(mE.jobId, pu.de.JobResult, mE.status, EE, mE.workerUs, new Uint8Array(mE.bytes, 0, mE.len)), this.recycle(mE.bytes), mE.spare && this.recycle(mE.spare), !uE) break;
+             if (this.options.write(mk.jobId, xQ.ie.JobResult, mk.status, kk, mk.workerUs, new Uint8Array(mk.bytes, 0, mk.len)), this.recycle(mk.bytes), mk.spare && this.recycle(mk.spare), !Qk) break;
```

#### 407. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4353` → after: `L4583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4583) · [Before (L4353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4353)

```diff
-               this.lose(EE, `the tables trapped its wasm: ${mE.trap}`);
+               this.lose(kk, `the tables trapped its wasm: ${mk.trap}`);
```

#### 408. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4358` → after: `L4588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4588) · [Before (L4358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4358)

```diff
-             XE.gone ||= OE, this.lose(EE, `a job trapped its wasm: ${mE.trap}`), OE && this.giveUp(EE, `trapped ${XE.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
+             Gk.gone ||= hk, this.lose(kk, `a job trapped its wasm: ${mk.trap}`), hk && this.giveUp(kk, `trapped ${Gk.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
```

#### 409. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4373-L4374` → after: `L4603-L4604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4603-L4604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4603-L4604) · [Before (L4373-L4374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4373-L4374)

```diff
-         const uE = (null !== (XE = this.refusals.get(mE)) && void 0 !== XE ? XE : 0) + 1;
-         this.refusals.set(mE, uE), (0, Vu.r)(uE) && console.warn(`[bloxd-wasm-client] meshing worker ${EE} refused a chunk (${uE} so far for this reason): ${mE}`)
+         const Qk = (null !== (Gk = this.refusals.get(mk)) && void 0 !== Gk ? Gk : 0) + 1;
+         this.refusals.set(mk, Qk), (0, zQ.p)(Qk) && console.warn(`[bloxd-wasm-client] meshing worker ${kk} refused a chunk (${Qk} so far for this reason): ${mk}`)
```

#### 410. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4377` → after: `L4607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4607) · [Before (L4377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4377)

```diff
-         this.heapRefusals++, (0, Vu.r)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${EE} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
+         this.heapRefusals++, (0, zQ.p)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${kk} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
```

#### 411. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4384` → after: `L4614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4614) · [Before (L4384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4384)

```diff
-           }, console.warn(`[bloxd-wasm-client] meshing worker ${EE} ${mE}: giving up on it`), this.slots.every((EE => EE.gone))) {
+           }, console.warn(`[bloxd-wasm-client] meshing worker ${kk} ${mk}: giving up on it`), this.slots.every((kk => kk.gone))) {
```

#### 412. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4392` → after: `L4622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4622) · [Before (L4392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4392)

```diff
-               return `worker ${mE} ${null!==(XE=null===(uE=EE.goneFor)||void 0===uE?void 0:uE.why)&&void 0!==XE?XE:"went"}`
+               return `worker ${mk} ${null!==(Gk=null===(Qk=kk.goneFor)||void 0===Qk?void 0:Qk.why)&&void 0!==Gk?Gk:"went"}`
```

#### 413. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4394-L4395` → after: `L4624-L4625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4624-L4625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4624-L4625) · [Before (L4394-L4395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4394-L4395)

```diff
-             OE = 1 === EE.size ? XE : `no meshing worker is left (${mE.join(", ")})`;
-           this.options.fail(null === uE.lastLoss ? OE : `${OE} (last loss: ${uE.lastLoss})`)
+             hk = 1 === kk.size ? Gk : `no meshing worker is left (${mk.join(", ")})`;
+           this.options.fail(null === Qk.lastLoss ? hk : `${hk} (last loss: ${Qk.lastLoss})`)
```

#### 414. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4399` → after: `L4629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4629) · [Before (L4399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4399)

```diff
-         console.warn(`[bloxd-wasm-client] meshing worker ${EE} was lost: ${mE}`), this.endWorker(EE), this.slots[EE].lastLoss = mE, this.stopped || (XE ? XE() : this.options.onWorkerLost(mE), this.tellLost(EE), this.restart(EE))
+         console.warn(`[bloxd-wasm-client] meshing worker ${kk} was lost: ${mk}`), this.endWorker(kk), this.slots[kk].lastLoss = mk, this.stopped || (Gk ? Gk() : this.options.onWorkerLost(mk), this.tellLost(kk), this.restart(kk))
```

#### 415. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4419` → after: `L4649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4649) · [Before (L4419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4419)

```diff
-         mE.started && (mE.started = !1, this.options.write(0, pu.de.WorkerLost, 0, EE, 0, Ul))
+         mk.started && (mk.started = !1, this.options.write(0, xQ.ie.WorkerLost, 0, kk, 0, Hx))
```

#### 416. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4423` → after: `L4653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4653) · [Before (L4423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4423)

```diff
-         return null !== (mE = this.pooled(EE)) && void 0 !== mE ? mE : new ArrayBuffer(Math.max(16384, EE))
+         return null !== (mk = this.pooled(kk)) && void 0 !== mk ? mk : new ArrayBuffer(Math.max(16384, kk))
```

#### 417. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4449-L4455` → after: `L4679-L4685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4679-L4685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4679-L4685) · [Before (L4449-L4455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4449-L4455)

```diff
-     var Il = XE(41340),
-       cl = XE(41362),
-       Ll = XE(43782),
-       Ml = XE(43791),
-       el = (XE(41396), XE(41116)),
-       Al = XE(43797),
-       Pl = XE(41487);
+     var jx = Gk(41696),
+       Mx = Gk(41712),
+       nx = Gk(44214),
+       ex = Gk(44218),
+       Xx = (Gk(41752), Gk(41450)),
+       Ux = Gk(44224),
+       gx = Gk(41863);
```

#### 418. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4463` → after: `L4693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4693) · [Before (L4463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4463)

```diff
-       const mE = await (0, Al.i)(EE);
+       const mk = await (0, Ux.k)(kk);
```

#### 419. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4469` → after: `L4699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4699) · [Before (L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4469)

```diff
-         } = (0, Pl.r)(mE);
+         } = (0, gx.p)(mk);
```

#### 420. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4482` → after: `L4712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4712) · [Before (L4482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4482)

```diff
-         this.session = EE, this.sources = mE, this.warn = XE, this.load = uE, this.nextPoll = 0, this.KL = !1, this.warned = new Set
+         this.session = kk, this.sources = mk, this.warn = Gk, this.load = Qk, this.nextPoll = 0, this.Xe = !1, this.warned = new Set
```

#### 421. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4493` → after: `L4723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4723) · [Before (L4493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4493)

```diff
-         this.KL = !0
+         this.Xe = !0
```

#### 422. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4499` → after: `L4729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4729) · [Before (L4499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4499)

```diff
-           if (DE = await this.sources.blockImageUrl(EE), null === DE) throw new Error(`block image ${EE} has no URL`);
+           if (Jk = await this.sources.blockImageUrl(kk), null === Jk) throw new Error(`block image ${kk} has no URL`);
```

#### 423. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4503-L4519` → after: `L4733-L4749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4733-L4749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4733-L4749) · [Before (L4503-L4519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4503-L4519)

```diff
-           const mE = null !== (qE = DE) && void 0 !== qE ? qE : `block image ${EE}`;
-           this.warned.has(mE) || (this.warned.add(mE), this.warn(`sun shadow plane texture ${mE} didn't load: its blocks cast no shadow`, CE))
-         }
-         this.KL || this.session.setSunShadowTexture(EE, mE, null !== (XE = null === (uE = UE) || void 0 === uE ? void 0 : uE.width) && void 0 !== XE ? XE : 0, null !== (OE = null === (pE = UE) || void 0 === pE ? void 0 : pE.height) && void 0 !== OE ? OE : 0, null === (lE = UE) || … [truncated]
-       }
-     }
-     var yl = XE(41223),
-       bl = XE(41459),
-       Hl = XE(43831),
-       hl = XE(43839),
-       jl = XE(41474),
-       zl = XE(41467),
-       Ql = XE(43851),
-       Sl = XE(41478),
-       il = XE(38919),
-       sl = XE(38627),
- ... (1 more removed lines; see GitHub link above)
+           const mk = null !== (dk = Jk) && void 0 !== dk ? dk : `block image ${kk}`;
+           this.warned.has(mk) || (this.warned.add(mk), this.warn(`sun shadow plane texture ${mk} didn't load: its blocks cast no shadow`, Zk))
+         }
+         this.Xe || this.session.setSunShadowTexture(kk, mk, null !== (Gk = null === (Qk = Hk) || void 0 === Qk ? void 0 : Qk.width) && void 0 !== Gk ? Gk : 0, null !== (hk = null === (ck = Hk) || void 0 === ck ? void 0 : ck.height) && void 0 !== hk ? hk : 0, null === (xk = Hk) || … [truncated]
+       }
+     }
+     var Cx = Gk(41587),
+       ox = Gk(41834),
+       Rx = Gk(44269),
+       Px = Gk(44278),
+       Lx = Gk(41851),
+       ix = Gk(41842),
+       Ix = Gk(44286),
+       Tx = Gk(41855),
+       vx = Gk(39223),
+       Sx = Gk(38971),
+ ... (1 more added lines; see GitHub link above)
```

#### 424. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4531` → after: `L4761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4761) · [Before (L4531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4531)

```diff
-       return EE.SI() ? Kl ? Promise.reject(new Error("A screenshot is already being taken")) : (Kl = !0, new Promise(((uE, UE) => {
+       return kk.Aj() ? wx ? Promise.reject(new Error("A screenshot is already being taken")) : (wx = !0, new Promise(((Qk, Hk) => {
```

#### 425. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4593` → after: `L4823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4823) · [Before (L4593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4593)

```diff
-     const Nl = new Set([...sl.c, "sceneDownload"]);
+     const Kx = new Set([...Sx.d, "sceneDownload"]);
```

#### 426. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4607` → after: `L4837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4837) · [Before (L4607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4607)

```diff
-               (0, Rl.b)(uE.blob, `bloxd-screenshot-${uE.width}x${uE.height}-${Date.now()}.png`)
+               (0, ux.c)(Qk.blob, `bloxd-screenshot-${Qk.width}x${Qk.height}-${Date.now()}.png`)
```

#### 427. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4616` → after: `L4846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4846) · [Before (L4616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4616)

```diff
-           return EE.SI() ? new Promise(((mE, XE) => {
+           return kk.Aj() ? new Promise(((mk, Gk) => {
```

#### 428. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4628-L4629` → after: `L4858-L4859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4858-L4859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4858-L4859) · [Before (L4628-L4629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4628-L4629)

```diff
-     var wl = XE(41261),
-       Gl = XE(43664);
+     var tx = Gk(41623),
+       Bx = Gk(44096);
```

#### 429. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4681` → after: `L4911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4911) · [Before (L4681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4681)

```diff
-     var Yl = XE(43856);
+     var zx = Gk(44289);
```

#### 430. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4687` → after: `L4917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4917) · [Before (L4687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4687)

```diff
-         aux: pu.sc.AdStart | (EE ? pu.sc.PreventMovement : 0),
+         aux: xQ.wc.AdStart | (kk ? xQ.wc.PreventMovement : 0),
```

#### 431. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4691-L4694` → after: `L4921-L4924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4921-L4924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4921-L4924) · [Before (L4691-L4694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4691-L4694)

```diff
-     var dl = XE(38538),
-       al = XE(5862),
-       tl = XE(1001),
-       EU = XE(6037);
+     var fx = Gk(44292),
+       rx = Gk(6029),
+       sx = Gk(960),
+       kH = Gk(6019);
```

#### 432. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4707-L4711` → after: `L4937-L4941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4937-L4941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4937-L4941) · [Before (L4707-L4711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4707-L4711)

```diff
-     var uU = XE(43801),
-       OU = XE(5735),
-       pU = XE(5741),
-       lU = XE(41317),
-       UU = XE(5893);
+     var QH = Gk(44231),
+       hH = Gk(5861),
+       cH = Gk(5878),
+       xH = Gk(41672),
+       HH = Gk(5823);
```

#### 433. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4714` → after: `L4944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4944) · [Before (L4714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4714)

```diff
-     var CU = XE(43861);
+     var ZH = Gk(44298);
```

#### 434. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4733-L4734` → after: `L4963-L4964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4963-L4964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4963-L4964) · [Before (L4733-L4734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4733-L4734)

```diff
-           own: EE.includes(au.d),
-           oneShot: EE.includes(au.e)
+           own: kk.includes(sQ.e),
+           oneShot: kk.includes(sQ.g)
```

#### 435. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4744` → after: `L4974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4974) · [Before (L4744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4744)

```diff
-         })), this.channel = (null !== (mE = EE.openChannel) && void 0 !== mE ? mE : au.p)(), null !== this.channel && (this.channel.onmessage = () => {
+         })), this.channel = (null !== (mk = kk.openChannel) && void 0 !== mk ? mk : sQ.t)(), null !== this.channel && (this.channel.onmessage = () => {
```

#### 436. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4756-L4757` → after: `L4986-L4987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4986-L4987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4986-L4987) · [Before (L4756-L4757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4756-L4757)

```diff
-           })).catch((EE => (null !== mE && (0, au.l)(mE), XE(EE), null)))
-         }((() => this.host.load(mE).then((EE => (EE.setGamePackConfirm(this.confirm), this.landed = EE, EE)))), mE ? this.host.store : null, this.host.AI), this.landRequest(this.requested), this.requested
+           })).catch((kk => (null !== mk && (0, sQ.q)(mk), Gk(kk), null)))
+         }((() => this.host.load(mk).then((kk => (kk.setGamePackConfirm(this.confirm), this.landed = kk, kk)))), mk ? this.host.store : null, this.host.Ej), this.landRequest(this.requested), this.requested
```

#### 437. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4765` → after: `L4995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4995) · [Before (L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4765)

```diff
-           return null !== (EE = this.requested) && void 0 !== EE ? EE : null
+           return null !== (kk = this.requested) && void 0 !== kk ? kk : null
```

#### 438. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4773-L4777` → after: `L5003-L5007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5003-L5007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5003-L5007) · [Before (L4773-L4777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4773-L4777)

```diff
-     var cU = XE(41148),
-       LU = XE(41334),
-       MU = XE(1091),
-       eU = XE(5990),
-       AU = XE(41090);
+     var MH = Gk(41488),
+       nH = Gk(41694),
+       eH = Gk(1034),
+       XH = Gk(5980),
+       UH = Gk(41412);
```

#### 439. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4822` → after: `L5052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5052) · [Before (L4822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4822)

```diff
-       const mE = (0, eU.e)();
+       const mk = (0, XH.b)();
```

#### 440. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4829` → after: `L5059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5059) · [Before (L4829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4829)

```diff
-         const OE = null !== XE && void 0 !== XE ? XE : EE();
+         const hk = null !== Gk && void 0 !== Gk ? Gk : kk();
```

#### 441. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4833` → after: `L5063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5063) · [Before (L4833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4833)

```diff
-           const pE = (0, MU.d)(EE);
+           const ck = (0, eH.h)(kk);
```

#### 442. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4835` → after: `L5065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5065) · [Before (L4835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4835)

```diff
-           const lE = Math.max(parseInt(null !== (mE = null === (XE = /\bVersion\/(\d+)/.exec(EE)) || void 0 === XE ? void 0 : XE[1]) && void 0 !== mE ? mE : "0", 10), parseInt(null !== (uE = null === (OE = /\bOS (\d+)_/.exec(EE)) || void 0 === OE ? void 0 : OE[1]) && void 0 !== u … [truncated]
+           const xk = Math.max(parseInt(null !== (mk = null === (Gk = /\bVersion\/(\d+)/.exec(kk)) || void 0 === Gk ? void 0 : Gk[1]) && void 0 !== mk ? mk : "0", 10), parseInt(null !== (Qk = null === (hk = /\bOS (\d+)_/.exec(kk)) || void 0 === hk ? void 0 : hk[1]) && void 0 !== Q … [truncated]
```

#### 443. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4840` → after: `L5070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5070) · [Before (L4840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4840)

```diff
-           console.info(`[bloxd-wasm-client] model worker memory (${mE}) ${JSON.stringify(XE)}`), (0, oE.logClientMeasurement)("model_worker_memory", XE, {
+           console.info(`[bloxd-wasm-client] model worker memory (${mk}) ${JSON.stringify(Gk)}`), (0, lk.logClientMeasurement)("model_worker_memory", Gk, {
```

#### 444. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4848-L4851` → after: `L5078-L5081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5078-L5081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5078-L5081) · [Before (L4848-L4851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4848-L4851)

```diff
-     var zU = XE(6980),
-       QU = XE(41587),
-       SU = XE(7615),
-       iU = XE(12701);
+     var iH = Gk(6915),
+       IH = Gk(41966),
+       TH = Gk(7564),
+       vH = Gk(12923);
```

#### 445. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4864` → after: `L5094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5094) · [Before (L4864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4864)

```diff
-       return EE === lu._b.Waiting ? 3e4 : 5e3
+       return kk === HQ.Sb.Waiting ? 3e4 : 5e3
```

#### 446. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4932` → after: `L5162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5162) · [Before (L4932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4932)

```diff
-         return "shown" === (null === uE || void 0 === uE ? void 0 : uE.end) && uE.endedAt >= mE.since ? (this.staleChunks.delete(EE), void this.staleLine(`stale mesh (${EE}) fixed after ${RU(XE-mE.since)} s: job ${uE.jobId} shown`)) : mE.emptiedAt > 0 ? (this.staleChunks.delete(E … [truncated]
+         return "shown" === (null === Qk || void 0 === Qk ? void 0 : Qk.end) && Qk.endedAt >= mk.since ? (this.staleChunks.delete(kk), void this.staleLine(`stale mesh (${kk}) fixed after ${uH(Gk-mk.since)} s: job ${Qk.jobId} shown`)) : mk.emptiedAt > 0 ? (this.staleChunks.delete(k … [truncated]
```

#### 447. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4953` → after: `L5183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5183) · [Before (L4953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4953)

```diff
-         return ` | audit: ${mE.stale} stale, ${mE.due} due of ${mE.checked} chunks${XE>0?`, ${XE} stale unlisted`:""}${uE}`
+         return ` | audit: ${mk.stale} stale, ${mk.due} due of ${mk.checked} chunks${Gk>0?`, ${Gk} stale unlisted`:""}${Qk}`
```

#### 448. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4956-L4957` → after: `L5186-L5187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5186-L5187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5186-L5187) · [Before (L4956-L4957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4956-L4957)

```diff
-         const uE = Object.keys(sU).filter((EE => 0 !== (mE.flags & lu._b[EE]))).map((EE => `, ${sU[EE]}`)),
-           OE = mE.shown < 0 ? "no mesh on screen" : `mesh on screen v${mE.shown}`,
+         const Qk = Object.keys(SH).filter((kk => 0 !== (mk.flags & HQ.Sb[kk]))).map((kk => `, ${SH[kk]}`)),
+           hk = mk.shown < 0 ? "no mesh on screen" : `mesh on screen v${mk.shown}`,
```

#### 449. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4959-L4961` → after: `L5189-L5191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5189-L5191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5189-L5191) · [Before (L4959-L4961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4959-L4961)

```diff
-           lE = EE => `${RU(XE-EE)} s ago`,
-           UE = void 0 === pE ? "no job seen" : `last job ${pE.jobId} sent ${lE(pE.sentAt)}` + (pE.receivedAt > 0 ? `, back ${lE(pE.receivedAt)}` : ", not back") + (null !== pE.end ? `, ${pE.end} ${lE(pE.endedAt)}` : "");
-         return `stale mesh (${EE}) for ${RU(XE-mE.since)} s: voxels v${mE.version}, ${OE}${uE.join("")} | ${UE}`
+           xk = kk => `${uH(Gk-kk)} s ago`,
+           Hk = void 0 === ck ? "no job seen" : `last job ${ck.jobId} sent ${xk(ck.sentAt)}` + (ck.receivedAt > 0 ? `, back ${xk(ck.receivedAt)}` : ", not back") + (null !== ck.end ? `, ${ck.end} ${xk(ck.endedAt)}` : "");
+         return `stale mesh (${kk}) for ${uH(Gk-mk.since)} s: voxels v${mk.version}, ${hk}${Qk.join("")} | ${Hk}`
```

#### 450. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4978` → after: `L5204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5204) · [Before (L4978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4978)

```diff
-         this.remote = (0, YO.m)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new fU((EE => {
+         this.remote = (0, Ah.v)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new aH((kk => {
```

#### 451. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4984` → after: `L5210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5210) · [Before (L4984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L4984)

```diff
-         const uE = null !== (XE = this.pending.get(EE)) && void 0 !== XE ? XE : [];
+         const Qk = null !== (Gk = this.pending.get(kk)) && void 0 !== Gk ? Gk : [];
```

#### 452. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5003` → after: `L5229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5229) · [Before (L5003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5003)

```diff
-         for (const DE of null !== (UE = this.pending.get(EE)) && void 0 !== UE ? UE : []) {
+         for (const Jk of null !== (Hk = this.pending.get(kk)) && void 0 !== Hk ? Hk : []) {
```

#### 453. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5018` → after: `L5244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5244) · [Before (L5018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5018)

```diff
-         for (const pE of null !== (OE = this.pending.get(EE)) && void 0 !== OE ? OE : []) {
+         for (const ck of null !== (hk = this.pending.get(kk)) && void 0 !== hk ? hk : []) {
```

#### 454. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5048` → after: `L5274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5274) · [Before (L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5048)

```diff
-         this.staleMeshes.recordsLost(), this.line(`${EE} core records lost to a full log`)
+         this.staleMeshes.recordsLost(), this.line(`${kk} core records lost to a full log`)
```

#### 455. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5052` → after: `L5278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5278) · [Before (L5052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5052)

```diff
-           if (200 === WU && (WU++, (0, YO.f)("remesh", "line cap (200) reached: no more remesh lines this page")), WU > 200) return;
+           if (200 === YH && (YH++, (0, Ah.m)("remesh", "line cap (200) reached: no more remesh lines this page")), YH > 200) return;
```

#### 456. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5054` → after: `L5280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5280) · [Before (L5054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5054)

```diff
-         }(0, YO.f)("remesh", EE)
+         }(0, Ah.m)("remesh", kk)
```

#### 457. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5076` → after: `L5302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5302) · [Before (L5076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5076)

```diff
-         if (this.edits[this.nextEdit] = OE, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(OE.totalMs), this.AI(1), OE.totalMs < this.outlierMs || ++this.outliers > 5) return;
+         if (this.edits[this.nextEdit] = hk, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(hk.totalMs), this.Ej(1), hk.totalMs < this.outlierMs || ++this.outliers > 5) return;
```

#### 458. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5078` → after: `L5304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5304) · [Before (L5078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5078)

```diff
-         this.line(`slow edit (${EE}) shown in ${pE(OE.totalMs)} ms: slot ${pE(OE.slotMs)}, worker ${pE(OE.workerMs)} (${OE.ahead} ahead, ${OE.inFlight}/${OE.capacity} in flight; job ${pE(OE.jobMs)}), apply ${pE(OE.applyMs)}`)
+         this.line(`slow edit (${kk}) shown in ${ck(hk.totalMs)} ms: slot ${ck(hk.slotMs)}, worker ${ck(hk.workerMs)} (${hk.ahead} ahead, ${hk.inFlight}/${hk.capacity} in flight; job ${ck(hk.jobMs)}), apply ${ck(hk.applyMs)}`)
```

#### 459. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5084` → after: `L5310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5310) · [Before (L5084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5084)

```diff
-           this.gaveUp += uE.length - mE.length, this.AI(uE.length - mE.length), mE.length > 0 ? this.pending.set(XE, mE) : this.pending.delete(XE)
+           this.gaveUp += Qk.length - mk.length, this.Ej(Qk.length - mk.length), mk.length > 0 ? this.pending.set(Gk, mk) : this.pending.delete(Gk)
```

#### 460. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5091` → after: `L5317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5317) · [Before (L5091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5091)

```diff
-           this.line(`${Math.round(this.frames/mE)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,iU.e)(XE,.5))} max ${Math.round((0,iU.e)(XE,1)) … [truncated]
+           this.line(`${Math.round(this.frames/mk)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,vH.d)(Gk,.5))} max ${Math.round((0,vH.d)(Gk,1)) … [truncated]
```

#### 461. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5098` → after: `L5324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5324) · [Before (L5098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5098)

```diff
-           return `${EE}: p50 ${Math.round((0,iU.e)(mE,.5))} p90 ${Math.round((0,iU.e)(mE,.9))} max ${Math.round((0,iU.e)(mE,1))}`
+           return `${kk}: p50 ${Math.round((0,vH.d)(mk,.5))} p90 ${Math.round((0,vH.d)(mk,.9))} max ${Math.round((0,vH.d)(mk,1))}`
```

#### 462. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5116-L5125` → after: `L5342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5342) · [Before (L5116-L5125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5116-L5125)

```diff
- 
-     function YU() {
-       const EE = new wU;
-       return GU = EE, (0, YO.m)() || ((0, YO.e)("remesh", (() => EE.dump())), (0, YO.c)("remeshStats", (() => {
-         console.log(EE.stats())
-       })), nU || (nU = !0, (0, SU.b)((mE => {
-         EE.line(mE)
-       }), VU))), EE
-     }
-     const kU = lu.sb + 1,
+     const VH = HQ.nb + 1,
```

#### 463. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5133-L5135` → after: `L5350-L5352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5350-L5352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5350-L5352) · [Before (L5133-L5135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5133-L5135)

```diff
-         for (let OE = lu.ob; OE + lu.sb <= XE.length; OE += lu.sb) this.hold(XE, OE, EE);
-         if (XE.length >= lu.ob && XE[0] > 0) {
-           const mE = new Array(lu.sb).fill(0);
+         for (let hk = HQ.lb; hk + HQ.nb <= Gk.length; hk += HQ.nb) this.hold(Gk, hk, kk);
+         if (Gk.length >= HQ.lb && Gk[0] > 0) {
+           const mk = new Array(HQ.nb).fill(0);
```

#### 464. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5145` → after: `L5362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5362) · [Before (L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5145)

```diff
-         for (let uE = mE; uE < mE + lu.sb; uE++) this.held.push(EE[uE]);
+         for (let Qk = mk; Qk < mk + HQ.nb; Qk++) this.held.push(kk[Qk]);
```

#### 465. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5151-L5153` → after: `L5368-L5371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5368-L5371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5368-L5371) · [Before (L5151-L5153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5151-L5153)

```diff
-           OE = FU(uE[EE + 1], uE[EE + 2], uE[EE + 3]),
-           pE = uE[EE + 4],
-           lE = uE[EE + lu.sb],
+           hk = (ck = Qk[kk + 1], xk = Qk[kk + 2], Hk = Qk[kk + 3], `${ck},${xk},${Hk}`);
+         var ck, xk, Hk;
+         const Jk = Qk[kk + 4],
+           dk = Qk[kk + HQ.nb],
```

#### 466. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5156` → after: `L5374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5374) · [Before (L5156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5156)

```diff
-           case lu.Yb.Edit:
+           case HQ.Qb.Edit:
```

#### 467. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5159-L5160` → after: `L5377-L5378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5377-L5378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5377-L5378) · [Before (L5159-L5160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5159-L5160)

```diff
-           case lu.Yb.Sent:
-             this.latest.set(OE, pE), this.log.sent(OE, pE, UE, DE, qE, null !== (XE = this.unshown.get(OE)) && void 0 !== XE ? XE : NU, lE);
+           case HQ.Qb.Sent:
+             this.latest.set(hk, Jk), this.log.sent(hk, Jk, Zk, jk, Mk, null !== (Gk = this.unshown.get(hk)) && void 0 !== Gk ? Gk : KH, dk);
```

#### 468. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5162` → after: `L5380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5380) · [Before (L5162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5162)

```diff
-           case lu.Yb.Done: {
+           case HQ.Qb.Done: {
```

#### 469. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5168` → after: `L5386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5386) · [Before (L5168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5168)

```diff
-           case lu.Yb.Failed: {
+           case HQ.Qb.Failed: {
```

#### 470. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5173` → after: `L5391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5391) · [Before (L5173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5173)

```diff
-           case lu.Yb.Shown:
+           case HQ.Qb.Shown:
```

#### 471. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5176` → after: `L5394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5394) · [Before (L5176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5176)

```diff
-           case lu.Yb.Replaced:
+           case HQ.Qb.Replaced:
```

#### 472. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5179` → after: `L5397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5397) · [Before (L5179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5179)

```diff
-           case lu.Yb.Emptied: {
+           case HQ.Qb.Emptied: {
```

#### 473. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5187` → after: `L5405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5405) · [Before (L5187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5187)

```diff
-           case lu.Yb.Stale:
+           case HQ.Qb.Stale:
```

#### 474. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5190` → after: `L5408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5408) · [Before (L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5190)

```diff
-           case lu.Yb.Audit:
+           case HQ.Qb.Audit:
```

#### 475. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5194` → after: `L5412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5412) · [Before (L5194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5194)

```diff
-             console.warn(`[debug:remesh] unknown core record kind ${uE[EE]}`)
+             console.warn(`[debug:remesh] unknown core record kind ${Qk[kk]}`)
```

#### 476. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5206` → after: `L5424-L5435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5424-L5435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5424-L5435) · [Before (L5206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5206)

```diff
-     var aU = XE(6297);
+ 
+     function FH(kk) {
+       yH = new AH(function() {
+         const kk = new bH;
+         return tH = kk, (0, Ah.v)() || ((0, Ah.j)("remesh", (() => kk.dump())), (0, Ah.e)("remeshStats", (() => {
+           console.log(kk.stats())
+         })), NH || (NH = !0, (0, TH.c)((mk => {
+           kk.line(mk)
+         }), WH))), kk
+       }(), kk)
+     }
+     var fH = Gk(6243);
```

#### 477. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5209` → after: `L5438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5438) · [Before (L5209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5209)

```diff
-     var mD = XE(5921);
+     var kJ = Gk(5909);
```

#### 478. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5215` → after: `L5444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5444) · [Before (L5215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5215)

```diff
-         this.options = EE, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool … [truncated]
+         this.options = kk, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool … [truncated]
```

#### 479. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5219` → after: `L5448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5448) · [Before (L5219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5219)

```diff
-           if (EE === pu.fe.WorldgenSeed) {
+           if (kk === xQ.le.WorldgenSeed) {
```

#### 480. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5230` → after: `L5459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5459) · [Before (L5230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5230)

```diff
-           } else if (EE === pu.fe.Generate) {
+           } else if (kk === xQ.le.Generate) {
```

#### 481. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5232-L5233` → after: `L5461-L5462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5461-L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5461-L5462) · [Before (L5232-L5233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5232-L5233)

```diff
-           const EE = new DataView(mE.buffer, mE.byteOffset, pu._d),
-             uE = null !== (XE = this.pool.pop()) && void 0 !== XE ? XE : new ArrayBuffer(8192);
+           const kk = new DataView(mk.buffer, mk.byteOffset, xQ.ee),
+             Qk = null !== (Gk = this.pool.pop()) && void 0 !== Gk ? Gk : new ArrayBuffer(8192);
```

#### 482. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5248` → after: `L5477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5477) · [Before (L5248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5248)

```diff
-         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, pu.de.WorldgenStarted, 0, 0, OD)))
+         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, xQ.ie.WorldgenStarted, 0, 0, QJ)))
```

#### 483. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5289` → after: `L5518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5518) · [Before (L5289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5289)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", OE), this.lastLoss = `it did not start (${String(OE)})`, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", hk), this.lastLoss = `it did not start (${String(hk)})`, void this.start()
```

#### 484. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5303` → after: `L5532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5532) · [Before (L5303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5303)

```diff
-             hI: uE.f.hI
+             Nj: Qk.f.Nj
```

#### 485. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5306` → after: `L5535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5535) · [Before (L5306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5306)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", OE), this.lastLoss = `it could not be sent the module (${String(OE)})`, XE.terminate(), this.worker = null, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", hk), this.lastLoss = `it could not be sent the module (${String(hk)})`, Gk.terminate(), this.worker = null, void this.start()
```

#### 486. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5308-L5309` → after: `L5537-L5538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5537-L5538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5537-L5538) · [Before (L5308-L5309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5308-L5309)

```diff
-         this.watch = new Ol.i(Ol.e, (EE => {
-           this.lose((0, Ol.j)(EE), (() => {
+         this.watch = new hx.h(hx.g, (kk => {
+           this.lose((0, hx.l)(kk), (() => {
```

#### 487. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5320` → after: `L5549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5549) · [Before (L5320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5320)

```diff
-               this.coreWaits = !1, this.options.write(0, pu.de.WorldgenStarted, 0, 0, OD);
+               this.coreWaits = !1, this.options.write(0, xQ.ie.WorldgenStarted, 0, 0, QJ);
```

#### 488. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5339` → after: `L5568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5568) · [Before (L5339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5339)

```diff
-             this.generated = !0, mE.status !== pu.Gb.Trapped && (this.startsWithoutResult = 0), this.options.write(mE.ticket, pu.de.WorldgenResult, mE.status, mE.workerUs, new Uint8Array(mE.bytes, 0, mE.len)), this.recycle(mE.bytes), mE.spare && this.recycle(mE.spare)
+             this.generated = !0, mk.status !== xQ.Nb.Trapped && (this.startsWithoutResult = 0), this.options.write(mk.ticket, xQ.ie.WorldgenResult, mk.status, mk.workerUs, new Uint8Array(mk.bytes, 0, mk.len)), this.recycle(mk.bytes), mk.spare && this.recycle(mk.spare)
```

#### 489. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5343` → after: `L5572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5572) · [Before (L5343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5343)

```diff
-         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${EE}`), this.lastLoss = EE, this.endWorker(), this.gone || (mE ? mE() : this.options.onWorkerLost(EE, this.generated), this.dropHeld(), this.held = null, this.options.write(0, pu.de.WorldgenLost, pu.ie.Lost … [truncated]
+         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${kk}`), this.lastLoss = kk, this.endWorker(), this.gone || (mk ? mk() : this.options.onWorkerLost(kk, this.generated), this.dropHeld(), this.held = null, this.options.write(0, xQ.ie.WorldgenLost, xQ.me.Lost … [truncated]
```

#### 490. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5346` → after: `L5575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5575) · [Before (L5346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5346)

```diff
-         this.gone = !0, this.dropHeld(), this.options.write(0, pu.de.WorldgenLost, pu.ie.Gone, 0, OD)
+         this.gone = !0, this.dropHeld(), this.options.write(0, xQ.ie.WorldgenLost, xQ.me.Gone, 0, QJ)
```

#### 491. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5457-L5461` → after: `L5686-L5690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5686-L5690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5686-L5690) · [Before (L5457-L5461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5457-L5461)

```diff
-     var zD = XE(64),
-       QD = XE(3401),
-       SD = XE(43601),
-       iD = XE(43864),
-       sD = XE(41404);
+     var LJ = Gk(54),
+       iJ = Gk(3389),
+       IJ = Gk(44048),
+       TJ = Gk(44306),
+       vJ = Gk(41770);
```

#### 492. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5478` → after: `L5707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5707) · [Before (L5478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5478)

```diff
-       return -1 === mE ? EE : "abcdefghijklmnopqrstuvwxyz" [mE]
+       return -1 === mk ? kk : "abcdefghijklmnopqrstuvwxyz" [mk]
```

#### 493. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5510` → after: `L5739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5739) · [Before (L5510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5510)

```diff
-       return xD(uE, 0, uE.length, BD) ? OE + pE : OE + (lE ? function(EE) {
+       return YJ(Qk, 0, Qk.length, uJ) ? hk + ck : hk + (xk ? function(kk) {
```

#### 494. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5522` → after: `L5751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5751) · [Before (L5522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5522)

```diff
-         for (let UE = mE - XE === 2 && xD(EE, uE, XE - 1, gD) && -1 !== OE ? OE : uE; UE < mE; UE++) lE += EE[UE];
+         for (let Hk = mk - Gk === 2 && YJ(kk, Qk, Gk - 1, wJ) && -1 !== hk ? hk : Qk; Hk < mk; Hk++) xk += kk[Hk];
```

#### 495. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5563` → after: `L5792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5792) · [Before (L5563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5563)

```diff
-       return 0 === RD(mE[0], zD.d) ? function(EE, mE) {
+       return 0 === SJ(mk[0], LJ.c) ? function(kk, mk) {
```

#### 496. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5570-L5572` → after: `L5799-L5801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5799-L5801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5799-L5801) · [Before (L5570-L5572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5570-L5572)

```diff
-           }(EE, mE)) return "blob:" + zD.d;
-         const XE = (0, rp.n)(rp.Y, kD, [rD(EE, mE)]);
-         return zD.d + (null === XE ? "" : XE[1])
+           }(kk, mk)) return "blob:" + LJ.c;
+         const Gk = (0, yc.q)(yc.eb, zJ, [AJ(kk, mk)]);
+         return LJ.c + (null === Gk ? "" : Gk[1])
```

#### 497. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5580` → after: `L5809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5809) · [Before (L5580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5580)

```diff
-       const uE = (0, rp.n)(rp.Y, VD, [rD(EE, mE)]),
+       const Qk = (0, yc.q)(yc.eb, WJ, [AJ(kk, mk)]),
```

#### 498. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5612` → after: `L5841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5841) · [Before (L5612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5612)

```diff
-         DE = (0, rp.n)(rp.Y, uE, [EE]);
+         Jk = (0, yc.q)(yc.eb, Qk, [kk]);
```

#### 499. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5614` → after: `L5843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5843) · [Before (L5614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5614)

```diff
-         const XE = (0, rp.n)(rp.Y, OE, [DE[0]]),
+         const Gk = (0, yc.q)(yc.eb, hk, [Jk[0]]),
```

#### 500. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5619-L5621` → after: `L5848-L5850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5848-L5850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5848-L5850) · [Before (L5619-L5621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5619-L5621)

```diff
-             mE = (0, rp.n)(rp.Y, FD, [DE[0]]),
-             uE = null !== (0, rp.n)(rp.Y, wD, [EE]) ? EE : null === mE ? null : mE[1],
-             OE = null === uE ? null : (0, rp.n)(rp.Y, pE, [uE]);
+             mk = (0, yc.q)(yc.eb, KJ, [Jk[0]]),
+             Qk = null !== (0, yc.q)(yc.eb, bJ, [kk]) ? kk : null === mk ? null : mk[1],
+             hk = null === Qk ? null : (0, yc.q)(yc.eb, ck, [Qk]);
```

#### 501. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5624` → after: `L5853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5853) · [Before (L5624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5624)

```diff
-         null !== XE && (null === lE ? lE = XE[0] : null === UE && XE[0] !== lE && (UE = ZD(DE[0], XE))), DE = (0, rp.n)(rp.Y, uE, [EE])
+         null !== Gk && (null === xk ? xk = Gk[0] : null === Hk && Gk[0] !== xk && (Hk = yJ(Jk[0], Gk))), Jk = (0, yc.q)(yc.eb, Qk, [kk])
```

#### 502. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5626` → after: `L5855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5855) · [Before (L5626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5626)

```diff
-       return null !== (XE = UE) && void 0 !== XE ? XE : null === lE ? "none" : "own"
+       return null !== (Gk = Hk) && void 0 !== Gk ? Gk : null === xk ? "none" : "own"
```

#### 503. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5631-L5632` → after: `L5860-L5861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5860-L5861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5860-L5861) · [Before (L5631-L5632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5631-L5632)

```diff
-       const XE = (0, rp.n)(rp.Y, Eq, [mE]);
-       return null === XE ? EE : EE + ":" + XE[1] + ":" + XE[2]
+       const Gk = (0, yc.q)(yc.eb, sJ, [mk]);
+       return null === Gk ? kk : kk + ":" + Gk[1] + ":" + Gk[2]
```

#### 504. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5641` → after: `L5870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5870) · [Before (L5641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5641)

```diff
-         lE = (0, rp.n)(rp.Y, mE, [EE]);
+         xk = (0, yc.q)(yc.eb, mk, [kk]);
```

#### 505. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5643-L5645` → after: `L5872-L5874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5872-L5874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5872-L5874) · [Before (L5643-L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5643-L5645)

```diff
-         const UE = (0, rp.n)(rp.Y, XE, [lE[0]]),
-           DE = null === UE ? (0, rp.n)(rp.Y, FD, [lE[0]]) : null,
-           qE = null !== DE && null !== (0, rp.n)(rp.Y, wD, [DE[1]]) && 0 !== RD(DE[1], "wasm:") ? DE[1] : null;
+         const Hk = (0, yc.q)(yc.eb, Gk, [xk[0]]),
+           Jk = null === Hk ? (0, yc.q)(yc.eb, KJ, [xk[0]]) : null,
+           dk = null !== Jk && null !== (0, yc.q)(yc.eb, bJ, [Jk[1]]) && 0 !== SJ(Jk[1], "wasm:") ? Jk[1] : null;
```

#### 506. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5672` → after: `L5901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5901) · [Before (L5672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5672)

```diff
-         lE = (0, rp.n)(rp.Y, mE, [EE])
+         xk = (0, yc.q)(yc.eb, mk, [kk])
```

#### 507. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5700` → after: `L5929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5929) · [Before (L5700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5700)

```diff
-           if (1 === XE && null !== (0, rp.n)(rp.Y, pq, [pE])) {
+           if (1 === Gk && null !== (0, yc.q)(yc.eb, hd, [ck])) {
```

#### 508. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5723` → after: `L5952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5952) · [Before (L5723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5723)

```diff
-       for (let OE = 0; OE <= XE; OE++) mE ^= OE === XE ? EE.length : (0, rp.n)(rp.gb, EE, [OE]), mE = mE + (mE << 1) + (mE << 4) + (mE << 7) + (mE << 8) + (mE << 24) >>> 0;
+       for (let hk = 0; hk <= Gk; hk++) mk ^= hk === Gk ? kk.length : (0, yc.q)(yc.rb, kk, [hk]), mk = mk + (mk << 1) + (mk << 4) + (mk << 7) + (mk << 8) + (mk << 24) >>> 0;
```

#### 509. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5751` → after: `L5980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5980) · [Before (L5751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5751)

```diff
-                 case pu.Bc.StackCheck:
+                 case xQ.Gc.StackCheck:
```

#### 510. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5753` → after: `L5982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5982) · [Before (L5753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5753)

```diff
-                 case pu.Bc.ConfirmMesh:
+                 case xQ.Gc.ConfirmMesh:
```

#### 511. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5755` → after: `L5984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5984) · [Before (L5755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5755)

```diff
-                 case pu.Bc.IndexPassReplaced:
+                 case xQ.Gc.IndexPassReplaced:
```

#### 512. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5757` → after: `L5986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5986) · [Before (L5757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5757)

```diff
-                 case pu.Bc.ProductSubChanged:
+                 case xQ.Gc.ProductSubChanged:
```

#### 513. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5759-L5761` → after: `L5988-L5990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5988-L5990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5988-L5990) · [Before (L5759-L5761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5759-L5761)

```diff
-                 case pu.Bc.RenderStatus:
-                   return mE.zq();
-                 case pu.Bc.Held:
+                 case xQ.Gc.RenderStatus:
+                   return mk.CH();
+                 case xQ.Gc.Held:
```

#### 514. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5763` → after: `L5992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5992) · [Before (L5763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5763)

```diff
-                 case pu.Bc.PlayerKilledSubs:
+                 case xQ.Gc.PlayerKilledSubs:
```

#### 515. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5765` → after: `L5994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5994) · [Before (L5765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5765)

```diff
-                 case pu.qb: {
+                 case xQ.ub: {
```

#### 516. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5767` → after: `L5996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5996) · [Before (L5767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5767)

```diff
-                   return null === XE ? 0 : (0, rp.n)(rp.z, rp.lb, [XE, new rp.c((0, rp.J)(EE()), uE, OE)]).written
+                   return null === Gk ? 0 : (0, yc.q)(yc.J, yc.yb, [Gk, new yc.b((0, yc.P)(kk()), Qk, hk)]).written
```

#### 517. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5774` → after: `L6003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6003) · [Before (L5774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5774)

```diff
-             return pu.wc
+             return xQ.Bc
```

#### 518. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5781` → after: `L6010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6010) · [Before (L5781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5781)

```diff
-         this.write = EE, this.flagsWritten = 0, this.written = (0, rp.r)(null)
+         this.write = kk, this.flagsWritten = 0, this.written = (0, yc.x)(null)
```

#### 519. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5789` → after: `L6018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6018) · [Before (L5789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5789)

```diff
-         this.setFlags(mE | pu.m.Ready)
+         this.setFlags(mk | xQ.q.Ready)
```

#### 520. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5796` → after: `L6025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6025) · [Before (L5796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5796)

```diff
-         0 !== mE && this.write(pu.s.Flags, mE, mE) && (this.flagsWritten |= mE)
+         0 !== mk && this.write(xQ.x.Flags, mk, mk) && (this.flagsWritten |= mk)
```

#### 521. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5799` → after: `L6028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6028) · [Before (L5799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5799)

```diff
-         return this.write(pu.s.Flags, pu.m.OriginStackHit, pu.m.OriginStackHit)
+         return this.write(xQ.x.Flags, xQ.q.OriginStackHit, xQ.q.OriginStackHit)
```

#### 522. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5816` → after: `L6045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6045) · [Before (L5816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5816)

```diff
-     const Jq = ["length", 0, 1, !1, 2, void 0, null, 3, "u", "c3RhY2", "cw==", !0, 4, 5, 6, 77, 1e5, 33554432, 67108864, "a", 43, "f", "__GLOB", "AL__HE", "LPERS_", "_", "string", 46, "e", 82, "h", "stack", "name", 60, "s=", 45, 9, "b", "c", 63, 152, 129, 246, 39, "i", 10, 190, 1 … [truncated]
+     const ld = ["length", 0, 2, 1, "b", 3, 66, void 0, "c", !1, 77, !0, "a", null, "B", "c3RhY2", "cw==", 1e5, 12, 212, 63, "string", 33554432, 67108864, "d", 79, 5, "f", 148, 49, "7", 180, "stack", "name", 4, 192, 60, "s=", 193, 20, 130, "x", 202, 69, 111, 215, 203, "Q", ".", 11 … [truncated]
```

#### 523. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5824-L5826` → after: `L6053-L6055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6053-L6055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6053-L6055) · [Before (L5824-L5826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5824-L5826)

```diff
-       let mE = arguments[Jq[0]] > Jq[2] && arguments[Jq[2]] !== Jq[5] ? arguments[Jq[2]] : () => Jq[6],
-         XE = arguments[Jq[0]] > Jq[4] && arguments[Jq[4]] !== Jq[5] ? arguments[Jq[4]] : Jq[6],
-         uE = arguments[Jq[0]] > Jq[7] && arguments[Jq[7]] !== Jq[5] ? arguments[Jq[7]] : "";
+       let mk = arguments[ld[0]] > ld[3] && arguments[ld[3]] !== ld[7] ? arguments[ld[3]] : () => ld[13],
+         Gk = arguments[ld[0]] > ld[2] && arguments[ld[2]] !== ld[7] ? arguments[ld[2]] : ld[13],
+         Qk = arguments[ld[0]] > ld[5] && arguments[ld[5]] !== ld[7] ? arguments[ld[5]] : "";
```

#### 524. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5828-L5833` → after: `L6057-L6062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6057-L6062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6057-L6062) · [Before (L5828-L5833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5828-L5833)

```diff
-         pE = (Jq[1], rp[Jq[8]])("RXJyb3" + Jq[107]),
-         lE = (Jq[1], rp[Jq[8]])(Jq[9] + Jq[34]),
-         UE = rp[Jq[110]],
-         qE = (Jq[1], rp[Jq[8]])(Jq[9] + "tUcmFjZUxpbWl0"),
-         CE = (Jq[1], rp[Jq[8]])("bmF0aXZl"),
-         IE = [(Jq[1], rp[Jq[8]])("bWFpbi5qcw=="), (Jq[1], rp[Jq[8]])("aW5kZXguanM="), (Jq[1], rp[Jq[8]])("dXNlcnNjcmlwdA=="), (Jq[1], rp[Jq[8]])("Y29udGVudC5q" + Jq[10]), (Jq[1], rp[Jq[8]])("b3B0aW9ucy5q" + Jq[10]), (Jq[1], rp[Jq[8]])("cG9wdXAuanM="), (Jq[1], rp[Jq[8]])("LnVzZXIu … [truncated]
+         ck = (ld[1], yc[ld[14]])("RXJyb3" + ld[95]),
+         xk = (ld[1], yc[ld[14]])(ld[15] + ld[37]),
+         Hk = yc[ld[98]],
+         dk = (ld[1], yc[ld[14]])(ld[15] + "tUcmFjZUxpbWl0"),
+         Zk = (ld[1], yc[ld[14]])("bmF0aXZl"),
+         jk = [(ld[1], yc[ld[14]])("bWFpbi5qcw=="), (ld[1], yc[ld[14]])("aW5kZXguanM="), (ld[1], yc[ld[14]])("dXNlcnNjcmlwdA=="), (ld[1], yc[ld[14]])("Y29udGVudC5q" + ld[16]), (ld[1], yc[ld[14]])("b3B0aW9ucy5q" + ld[16]), (ld[1], yc[ld[14]])("cG9wdXAuanM="), (ld[1], yc[ld[14]])("L … [truncated]
```

#### 525. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5835` → after: `L6064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6064) · [Before (L5835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5835)

```diff
-           let mE = arguments[Jq[0]] > Jq[2] && arguments[Jq[2]] !== Jq[5] ? arguments[Jq[2]] : Jq[3];
+           let mk = arguments[ld[0]] > ld[3] && arguments[ld[3]] !== ld[7] ? arguments[ld[3]] : ld[9];
```

#### 526. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5839` → after: `L6068-L6081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6068-L6081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6068-L6081) · [Before (L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5839)

```diff
-             if (uE[qE] < Jq[16]) {
+             Qk[dk] < ld[17] && (Qk[dk] = ld[17])
+           } catch {
+             function Xk(...kk) {
+               qd(kk[ld[0]] = ld[1], kk[ld[18]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", kk[ld[3]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", kk[-ld[19]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-1 … [truncated]
+             }
+             return "thU9PO" + ld[30] in pd && Xk(), ld[13]
+           }
+           const Jk = !mk && (ld[1], yc.U)(Gk);
+           let Zk, Mk = "string" === typeof(nk = (new Gk)[xk]) ? nk : `${nk}`;
+           var nk;
+           if (!Jk) {
+             const Uk = {},
+               gk = Qk[Hk];
+             if (typeof gk === ld[88] + ld[89]) {
```

#### 527. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5841-L5852` → after: `L6083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6083) · [Before (L5841-L5852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5841-L5852)

```diff
-                 yq(EE[Jq[0]] = Jq[1], EE[-Jq[15]] = function(mE, XE) {
-                   return EE[Jq[2]]({}, mE, XE)
-                 }, EE[Jq[2]] = function(...mE) {
-                   if (yq(mE[Jq[0]] = Jq[7], mE[Jq[7]] = {}), mE[Jq[1]][mE[Jq[2]] + mE[Jq[4]]] !== Jq[5]) return mE[Jq[1]][mE[Jq[2]] + mE[Jq[4]]];
-                   if (mE[Jq[2]] === mE[Jq[4]]) return Jq[11];
-                   for (mE[Jq[12]] = Jq[1]; mE[Jq[12]] < mE[Jq[2]].length; mE[Jq[12]]++) mE[Jq[7]][mE[Jq[2]][mE[Jq[12]]]] === Jq[5] && (mE[Jq[7]][mE[Jq[2]][mE[Jq[12]]]] = Jq[1]), mE[Jq[7]][mE[Jq[4]][mE[Jq[12]]]] === Jq[5] && (mE[Jq[7]][mE[Jq[4]][mE[Jq[12]]]] = Jq[1]), yq(mE[Jq[7]] … [truncated]
-                   for (mE[Jq[13]] in mE[Jq[7]])
-                     if (mE[Jq[7]][mE[Jq[13]]] !== Jq[1]) return mE[Jq[1]][mE[Jq[2]] + mE[Jq[4]]] = Jq[3], Jq[3];
-                   for (mE[Jq[14]] = Jq[2]; mE[Jq[14]] < mE[Jq[2]].length; mE[Jq[14]]++)
-                     if (EE[Jq[2]](mE[Jq[1]], mE[Jq[2]].substr(Jq[1], mE[Jq[14]]), mE[Jq[4]].substr(Jq[1], mE[Jq[14]])) && EE[Jq[2]](mE[Jq[1]], mE[Jq[2]].substr(mE[Jq[14]]), mE[Jq[4]].substr(mE[Jq[14]])) || EE[Jq[2]](mE[Jq[1]], mE[Jq[2]].substr(Jq[1], mE[Jq[14]]), mE[Jq[4]].substr … [truncated]
-                   return mE[Jq[1]][mE[Jq[2]] + mE[Jq[4]]] = Jq[3], Jq[3]
-                 }, console.log(EE[-Jq[15]]))
+                 kk[ld[0]] = ld[1]
```

#### 528. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5854` → after: `L6085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6085) · [Before (L5854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5854)

```diff
-               "dvWmLs" in Tq && eE(), uE[qE] = Jq[16]
+               "J5OBvzL" in pd && lk(), (ld[1], yc[ld[51]])(gk, Gk, [Uk])
```

#### 529. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5856` → after: `L6087-L6089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6087-L6089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6087-L6089) · [Before (L5856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5856)

```diff
-           } catch {
+             Zk = Uk[xk]
+           }
+           if (mk && (Mk = (ld[1], LJ[ld[27]])(Mk), typeof Zk === ld[21])) {
```

#### 530. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5858-L5859` → after: `L6091-L6092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6091-L6092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6091-L6092) · [Before (L5858-L5859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5858-L5859)

```diff
-               function mE(EE) {
-                 return EE[Jq[2]] * Jq[18] + (EE[Jq[1]] < Jq[1] ? Jq[17] | EE[Jq[1]] : EE[Jq[1]])
+               function mk(...kk) {
+                 return kk[ld[0]] = ld[3], kk[ld[1]][ld[3]] * ld[23] + (kk[ld[1]][ld[1]] < ld[1] ? ld[22] | kk[ld[1]][ld[1]] : kk[ld[1]][ld[1]])
```

#### 531. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5863` → after: `L6096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6096) · [Before (L5863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5863)

```diff
-                 switch (EE[Jq[0]] = Jq[2], ((EE[Jq[1]] & Jq[17]) !== Jq[1]) * Jq[2] + (EE[Jq[1]] < Jq[1]) * Jq[4]) {
+                 switch (kk[ld[0]] = ld[3], ((kk[ld[1]] & ld[22]) !== ld[1]) * ld[3] + (kk[ld[1]] < ld[1]) * ld[2]) {
```

#### 532. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5865` → after: `L6098-L6100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6098-L6100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6098-L6100) · [Before (L5865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5865)

```diff
-                     return [EE[Jq[1]] % Jq[17], Math.trunc(EE[Jq[1]] / Jq[18])];
+                     return [kk[ld[1]] % ld[22], Math.trunc(kk[ld[1]] / ld[23])];
+                   case ld[3]:
+                     return [kk[ld[1]] % ld[22] - ld[22], Math.trunc(kk[ld[1]] / ld[23]) + ld[3]];
```

#### 533. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5867-L5871` → after: `L6102-L6104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6102-L6104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6102-L6104) · [Before (L5867-L5871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5867-L5871)

```diff
-                     return [EE[Jq[1]] % Jq[17] - Jq[17], Math.trunc(EE[Jq[1]] / Jq[18]) + Jq[2]];
-                   case Jq[4]:
-                     return [((EE[Jq[1]] + Jq[17]) % Jq[17] + Jq[17]) % Jq[17], Math.round(EE[Jq[1]] / Jq[18])];
-                   case Jq[7]:
-                     return [EE[Jq[1]] % Jq[17], Math.trunc(EE[Jq[1]] / Jq[18])]
+                     return [((kk[ld[1]] + ld[22]) % ld[22] + ld[22]) % ld[22], Math.round(kk[ld[1]] / ld[23])];
+                   case ld[5]:
+                     return [kk[ld[1]] % ld[22], Math.trunc(kk[ld[1]] / ld[23])]
```

#### 534. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5874` → after: `L6107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6107) · [Before (L5874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5874)

```diff
-               EE[Jq[0]] = Jq[1], yq(EE[Jq[19]] = mE([Jq[4], Jq[12]]), EE[Jq[2]] = mE([Jq[2], Jq[4]]), EE[Jq[4]] = EE[Jq[19]] + EE[Jq[2]], EE[Jq[7]] = EE[Jq[4]] - EE[Jq[2]], EE[Jq[20]] = EE[Jq[7]] * Jq[4], EE[Jq[21]] = EE[Jq[20]] / Jq[4], console.log(XE(EE[Jq[4]])), console.log(XE … [truncated]
+               kk[ld[0]] = ld[1], qd(kk[ld[12]] = mk([ld[2], ld[34]]), kk[ld[4]] = mk([ld[3], ld[2]]), kk[ld[2]] = kk[ld[12]] + kk[ld[4]], kk[ld[24]] = kk[ld[2]] - kk[ld[4]], kk[ld[25]] = kk[ld[24]] * ld[2], kk[ld[26]] = kk[ld[25]] / ld[2], console.log(Gk(kk[ld[2]])), console.log( … [truncated]
```

#### 535. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5876` → after: `L6109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6109) · [Before (L5876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5876)

```diff
-             return "E5SToO" + Jq[58] in Tq && AE(), Jq[6]
+             "EUKhXxT" in pd && pk(), Zk = (ld[1], LJ[ld[27]])(Zk)
```

#### 536. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5878-L5912` → after: `L6111-L6123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6111-L6123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6111-L6123) · [Before (L5878-L5912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5878-L5912)

```diff
-           const DE = !mE && (Jq[1], rp.N)(XE);
-           let CE, cE = "string" === typeof(LE = (new XE)[lE]) ? LE : `${LE}`;
-           var LE;
-           if (!DE) {
-             const PE = {},
-               oE = uE[UE];
-             if (typeof oE === Jq[101] + Jq[102]) {
-               function JE(...EE) {
-                 function mE(EE) {
-                   if (!EE) return -Jq[2];
-                   const XE = mE(EE.left),
-                     uE = mE(EE.right),
-                     OE = Math.abs(XE - uE);
-                   if (XE === 1 / 0 || uE === 1 / 0 || OE > Jq[2]) return 1 / 0;
-                   return Math.max(XE, uE) + Jq[2]
-                 }
- ... (19 more removed lines; see GitHub link above)
+           const ek = kk ? jk[ld[0]] : jk[ld[0]] - ld[3];
+           for (let qk = ld[1]; qk < ek; qk++) {
+             function Ck(...kk) {
+               qd(kk[ld[0]] = ld[1], kk[ld[12]] = function(...kk) {
+                 for (qd(kk[ld[0]] = ld[3], kk[ld[3]] = kk[ld[1]].length, kk[ld[4]] = [], kk[ld[5]] = ld[1], kk[-ld[29]] = ld[1], kk[ld[1]].sort(((kk, mk) => kk - mk))), kk[-ld[28]] = ld[1]; kk[-ld[28]] < kk[ld[3]]; kk[-ld[28]]++)
+                   if (!(kk[-ld[28]] > ld[1] && kk[ld[1]][kk[-ld[28]]] === kk[ld[1]][kk[-ld[28]] - ld[3]]))
+                     for (qd(kk[ld[5]] = kk[-ld[28]] + ld[3], kk[-ld[29]] = kk[ld[3]] - ld[3]); kk[ld[5]] < kk[-ld[29]];)
+                       if (kk[ld[1]][kk[-ld[28]]] + kk[ld[1]][kk[ld[5]]] + kk[ld[1]][kk[-ld[29]]] < ld[1]) kk[ld[5]]++;
+                       else if (kk[ld[1]][kk[-ld[28]]] + kk[ld[1]][kk[ld[5]]] + kk[ld[1]][kk[-ld[29]]] > ld[1]) kk[-ld[29]]--;
+                 else {
+                   for (kk[ld[4]].push([kk[ld[1]][kk[-ld[28]]], kk[ld[1]][kk[ld[5]]], kk[ld[1]][kk[-ld[29]]]]); kk[ld[5]] < kk[-ld[29]] && kk[ld[1]][kk[ld[5]]] === kk[ld[1]][kk[ld[5]] + ld[3]];) kk[ld[5]]++;
+                   for (; kk[ld[5]] < kk[-ld[29]] && kk[ld[1]][kk[-ld[29]]] === kk[ld[1]][kk[-ld[29]] - ld[3]];) kk[-ld[29]]--;
+                   qd(kk[ld[5]]++, kk[-ld[29]]--)
```

#### 537. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5917-L5926` → after: `L6143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6143) · [Before (L5917-L5926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5917-L5926)

```diff
-             CE = PE[lE]
-           }
-           mE && (cE = (Jq[1], zD[Jq[21]])(cE), typeof CE === Jq[26] && (CE = (Jq[1], zD[Jq[21]])(CE)));
-           const ME = EE ? IE[Jq[0]] : IE[Jq[0]] - Jq[2];
-           for (let TE = Jq[1]; TE < ME; TE++) {
-             if (Cq(cE, IE[TE])) return {
-               [Jq[31]]: cE,
-               [Jq[32]]: IE[TE]
-             };
-             if (typeof CE === Jq[26] && Cq(CE, IE[TE])) {
+             if (typeof Zk === ld[21] && dd(Zk, jk[qk])) {
```

#### 538. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5928-L5941` → after: `L6145-L6155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6145-L6155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6145-L6155) · [Before (L5928-L5941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5928-L5941)

```diff
-                 function mE(EE) {
-                   return EE[Jq[2]] * Jq[18] + (EE[Jq[1]] < Jq[1] ? Jq[17] | EE[Jq[1]] : EE[Jq[1]])
-                 }
- 
-                 function XE(...EE) {
-                   switch (EE[Jq[0]] = Jq[2], ((EE[Jq[1]] & Jq[17]) !== Jq[1]) * Jq[2] + (EE[Jq[1]] < Jq[1]) * Jq[4]) {
-                     case Jq[1]:
-                       return [EE[Jq[1]] % Jq[17], Math.trunc(EE[Jq[1]] / Jq[18])];
-                     case Jq[2]:
-                       return [EE[Jq[1]] % Jq[17] - Jq[17], Math.trunc(EE[Jq[1]] / Jq[18]) + Jq[2]];
-                     case Jq[4]:
-                       return [((EE[Jq[1]] + Jq[17]) % Jq[17] + Jq[17]) % Jq[17], Math.round(EE[Jq[1]] / Jq[18])];
-                     case Jq[7]:
-                       return [EE[Jq[1]] % Jq[17], Math.trunc(EE[Jq[1]] / Jq[18])]
+                 kk[ld[0]] = ld[1];
+                 const mk = require("big-integer");
+                 qd(kk[ld[12]] = class {
+                   static randomPrime(...kk) {
+                     kk[ld[0]] = ld[3];
+                     const Gk = mk.one.shiftLeft(kk[ld[1]] - ld[3]),
+                       Qk = mk.one.shiftLeft(kk[ld[1]]).prev();
+                     for (; ld[11];) {
+                       let kk = mk.randBetween(Gk, Qk);
+                       if (kk.isProbablePrime(ld[62])) return kk
+                     }
```

#### 539. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5943-L5944` → after: `L6157-L6192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6157-L6192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6157-L6192) · [Before (L5943-L5944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5943-L5944)

```diff
-                 }
-                 EE[Jq[0]] = Jq[1], yq(EE[Jq[27]] = mE([Jq[4], Jq[12]]), EE[Jq[2]] = mE([Jq[2], Jq[4]]), EE[Jq[28]] = EE[Jq[27]] + EE[Jq[2]], EE[Jq[21]] = EE[Jq[28]] - EE[Jq[2]], EE[Jq[29]] = EE[Jq[21]] * Jq[4], EE[Jq[30]] = EE[Jq[29]] / Jq[4], console.log(XE(EE[Jq[28]])), console … [truncated]
+                   static generate(...kk) {
+                     kk[ld[0]] = ld[3];
+                     const Gk = mk(65537);
+                     let Qk, hk;
+                     kk[ld[31]] = ld[7];
+                     do {
+                       qd(Qk = this.randomPrime(kk[ld[1]] / ld[2]), hk = this.randomPrime(kk[ld[1]] / ld[2]), kk[ld[31]] = mk.lcm(Qk.prev(), hk.prev()))
+                     } while (mk.gcd(Gk, kk[ld[31]]).notEquals(ld[3]) || Qk.minus(hk).abs().shiftRight(kk[ld[1]] / ld[2] - ld[68]).isZero());
+                     return {
+                       e: Gk,
+                       n: Qk.multiply(hk),
+                       d: Gk.modInv(kk[ld[31]])
+                     }
+                   }
+                   static encrypt(...kk) {
+                     return kk[ld[0]] = ld[5], mk(kk[ld[1]]).modPow(kk[ld[2]], kk[ld[3]])
+ ... (20 more added lines; see GitHub link above)
```

#### 540. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5946-L5948` → after: `L6194-L6196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6194-L6196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6194-L6196) · [Before (L5946-L5948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5946-L5948)

```diff
-               return "ykw2pm" in Tq && yE(), {
-                 [Jq[31]]: CE,
-                 [Jq[32]]: IE[TE]
+               return "uBLcMv" + ld[30] in pd && Pk(), {
+                 [ld[32]]: Zk,
+                 [ld[33]]: jk[qk]
```

#### 541. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5952` → after: `L6200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6200) · [Before (L5952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5952)

```diff
-           return Jq[6]
+           return ld[13]
```

#### 542. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5955-L5956` → after: `L6203-L6220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6203-L6220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6203-L6220) · [Before (L5955-L5956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5955-L5956)

```diff
-           "vd5lZ2z" in Tq && function(...EE) {
-             EE[Jq[0]] = Jq[1]
+           "ORFpA9" in pd && function(...kk) {
+             function mk(...kk) {
+               return kk[ld[0]] = ld[3], kk[ld[1]][ld[3]] * ld[23] + (kk[ld[1]][ld[1]] < ld[1] ? ld[22] | kk[ld[1]][ld[1]] : kk[ld[1]][ld[1]])
+             }
+ 
+             function Gk(...kk) {
+               switch (kk[ld[0]] = ld[3], ((kk[ld[1]] & ld[22]) !== ld[1]) * ld[3] + (kk[ld[1]] < ld[1]) * ld[2]) {
+                 case ld[1]:
+                   return [kk[ld[1]] % ld[22], Math.trunc(kk[ld[1]] / ld[23])];
+                 case ld[3]:
+                   return [kk[ld[1]] % ld[22] - ld[22], Math.trunc(kk[ld[1]] / ld[23]) + ld[3]];
+                 case ld[2]:
+                   return [((kk[ld[1]] + ld[22]) % ld[22] + ld[22]) % ld[22], Math.round(kk[ld[1]] / ld[23])];
+                 case ld[5]:
+                   return [kk[ld[1]] % ld[22], Math.trunc(kk[ld[1]] / ld[23])]
+               }
+ ... (2 more added lines; see GitHub link above)
```

#### 543. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5958-L5959` → after: `L6222-L6223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6222-L6223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6222-L6223) · [Before (L5958-L5959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5958-L5959)

```diff
-           let mE = arguments[Jq[0]] > Jq[2] && arguments[Jq[2]] !== Jq[5] ? arguments[Jq[2]] : Jq[3];
-           return cE(EE, mE) !== Jq[6]
+           let mk = arguments[ld[0]] > ld[3] && arguments[ld[3]] !== ld[7] ? arguments[ld[3]] : ld[9];
+           return Mk(kk, mk) !== ld[13]
```

#### 544. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5961-L5966` → after: `L6225-L6230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6225-L6230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6225-L6230) · [Before (L5961-L5966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5961-L5966)

```diff
-       let ME = Jq[6],
-         eE = Jq[6],
-         AE = Jq[6],
-         PE = Jq[6],
-         oE = Jq[6],
-         JE = Jq[6];
+       let ek = ld[13],
+         Xk = ld[13],
+         Uk = ld[13],
+         gk = ld[13],
+         lk = ld[13],
+         pk = ld[13];
```

#### 545. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5968-L5970` → after: `L6232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6232) · [Before (L5968-L5970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5968-L5970)

```diff
-         EE[Jq[0]] = Jq[2], "yGDMbD" in Tq && function(...EE) {
-           EE[Jq[0]] = Jq[1]
-         }();
+         kk[ld[0]] = ld[3];
```

#### 546. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5972-L5981` → after: `L6234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6234) · [Before (L5972-L5981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5972-L5981)

```diff
-           function mE(...EE) {
-             yq(EE[Jq[0]] = Jq[1], EE[-Jq[46]] = function(...EE) {
-               if (yq(EE[Jq[0]] = Jq[2], EE[Jq[36]] = EE[Jq[1]].length), EE[Jq[36]] < Jq[4]) return Jq[1];
-               if (yq(EE[Jq[37]] = Math.max(...EE[Jq[1]]), EE[Jq[38]] = Math.min(...EE[Jq[1]])), EE[Jq[37]] === EE[Jq[38]]) return Jq[1];
-               for (yq(EE[Jq[41]] = Array(EE[Jq[36]] - Jq[2]).fill(Number.MAX_SAFE_INTEGER), EE[-Jq[42]] = Array(EE[Jq[36]] - Jq[2]).fill(Number.MIN_SAFE_INTEGER), EE[Jq[21]] = Math.ceil((EE[Jq[37]] - EE[Jq[38]]) / (EE[Jq[36]] - Jq[2])), EE[-Jq[40]] = Jq[1]), EE[Jq[39]] = Jq[1]; E … [truncated]
-               for (yq(EE[Jq[44]] = Number.MIN_SAFE_INTEGER, EE[Jq[45]] = EE[Jq[38]]), EE[Jq[43]] = Jq[1]; EE[Jq[43]] < EE[Jq[36]] - Jq[2]; EE[Jq[43]]++) EE[Jq[41]][EE[Jq[43]]] === Number.MAX_SAFE_INTEGER && EE[-Jq[42]][EE[Jq[43]]] === Number.MIN_SAFE_INTEGER || yq(EE[Jq[44]] = Ma … [truncated]
-               return EE[Jq[44]] = Math.max(EE[Jq[44]], EE[Jq[37]] - EE[Jq[45]]), EE[Jq[44]]
-             }, console.log(EE[-Jq[46]]))
-           }
-           return "gv1djv" in Tq && mE(), EE[Jq[1]]()
+           return kk[ld[1]]()
```

#### 547. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5983-L5990` → after: `L6236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6236) · [Before (L5983-L5990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5983-L5990)

```diff
-           function XE(...EE) {
-             function mE() {}
-             EE[Jq[0]] = Jq[1], yq(EE[Jq[49]] = function(...EE) {
-               for (yq(EE[Jq[0]] = Jq[4], EE[Jq[4]] = Jq[1], EE[Jq[37]] = Jq[1], EE[Jq[47]] = new mE(Jq[1]), EE[Jq[13]] = EE[Jq[47]], EE[Jq[28]] = EE[Jq[1]], EE[Jq[48]] = EE[Jq[2]]); EE[Jq[28]] !== Jq[6] || EE[Jq[48]] !== Jq[6];) yq(EE[Jq[37]] = (EE[Jq[28]] ? EE[Jq[28]].val : Jq[1 … [truncated]
-               return EE[Jq[4]] && (EE[Jq[13]].next = new mE(EE[Jq[4]])), EE[Jq[47]].next
-             }, console.log(EE[Jq[49]]))
-           }
-           return "llu4Wh" in Tq && XE(), Jq[11]
+           return ld[11]
```

#### 548. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5993` → after: `L6239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6239) · [Before (L5993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5993)

```diff
-       let yE = Jq[3];
+       let Ck = ld[9];
```

#### 549. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5995` → after: `L6241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6241) · [Before (L5995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5995)

```diff
-           !yE && (Jq[1], rp[Jq[109]])() && (yE = Jq[11])
+           !Ck && (ld[1], yc.F)() && (Ck = ld[11])
```

#### 550. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5998` → after: `L6244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6244) · [Before (L5998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L5998)

```diff
-           EE[Jq[0]] = Jq[2];
+           kk[ld[0]] = ld[3];
```

#### 551. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6001-L6005` → after: `L6249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6249) · [Before (L6001-L6005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6001-L6005)

```diff
-               yq(EE[Jq[0]] = Jq[1], EE[Jq[37]] = function(...EE) {
-                 for (yq(EE[Jq[0]] = Jq[2], EE[-Jq[51]] = EE[Jq[1]].length, EE[Jq[37]] = [], EE[Jq[53]] = Jq[1]), EE[Jq[50]] = Jq[1]; EE[Jq[50]] < EE[-Jq[51]]; EE[Jq[50]]++) EE[Jq[37]].push(EE[Jq[50]] !== Jq[1] && EE[Jq[1]][EE[Jq[50]]] > EE[Jq[1]][EE[Jq[50]] - Jq[2]] ? EE[Jq[37]][ … [truncated]
-                 for (EE[-Jq[52]] = EE[-Jq[51]] - Jq[2]; EE[-Jq[52]] >= Jq[1]; EE[-Jq[52]]--) EE[-Jq[52]] !== EE[-Jq[51]] - Jq[2] && EE[Jq[1]][EE[-Jq[52]]] > EE[Jq[1]][EE[-Jq[52]] + Jq[2]] && (EE[Jq[37]][EE[-Jq[52]]] = Math.max(EE[Jq[37]][EE[-Jq[52]]], EE[Jq[37]][EE[-Jq[52]] + Jq[ … [truncated]
-                 return EE[Jq[53]]
-               }, console.log(EE[Jq[37]]))
+               kk[ld[0]] = ld[1]
```

#### 552. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6007-L6009` → after: `L6251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6251) · [Before (L6007-L6009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6007-L6009)

```diff
-             return "GSe6xF1" in Tq && mE(), EE[Jq[1]]()
-           } catch {
-             return Jq[5]
+             return "llFcor" + ld[116] in pd && mk(), ld[7]
```

#### 553. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6012-L6013` → after: `L6254-L6269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6254-L6269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6254-L6269) · [Before (L6012-L6013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6012-L6013)

```diff
-         hE = EE => {
-           Jq[19];
+         Lk = (...kk) => {
+           kk[ld[0]] = ld[3], "Z__P42" in pd && function(...kk) {
+             qd(kk[ld[0]] = ld[1], kk[-ld[40]] = function(...kk) {
+               for (qd(kk[ld[0]] = ld[3], kk[ld[12]] = kk[ld[1]].length, kk[ld[4]] = [], kk[ld[39]] = ld[1], kk[ld[34]] = ld[1], kk[ld[1]].sort(((kk, mk) => kk - mk))), kk[ld[38]] = ld[1]; kk[ld[38]] < kk[ld[12]]; kk[ld[38]]++)
+                 if (!(kk[ld[38]] > ld[1] && kk[ld[1]][kk[ld[38]]] === kk[ld[1]][kk[ld[38]] - ld[3]]))
+                   for (qd(kk[ld[39]] = kk[ld[38]] + ld[3], kk[ld[34]] = kk[ld[12]] - ld[3]); kk[ld[39]] < kk[ld[34]];)
+                     if (kk[ld[1]][kk[ld[38]]] + kk[ld[1]][kk[ld[39]]] + kk[ld[1]][kk[ld[34]]] < ld[1]) kk[ld[39]]++;
+                     else if (kk[ld[1]][kk[ld[38]]] + kk[ld[1]][kk[ld[39]]] + kk[ld[1]][kk[ld[34]]] > ld[1]) kk[ld[34]]--;
+               else {
+                 for (kk[ld[4]].push([kk[ld[1]][kk[ld[38]]], kk[ld[1]][kk[ld[39]]], kk[ld[1]][kk[ld[34]]]]); kk[ld[39]] < kk[ld[34]] && kk[ld[1]][kk[ld[39]]] === kk[ld[1]][kk[ld[39]] + ld[3]];) kk[ld[39]]++;
+                 for (; kk[ld[39]] < kk[ld[34]] && kk[ld[1]][kk[ld[34]]] === kk[ld[1]][kk[ld[34]] - ld[3]];) kk[ld[34]]--;
+                 qd(kk[ld[39]]++, kk[ld[34]]--)
+               }
+               return kk[ld[4]]
+             }, console.log(kk[-ld[40]]))
+           }();
```

#### 554. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6015` → after: `L6271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6271) · [Before (L6015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6015)

```diff
-             return EE(), Jq[11]
+             return kk[ld[1]](), ld[11]
```

#### 555. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6017-L6027` → after: `L6273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6273) · [Before (L6017-L6027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6017-L6027)

```diff
-             function mE(...EE) {
-               yq(EE[Jq[0]] = Jq[1], EE[-Jq[56]] = function(...mE) {
-                 return yq(mE[Jq[0]] = Jq[4], mE[Jq[19]] = [], mE[Jq[54]] = mE[Jq[1]].length, mE[Jq[1]].sort(((EE, mE) => EE - mE)), EE[Jq[37]](mE[Jq[19]], [], Jq[1], mE[Jq[54]], mE[Jq[1]], mE[Jq[2]])), mE[Jq[19]]
-               }, EE[Jq[37]] = function(...mE) {
-                 if (yq(mE[Jq[0]] = Jq[14], mE[Jq[19]] = Jq[6]), !(mE[Jq[13]] < Jq[1])) {
-                   if (mE[Jq[13]] === Jq[1]) return mE[Jq[1]].push(mE[Jq[2]]);
-                   for (mE[Jq[55]] = mE[Jq[4]]; mE[Jq[55]] < mE[Jq[7]] && !(mE[Jq[12]][mE[Jq[55]]] > mE[Jq[13]]); mE[Jq[55]]++) mE[Jq[55]] > mE[Jq[4]] && mE[Jq[12]][mE[Jq[55]]] === mE[Jq[12]][mE[Jq[55]] - Jq[2]] || yq(mE[Jq[19]] = Array.from(mE[Jq[2]]), mE[Jq[19]].push(mE[Jq[12]][ … [truncated]
-                 }
-               }, console.log(EE[-Jq[56]]))
-             }
-             return "ItnRrV" in Tq && mE(), Jq[3]
+             return ld[9]
```

#### 556. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6030-L6035` → after: `L6276-L6281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6276-L6281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6276-L6281) · [Before (L6030-L6035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6030-L6035)

```diff
-         jE = (Jq[1], rp[Jq[8]])("a29qbzYzb25i"),
-         zE = (Jq[1], rp[Jq[57]])(Jq[6]);
-       let QE = Jq[6],
-         SE = Jq[3],
-         iE = Jq[3];
-       const sE = (Jq[1], rp[Jq[57]])(Jq[6]);
+         ik = (ld[1], yc[ld[14]])("a29qbzYzb25i"),
+         Ik = (ld[1], yc[ld[41]])(ld[13]);
+       let Tk = ld[13],
+         vk = ld[9],
+         Sk = ld[9];
+       const uk = (ld[1], yc[ld[41]])(ld[13]);
```

#### 557. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6037` → after: `L6283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6283) · [Before (L6037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6037)

```diff
-       const BE = (Jq[1], rp[Jq[57]])(Jq[6]);
+       const ak = (ld[1], yc[ld[41]])(ld[13]);
```

#### 558. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6039-L6043` → after: `L6285-L6289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6285-L6289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6285-L6289) · [Before (L6039-L6043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6039-L6043)

```diff
-       const KE = (Jq[1], rp[Jq[57]])(Jq[6]);
-       let gE = Jq[3],
-         WE = Jq[3];
-       const xE = (...mE) => {
-           if (mE[Jq[0]] = Jq[4], mE[Jq[1]] === EE) {
+       const Ek = (ld[1], yc[ld[41]])(ld[13]);
+       let Yk = ld[9],
+         Ok = ld[9];
+       const Kk = (mk, Gk) => {
+           if (mk === kk) {
```

#### 559. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6045-L6051` → after: `L6291-L6303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6291-L6303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6291-L6303) · [Before (L6045-L6051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6045-L6051)

```diff
-               yq(EE[Jq[0]] = Jq[1], EE[-Jq[62]] = function(...EE) {
-                 for (yq(EE[Jq[0]] = Jq[2], EE[Jq[61]] = Jq[1], EE[-Jq[59]] = {}, EE[Jq[38]] = Jq[1], EE[Jq[50]] = Jq[1], EE[Jq[60]] = Jq[1], EE[Jq[14]] = EE[Jq[1]].length), EE[Jq[58]] = Jq[1]; EE[Jq[58]] < EE[Jq[14]]; EE[Jq[58]]++) {
-                   for (yq(EE[-Jq[59]] = {}, EE[Jq[38]] = Jq[1], EE[Jq[50]] = Jq[2]), EE[Jq[30]] = EE[Jq[58]] + Jq[2]; EE[Jq[30]] < EE[Jq[14]]; EE[Jq[30]]++) EE[Jq[1]][EE[Jq[58]]].x !== EE[Jq[1]][EE[Jq[30]]].x || EE[Jq[1]][EE[Jq[58]]].y !== EE[Jq[1]][EE[Jq[30]]].y ? (EE[Jq[1]][EE[ … [truncated]
-                   yq(EE[Jq[38]] += EE[Jq[50]], EE[Jq[61]] = Math.max(EE[Jq[61]], EE[Jq[38]]))
-                 }
-                 return EE[Jq[61]]
-               }, console.log(EE[-Jq[62]]))
+               var mk;
+               qd(kk[ld[0]] = ld[1], mk = function(...kk) {
+                 qd(kk[ld[0]] = ld[3], this.capacity = kk[ld[1]], this.length = ld[1], this.map = {}, this.head = ld[13], this.tail = ld[13])
+               }, mk.prototype.get = function(...kk) {
+                 var mk;
+                 return qd(kk[ld[0]] = ld[3], mk = this.map[kk[ld[1]]]), mk ? (this.remove(mk), this.insert(mk.key, mk.val), mk.val) : -ld[3]
+               }, mk.prototype.put = function(...kk) {
+                 qd(kk[ld[0]] = ld[2], this.map[kk[ld[1]]] ? (this.remove(this.map[kk[ld[1]]]), this.insert(kk[ld[1]], kk[ld[3]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(kk[ld[1]], kk[ld[3]])) : (this.insert(kk[ld[1]], kk[ld[3]]), this.length++))
+               }, mk.prototype.remove = function(...kk) {
+                 qd(kk[ld[0]] = ld[3], kk[ld[42]] = kk[ld[1]].prev, kk[ld[2]] = kk[ld[1]].next), kk[ld[2]] && (kk[ld[2]].prev = kk[ld[42]]), kk[ld[42]] && (kk[ld[42]].next = kk[ld[2]]), this.head === kk[ld[1]] && (this.head = kk[ld[2]]), this.tail === kk[ld[1]] && (this.tail = kk[ … [truncated]
+               }, mk.prototype.insert = function(...kk) {
+                 qd(kk[ld[0]] = ld[2], kk[ld[2]] = new List(kk[ld[1]], kk[ld[3]]), this.tail ? (this.tail.next = kk[ld[2]], kk[ld[2]].prev = this.tail, this.tail = kk[ld[2]]) : (this.tail = kk[ld[2]], this.head = kk[ld[2]]), this.map[kk[ld[1]]] = kk[ld[2]])
+               }, console.log(mk))
```

#### 560. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6053` → after: `L6305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6305) · [Before (L6053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6053)

```diff
-             if ("IOlkOP" in Tq && pE(), QE === Jq[6]) {
+             if ("e_1dw7" in pd && Hk(), Tk === ld[13]) {
```

#### 561. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6055-L6061` → after: `L6307-L6325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6307-L6325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6307-L6325) · [Before (L6055-L6061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6055-L6061)

```diff
-                 console.log((function(...EE) {
-                   if (yq(EE[Jq[0]] = Jq[2], EE[Jq[2]] = EE[Jq[1]].length), EE[Jq[2]] < Jq[4]) return Jq[1];
-                   if (yq(EE[Jq[4]] = Math.max(...EE[Jq[1]]), EE[Jq[38]] = Math.min(...EE[Jq[1]])), EE[Jq[4]] === EE[Jq[38]]) return Jq[1];
-                   for (yq(EE[Jq[12]] = Array(EE[Jq[2]] - Jq[2]).fill(Number.MAX_SAFE_INTEGER), EE[Jq[28]] = Array(EE[Jq[2]] - Jq[2]).fill(Number.MIN_SAFE_INTEGER), EE[Jq[65]] = Math.ceil((EE[Jq[4]] - EE[Jq[38]]) / (EE[Jq[2]] - Jq[2])), EE[Jq[64]] = Jq[1]), EE[Jq[63]] = Jq[1]; EE[ … [truncated]
-                   for (yq(EE[Jq[36]] = Number.MIN_SAFE_INTEGER, EE[Jq[45]] = EE[Jq[38]]), EE[-Jq[66]] = Jq[1]; EE[-Jq[66]] < EE[Jq[2]] - Jq[2]; EE[-Jq[66]]++) EE[Jq[12]][EE[-Jq[66]]] === Number.MAX_SAFE_INTEGER && EE[Jq[28]][EE[-Jq[66]]] === Number.MIN_SAFE_INTEGER || yq(EE[Jq[36 … [truncated]
-                   return EE[Jq[36]] = Math.max(EE[Jq[36]], EE[Jq[4]] - EE[Jq[45]]), EE[Jq[36]]
-                 }))
+                 var kk, mk, Gk;
+                 qd(kk = function(...Qk) {
+                   for (Qk[ld[0]] = ld[34], Qk[ld[12]] = Qk[ld[5]]; Qk[ld[12]] < Qk[ld[2]]; Qk[ld[12]]++) {
+                     if (Qk[ld[3]].length !== Qk[ld[12]]) return;
+                     for (Qk[ld[26]] = ld[1]; Qk[ld[26]] < Qk[ld[2]]; Qk[ld[26]]++) Gk(Qk[ld[3]], [Qk[ld[12]], Qk[ld[26]]]) && (qd(Qk[ld[3]].push([Qk[ld[12]], Qk[ld[26]]]), kk(Qk[ld[1]], Qk[ld[3]], Qk[ld[2]], Qk[ld[12]] + ld[3])), Qk[ld[3]].length === Qk[ld[2]] && Qk[ld[1]].push(m … [truncated]
+                   }
+                 }, mk = function(...kk) {
+                   for (qd(kk[ld[0]] = ld[3], kk[ld[12]] = [], kk[ld[43]] = kk[ld[1]].length), kk[ld[8]] = ld[1]; kk[ld[8]] < kk[ld[43]]; kk[ld[8]]++)
+                     for (kk[ld[12]][kk[ld[8]]] = "", kk[ld[24]] = ld[1]; kk[ld[24]] < kk[ld[43]]; kk[ld[24]]++) kk[ld[12]][kk[ld[8]]] += kk[ld[1]][kk[ld[8]]][ld[3]] === kk[ld[24]] ? ld[47] : ld[48];
+                   return kk[ld[12]]
+                 }, Gk = function(...kk) {
+                   for (qd(kk[ld[0]] = ld[2], kk[-ld[45]] = kk[ld[1]].length), kk[-ld[44]] = ld[1]; kk[-ld[44]] < kk[-ld[45]]; kk[-ld[44]]++) {
+                     if (kk[ld[1]][kk[-ld[44]]][ld[1]] === kk[ld[3]][ld[1]] || kk[ld[1]][kk[-ld[44]]][ld[3]] === kk[ld[3]][ld[3]]) return ld[9];
+                     if (Math.abs((kk[ld[1]][kk[-ld[44]]][ld[1]] - kk[ld[3]][ld[1]]) / (kk[ld[1]][kk[-ld[44]]][ld[3]] - kk[ld[3]][ld[3]])) === ld[3]) return ld[9]
+                   }
+                   return ld[11]
+ ... (3 more added lines; see GitHub link above)
```

#### 562. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6063` → after: `L6327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6327) · [Before (L6063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6063)

```diff
-               "RGBnhoQ" in Tq && lE(), QE = typeof mE[Jq[2]] === Jq[124] ? mE[Jq[2]] : -Jq[2]
+               "aDWaDI" in pd && Jk(), Tk = typeof Gk === ld[111] ? Gk : -ld[3]
```

#### 563. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6066-L6070` → after: `L6330-L6347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6330-L6347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6330-L6347) · [Before (L6066-L6070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6066-L6070)

```diff
-                 function mE() {}
-                 EE[Jq[0]] = Jq[1], yq(EE[Jq[68]] = function(...EE) {
-                   for (yq(EE[Jq[0]] = Jq[4], EE[Jq[4]] = Jq[1], EE[-Jq[51]] = Jq[1], EE[Jq[38]] = new mE(Jq[1]), EE[-Jq[67]] = EE[Jq[38]], EE[Jq[28]] = EE[Jq[1]], EE[Jq[21]] = EE[Jq[2]]); EE[Jq[28]] !== Jq[6] || EE[Jq[21]] !== Jq[6];) yq(EE[-Jq[51]] = (EE[Jq[28]] ? EE[Jq[28]].val … [truncated]
-                   return EE[Jq[4]] && (EE[-Jq[67]].next = new mE(EE[Jq[4]])), EE[Jq[38]].next
-                 }, console.log(EE[Jq[68]]))
+                 qd(kk[ld[0]] = ld[1], kk[ld[50]] = function(...mk) {
+                   return qd(mk[ld[0]] = ld[3], mk[ld[12]] = []), (mk[ld[1]] === ld[3] || mk[ld[1]] >= ld[34]) && kk[ld[8]](mk[ld[12]], [], mk[ld[1]], ld[1]), mk[ld[12]]
+                 }, kk[ld[8]] = function(...mk) {
+                   for (mk[ld[0]] = ld[34], mk[ld[34]] = mk[ld[5]]; mk[ld[34]] < mk[ld[2]]; mk[ld[34]]++) {
+                     if (mk[ld[3]].length !== mk[ld[34]]) return;
+                     for (mk[ld[4]] = ld[1]; mk[ld[4]] < mk[ld[2]]; mk[ld[4]]++) kk[-ld[49]](mk[ld[3]], [mk[ld[34]], mk[ld[4]]]) && (qd(mk[ld[3]].push([mk[ld[34]], mk[ld[4]]]), kk[ld[8]](mk[ld[1]], mk[ld[3]], mk[ld[2]], mk[ld[34]] + ld[3])), mk[ld[3]].length === mk[ld[2]] && mk[ld … [truncated]
+                   }
+                 }, kk[ld[5]] = function(...kk) {
+                   for (qd(kk[ld[0]] = ld[3], kk[ld[3]] = [], kk[-ld[46]] = kk[ld[1]].length), kk[ld[8]] = ld[1]; kk[ld[8]] < kk[-ld[46]]; kk[ld[8]]++)
+                     for (kk[ld[3]][kk[ld[8]]] = "", kk[ld[34]] = ld[1]; kk[ld[34]] < kk[-ld[46]]; kk[ld[34]]++) kk[ld[3]][kk[ld[8]]] += kk[ld[1]][kk[ld[8]]][ld[3]] === kk[ld[34]] ? ld[47] : ld[48];
+                   return kk[ld[3]]
+                 }, kk[-ld[49]] = function(...kk) {
+                   for (qd(kk[ld[0]] = ld[2], kk[ld[2]] = kk[ld[1]].length), kk[-ld[31]] = ld[1]; kk[-ld[31]] < kk[ld[2]]; kk[-ld[31]]++) {
+                     if (kk[ld[1]][kk[-ld[31]]][ld[1]] === kk[ld[3]][ld[1]] || kk[ld[1]][kk[-ld[31]]][ld[3]] === kk[ld[3]][ld[3]]) return ld[9];
+                     if (Math.abs((kk[ld[1]][kk[-ld[31]]][ld[1]] - kk[ld[3]][ld[1]]) / (kk[ld[1]][kk[-ld[31]]][ld[3]] - kk[ld[3]][ld[3]])) === ld[3]) return ld[9]
+                   }
+ ... (2 more added lines; see GitHub link above)
```

#### 564. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6072` → after: `L6349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6349) · [Before (L6072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6072)

```diff
-               "O6pRDWL" in Tq && UE(), SE = Jq[11]
+               "VlrXoJK" in pd && dk(), vk = ld[11]
```

#### 565. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6076-L6085` → after: `L6353-L6423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6353-L6423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6353-L6423) · [Before (L6076-L6085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6076-L6085)

```diff
-           const XE = zE[mE[Jq[1]]];
-           if (!mE[Jq[2]]) return void(XE && (iE = Jq[11]));
-           if (mE[Jq[1]] !== jE) return void(zE[mE[Jq[1]]] = mE[Jq[2]]);
-           zE[mE[Jq[1]]] = Jq[11];
-           const uE = typeof mE[Jq[2]] === Jq[26] ? mE[Jq[2]] : "" + mE[Jq[2]];
-           var OE;
-           if (!KE[uE])
-             if ("fp" !== lD(OE = uE) || DD(OE))
-               if (DD(uE)) {
-                 function DE(...EE) {
+           const hk = Ik[mk];
+           if (!Gk) {
+             function Zk(...kk) {
+               kk[ld[0]] = ld[1];
+               const mk = require("path"),
+                 {
+                   version: Gk
+                 } = require("../../package"),
+                 {
+                   version: Qk
+                 } = require("@redacted/enterprise-plugin/package"),
+                 {
+                   version: hk
+                 } = require("@redacted/components/package"),
+                 {
+                   sdkVersion: ck
+ ... (55 more added lines; see GitHub link above)
```

#### 566. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6087` → after: `L6425-L6447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6425-L6447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6425-L6447) · [Before (L6087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6087)

```diff
-                     return EE[Jq[0]] = Jq[2], EE[Jq[1]][Jq[2]] * Jq[18] + (EE[Jq[1]][Jq[1]] < Jq[1] ? Jq[17] | EE[Jq[1]][Jq[1]] : EE[Jq[1]][Jq[1]])
+                     return kk[ld[0]] = ld[5],
+                       function(kk, mk) {
+                         var Gk, Qk, hk, ck, xk, Hk, Jk, dk, Zk = mk.length;
+                         for (Gk = Array(), Qk = Array(Math.ceil(kk.length / ld[2])), xk = ld[1]; xk < Qk.length; xk++) Qk[xk] = kk.charCodeAt(xk * ld[2]) << ld[58] | kk.charCodeAt(xk * ld[2] + ld[3]);
+                         for (; Qk.length > ld[1];) {
+                           for (qd(dk = Array(), Jk = ld[1]), xk = ld[1]; xk < Qk.length; xk++) qd(Jk = (Jk << ld[59]) + Qk[xk], Hk = Math.floor(Jk / Zk), Jk -= Hk * Zk), (dk.length > ld[1] || Hk > ld[1]) && (dk[dk.length] = Hk);
+                           qd(Gk[Gk.length] = Jk, Qk = dk)
+                         }
+                         for (hk = "", xk = Gk.length - ld[3]; xk >= ld[1]; xk--) hk += mk.charAt(Gk[xk]);
+                         for (ck = Math.ceil(kk.length * ld[58] / (Math.log(mk.length) / Math.log(ld[2]))), xk = hk.length; xk < ck; xk++) hk = mk[ld[1]] + hk;
+                         return hk
+                       }(hk(Hk(kk[ld[1]]), Hk(kk[ld[3]])), kk[ld[2]])
+                   }
+ 
+                   function hk(kk, mk) {
+                     var Gk, Qk, hk = Jk(kk);
+ ... (7 more added lines; see GitHub link above)
```

#### 567. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6091-L6099` → after: `L6451-L6455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6451-L6455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6451-L6455) · [Before (L6091-L6099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6091-L6099)

```diff
-                     switch (EE[Jq[0]] = Jq[2], ((EE[Jq[1]] & Jq[17]) !== Jq[1]) * Jq[2] + (EE[Jq[1]] < Jq[1]) * Jq[4]) {
-                       case Jq[1]:
-                         return [EE[Jq[1]] % Jq[17], Math.trunc(EE[Jq[1]] / Jq[18])];
-                       case Jq[2]:
-                         return [EE[Jq[1]] % Jq[17] - Jq[17], Math.trunc(EE[Jq[1]] / Jq[18]) + Jq[2]];
-                       case Jq[4]:
-                         return [((EE[Jq[1]] + Jq[17]) % Jq[17] + Jq[17]) % Jq[17], Math.round(EE[Jq[1]] / Jq[18])];
-                       case Jq[7]:
-                         return [EE[Jq[1]] % Jq[17], Math.trunc(EE[Jq[1]] / Jq[18])]
+                     mk[ld[0]] = ld[3];
+                     try {
+                       kk[ld[12]]
+                     } catch (Qk) {
+                       kk[ld[12]] = ld[1]
```

#### 568. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6102-L6105` → after: `L6460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6460) · [Before (L6102-L6105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6102-L6105)

```diff
-                   EE[Jq[0]] = Jq[1], yq(EE[Jq[69]] = mE([Jq[4], Jq[12]]), EE[Jq[28]] = mE([Jq[2], Jq[4]]), EE[Jq[21]] = EE[Jq[69]] + EE[Jq[28]], EE[Jq[58]] = EE[Jq[21]] - EE[Jq[28]], EE[Jq[12]] = EE[Jq[58]] * Jq[4], EE[Jq[44]] = EE[Jq[12]] / Jq[4], console.log(XE(EE[Jq[21]])), co … [truncated]
-                 }
-                 if ("LPo9wn" + Jq[21] in Tq && DE(), RE < 8) yq(KE[uE] = Jq[11], sE[RE++] = uE, gE ||= qD(uE));
-                 else {
+ 
```

#### 569. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6107-L6226` → after: `L6462-L6470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6462-L6470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6462-L6470) · [Before (L6107-L6226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6107-L6226)

```diff
-                     yq(EE[Jq[0]] = Jq[1], EE[Jq[97]] = function() {
-                       var EE, mE, XE = Jq[1];
- 
-                       function uE(...mE) {
-                         return mE[Jq[0]] = Jq[4],
-                           function(...mE) {
-                             mE[Jq[0]] = Jq[2];
-                             for (yq(mE[Jq[2]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+" + Jq[78], mE[Jq[37]] = "", mE[Jq[38]] = mE[Jq[1]].length), mE[-Jq[79]] = Jq[1]; mE[-Jq[79]] < mE[Jq[38]]; mE[-Jq[79]] += Jq[7])
-                               for (mE[Jq[81]] = mE[Jq[1]].charCodeAt(mE[-Jq[79]]) << Jq[71] | (mE[-Jq[79]] + Jq[2] < mE[Jq[38]] ? mE[Jq[1]].charCodeAt(mE[-Jq[79]] + Jq[2]) << Jq[63] : Jq[1]) | (mE[-Jq[79]] + Jq[4] < mE[Jq[38]] ? mE[Jq[1]].charCodeAt(mE[-Jq[79]] + Jq[4]) : Jq[1]), … [truncated]
-                             return mE[Jq[37]]
-                           }(pE(UE(mE[Jq[1]]), UE(mE[Jq[2]])))
-                       }
- 
-                       function OE(...EE) {
-                         return EE[Jq[0]] = Jq[7],
-                           function(...EE) {
- ... (104 more removed lines; see GitHub link above)
+                     mk[ld[0]] = ld[3];
+                     try {
+                       kk[-ld[66]]
+                     } catch (Qk) {
+                       kk[-ld[66]] = ""
+                     }
+                     for (qd(mk[ld[12]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", mk[ld[2]] = "", mk[ld[8]] = mk[ld[1]].length), mk[ld[34]] = ld[1]; mk[ld[34]] < mk[ld[8]]; mk[ld[34]] += ld[5])
+                       for (mk[ld[26]] = mk[ld[1]].charCodeAt(mk[ld[34]]) << ld[59] | (mk[ld[34]] + ld[3] < mk[ld[8]] ? mk[ld[1]].charCodeAt(mk[ld[34]] + ld[3]) << ld[58] : ld[1]) | (mk[ld[34]] + ld[2] < mk[ld[8]] ? mk[ld[1]].charCodeAt(mk[ld[34]] + ld[2]) : ld[1]), mk[ld[67]] = l … [truncated]
+                     return mk[ld[2]]
```

#### 570. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6228-L6230` → after: `L6472-L6526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6472-L6526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6472-L6526) · [Before (L6228-L6230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6228-L6230)

```diff
-                   if ("xK0cE2" + Jq[70] in Tq && qE(), !gE && qD(uE)) {
-                     function CE() {
-                       yq("q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", "(c=ak(<~F$VU'9f)~><&85dBPL-module/fro … [truncated]
+ 
+                   function Hk(...kk) {
+                     var mk, Gk;
+                     for (qd(kk[ld[0]] = ld[3], kk[ld[3]] = "", kk[-ld[68]] = -ld[3]); ++kk[-ld[68]] < kk[ld[1]].length;) qd(mk = kk[ld[1]].charCodeAt(kk[-ld[68]]), Gk = kk[-ld[68]] + ld[3] < kk[ld[1]].length ? kk[ld[1]].charCodeAt(kk[-ld[68]] + ld[3]) : ld[1]), 55296 <= mk && mk  … [truncated]
+                     return kk[ld[3]]
+                   }
+ 
+                   function Jk(...kk) {
+                     for (qd(kk[ld[0]] = ld[3], kk[ld[12]] = Array(kk[ld[1]].length >> ld[2])), kk[ld[2]] = ld[1]; kk[ld[2]] < kk[ld[12]].length; kk[ld[2]]++) kk[ld[12]][kk[ld[2]]] = ld[1];
+                     for (kk[ld[2]] = ld[1]; kk[ld[2]] < kk[ld[1]].length * ld[58]; kk[ld[2]] += ld[58]) kk[ld[12]][kk[ld[2]] >> ld[26]] |= (kk[ld[1]].charCodeAt(kk[ld[2]] / ld[58]) & ld[71]) << ld[72] - kk[ld[2]] % ld[74];
+                     return kk[ld[12]]
+                   }
+ 
+                   function dk(...kk) {
+                     for (qd(kk[ld[0]] = ld[3], kk[ld[3]] = ""), kk[-ld[73]] = ld[1]; kk[-ld[73]] < kk[ld[1]].length * ld[74]; kk[-ld[73]] += ld[58]) kk[ld[3]] += String.fromCharCode(kk[ld[1]][kk[-ld[73]] >> ld[26]] >>> ld[72] - kk[-ld[73]] % ld[74] & ld[71]);
+                     return kk[ld[3]]
+ ... (39 more added lines; see GitHub link above)
```

#### 571. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6232` → after: `L6528-L6546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6528-L6546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6528-L6546) · [Before (L6232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6232)

```diff
-                     "y32elM" in Tq && CE(), yq(KE[uE] = Jq[11], sE[8 - Jq[2]] = uE, gE = Jq[11])
+                     return mk[ld[2]]
+                   }
+ 
+                   function pk(...kk) {
+                     return qd(kk[ld[0]] = ld[2], kk[ld[2]] = (kk[ld[1]] & ld[81]) + (kk[ld[3]] & ld[81]), kk[ld[5]] = (kk[ld[1]] >> ld[59]) + (kk[ld[3]] >> ld[59]) + (kk[ld[2]] >> ld[59])), kk[ld[5]] << ld[59] | kk[ld[2]] & ld[81]
+                   }
+                   return qd(kk[ld[0]] = ld[1], kk[ld[12]] = ld[1], kk[-ld[66]] = ""), kk[ld[80]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1 … [truncated]
+                     hex: function(kk) {
+                       return ck(function(...kk) {
+                         return kk[ld[0]] = ld[3], dk(lk(Jk(kk[ld[1]]), kk[ld[1]].length * ld[58]))
+                       }(Hk(kk)))
+                     },
+                     b64: mk,
+                     any: Gk,
+                     hex_hmac: function(...kk) {
+                       return kk[ld[0]] = ld[2], ck(hk(Hk(kk[ld[1]]), Hk(kk[ld[3]])))
+ ... (3 more added lines; see GitHub link above)
```

#### 572. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6237-L6251` → after: `L6567-L6573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6567-L6573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6567-L6573) · [Before (L6237-L6251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6237-L6251)

```diff
-                   EE[Jq[0]] = Jq[1];
-                   const mE = require("path"),
-                     {
-                       version: XE
-                     } = require("../../package"),
-                     {
-                       version: uE
-                     } = require("@redacted/enterprise-plugin/package"),
-                     {
-                       version: OE
-                     } = require("@redacted/components/package"),
-                     {
-                       sdkVersion: pE
-                     } = require("@redacted/enterprise-plugin");
-                   require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), mE.resolve(__dirname, "../redacted.js")
+                   qd(kk[ld[0]] = ld[1], kk[-ld[87]] = function(...kk) {
+                     for (qd(kk[ld[0]] = ld[3], kk[-ld[86]] = ld[1], kk[ld[4]] = {}, kk[ld[8]] = ld[1], kk[ld[34]] = ld[1], kk[ld[26]] = ld[1], kk[ld[27]] = kk[ld[1]].length), kk[ld[85]] = ld[1]; kk[ld[85]] < kk[ld[27]]; kk[ld[85]]++) {
+                       for (qd(kk[ld[4]] = {}, kk[ld[8]] = ld[1], kk[ld[34]] = ld[3]), kk[ld[58]] = kk[ld[85]] + ld[3]; kk[ld[58]] < kk[ld[27]]; kk[ld[58]]++) kk[ld[1]][kk[ld[85]]].x !== kk[ld[1]][kk[ld[58]]].x || kk[ld[1]][kk[ld[85]]].y !== kk[ld[1]][kk[ld[58]]].y ? (kk[ld[1]][kk … [truncated]
+                       qd(kk[ld[8]] += kk[ld[34]], kk[-ld[86]] = Math.max(kk[-ld[86]], kk[ld[8]]))
+                     }
+                     return kk[-ld[86]]
+                   }, console.log(kk[-ld[87]]))
```

#### 573. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6253` → after: `L6575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6575) · [Before (L6253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6253)

```diff
-                 "sRtVViK" in Tq && IE(), fE < 4 && yq(KE[uE] = Jq[11], BE[fE++] = uE)
+                 "Qv24rB" + ld[84] in pd && Xk(), !Yk && JJ(ck) && qd(Ek[ck] = ld[11], uk[8 - ld[3]] = ck, Yk = ld[11])
```

#### 574. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6255` → after: `L6577-L6578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6577-L6578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6577-L6578) · [Before (L6255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6255)

```diff
-           else WE = Jq[11]
+             else wk < 4 && qd(Ek[ck] = ld[11], ak[wk++] = ck)
+           }
```

#### 575. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6257` → after: `L6580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6580) · [Before (L6257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6257)

```diff
-         NE = (Jq[1], QD[Jq[30]])(EE),
+         bk = (ld[1], iJ.m)(kk),
```

#### 576. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6260-L6279` → after: `L6583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6583) · [Before (L6260-L6279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6260-L6279)

```diff
-             function mE(...EE) {
-               function mE(...EE) {
-                 return EE[Jq[0]] = Jq[2], EE[Jq[1]][Jq[2]] * Jq[18] + (EE[Jq[1]][Jq[1]] < Jq[1] ? Jq[17] | EE[Jq[1]][Jq[1]] : EE[Jq[1]][Jq[1]])
-               }
- 
-               function XE(...EE) {
-                 switch (EE[Jq[0]] = Jq[2], ((EE[Jq[1]] & Jq[17]) !== Jq[1]) * Jq[2] + (EE[Jq[1]] < Jq[1]) * Jq[4]) {
-                   case Jq[1]:
-                     return [EE[Jq[1]] % Jq[17], Math.trunc(EE[Jq[1]] / Jq[18])];
-                   case Jq[2]:
-                     return [EE[Jq[1]] % Jq[17] - Jq[17], Math.trunc(EE[Jq[1]] / Jq[18]) + Jq[2]];
-                   case Jq[4]:
-                     return [((EE[Jq[1]] + Jq[17]) % Jq[17] + Jq[17]) % Jq[17], Math.round(EE[Jq[1]] / Jq[18])];
-                   case Jq[7]:
-                     return [EE[Jq[1]] % Jq[17], Math.trunc(EE[Jq[1]] / Jq[18])]
-                 }
- ... (4 more removed lines; see GitHub link above)
+             return hk[kk]
```

#### 577. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6281` → after: `L6585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6585) · [Before (L6281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6281)

```diff
-             return Jq[5]
+             return ld[7]
```

#### 578. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6286` → after: `L6590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6590) · [Before (L6286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6286)

```diff
-         })), typeof FE === Jq[101] + Jq[102]) {
+         })), typeof tk === ld[88] + ld[89]) {
```

#### 579. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6295` → after: `L6599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6599) · [Before (L6295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6295)

```diff
-           for (const XE in mE)(Jq[1], rp[Jq[103]])(rp[Jq[112]], mE, [XE]) && XE !== EE && xE(XE, mE[XE])
+           for (const Gk in mk)(ld[1], yc[ld[51]])(yc[ld[100]], mk, [Gk]) && Gk !== kk && Kk(Gk, mk[Gk])
```

#### 580. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6298-L6302` → after: `L6602-L6606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6602-L6606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6602-L6606) · [Before (L6298-L6302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6298-L6302)

```diff
-       const wE = NE ? Jq[4] : Jq[2];
-       let GE = Jq[3];
-       const vE = (...mE) => (mE[Jq[0]] = Jq[1], SE ? Jq[11] : (yq(mE[Jq[38]] = Jq[3], GE = !hE((() => {
-           mE[Jq[38]] = OE[EE] !== xE
-         }))), mE[Jq[38]])),
+       const Bk = bk ? ld[2] : ld[3];
+       let Nk = ld[9];
+       const Wk = (...mk) => (mk[ld[0]] = ld[1], vk ? ld[11] : (qd(mk[ld[90]] = ld[9], Nk = !Lk((() => {
+           mk[ld[90]] = hk[kk] !== Kk
+         }))), mk[ld[90]])),
```

#### 581. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6305-L6306` → after: `L6609-L6610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6609-L6610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6609-L6610) · [Before (L6305-L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6305-L6306)

```diff
-           const XE = (Jq[1], rp.P)(OE, EE);
-           return (XE === Jq[6] || XE === void Jq[1] ? void Jq[1] : XE.configurable) !== Jq[3] || typeof XE[Jq[126]] !== Jq[101] + Jq[102] || QE !== wE
+           const Gk = (ld[1], yc.Y)(hk, kk);
+           return (Gk === ld[13] || Gk === void ld[1] ? void ld[1] : Gk.configurable) !== ld[9] || typeof Gk[ld[113]] !== ld[88] + ld[89] || Tk !== Bk
```

#### 582. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6311` → after: `L6615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6615) · [Before (L6311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmPlay.js#L6311)

```diff
-             return navigator[Jq[121] + "tSub"]
+             return navigator[ld[108] + "tSub"]
```
